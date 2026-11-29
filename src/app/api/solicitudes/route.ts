import { NextRequest, NextResponse } from 'next/server';
import type { ResultSetHeader } from 'mysql2/promise';
import {
  getMysqlPool,
  testDatabaseConnection,
  checkSolicitudesTableExists,
  ensureSolicitudesTable,
  getDbDiagnostics,
} from '@/lib/db';
import { sendSolicitudNotification, normalizeEmailFrom } from '@/lib/mailer';
import { SERVICE_OPTIONS, ContactPreference } from '@/lib/solicitudes';

export const runtime = 'nodejs';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_COOLDOWN_MS = 60 * 1000; // 60 segundos
const MIN_FORM_FILL_MS = 1200; // 1.2 segundos mínimo

const ipRequests = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string, now: number): boolean {
  const timestamps = (ipRequests.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function isDuplicateSubmission(fingerprint: string, now: number): boolean {
  for (const [key, ts] of recentFingerprints.entries()) {
    if (now - ts >= DUPLICATE_COOLDOWN_MS) {
      recentFingerprints.delete(key);
    }
  }
  const lastTs = recentFingerprints.get(fingerprint);
  if (lastTs && now - lastTs < DUPLICATE_COOLDOWN_MS) {
    return true;
  }
  recentFingerprints.set(fingerprint, now);
  return false;
}

function formatMysqlDatetime(date: Date): string {
  return date.toISOString().slice(0, 19).replace('T', ' ');
}

function toSafeError(err: unknown): { code: string; message: string } {
  if (err && typeof err === 'object') {
    const e = err as { code?: unknown; message?: unknown };
    const code = e.code ? String(e.code) : err instanceof Error ? err.message : 'UNKNOWN_ERROR';
    const message = e.message ? String(e.message).slice(0, 200) : code;
    return { code, message };
  }
  return { code: 'UNKNOWN_ERROR', message: 'Error interno no especificado' };
}

function controlledDbErrorResponse() {
  return NextResponse.json(
    {
      ok: false,
      error:
        'No pudimos guardar tu solicitud en este momento. Por favor intenta nuevamente o contáctanos directamente por WhatsApp o llamada.',
    },
    { status: 500 }
  );
}

export async function GET() {
  const dbEnv = getDbDiagnostics();
  let emailFromValid = false;
  try {
    normalizeEmailFrom(process.env.EMAIL_FROM);
    emailFromValid = true;
  } catch {
    emailFromValid = false;
  }

  try {
    const pool = getMysqlPool();
    await testDatabaseConnection(pool);
    await ensureSolicitudesTable(pool);
    const tableExists = await checkSolicitudesTableExists(pool);

    return NextResponse.json(
      {
        ok: true,
        dbConnected: true,
        tableExists,
        dbEnvConfigured:
          dbEnv.hasHost && dbEnv.hasName && dbEnv.hasUser && dbEnv.hasPassword,
        resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
        emailToConfigured: Boolean(process.env.EMAIL_TO?.trim()),
        emailFromValid,
      },
      { status: 200 }
    );
  } catch (dbErr: unknown) {
    const code =
      dbErr && typeof dbErr === 'object' && 'code' in dbErr
        ? String((dbErr as { code?: unknown }).code)
        : dbErr instanceof Error
        ? dbErr.message
        : 'DB_ERROR';

    console.error('[solicitudes] Fallo prueba segura de conexión MySQL:', {
      code,
      env: dbEnv,
    });

    return NextResponse.json(
      {
        ok: false,
        dbConnected: false,
        tableExists: false,
        errorCode: code,
        dbEnvConfigured:
          dbEnv.hasHost && dbEnv.hasName && dbEnv.hasUser && dbEnv.hasPassword,
        resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
        emailToConfigured: Boolean(process.env.EMAIL_TO?.trim()),
        emailFromValid,
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const now = Date.now();
    const clientIp = getClientIp(req);

    if (isRateLimited(clientIp, now)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Has enviado varias solicitudes en poco tiempo. Por favor espera unos minutos antes de intentar nuevamente.',
        },
        { status: 429 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Formato de solicitud inválido.' },
        { status: 400 }
      );
    }

    // 1. Protección anti-spam (honeypot y tiempo mínimo)
    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: false, error: 'Solicitud rechazada por validación de seguridad.' },
        { status: 400 }
      );
    }

    const formStartedAt = Number(body.formStartedAt);
    if (!Number.isFinite(formStartedAt) || now - formStartedAt < MIN_FORM_FILL_MS) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Por favor tómate un momento para revisar y enviar el formulario.',
        },
        { status: 400 }
      );
    }

    // 2. Validación de campos en el servidor
    const fieldErrors: Record<string, string> = {};

    const fullName =
      typeof body.fullName === 'string' ? body.fullName.trim() : '';
    if (fullName.length < 2 || fullName.length > 150) {
      fieldErrors.fullName = 'Ingresa un nombre válido (entre 2 y 150 caracteres).';
    }

    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    if (!/^[0-9+ ()-]{7,15}$/.test(phone)) {
      fieldErrors.phone = 'Ingresa un número de teléfono válido.';
    }

    const serviceAddress =
      typeof body.serviceAddress === 'string' ? body.serviceAddress.trim() : '';
    if (serviceAddress.length < 4 || serviceAddress.length > 255) {
      fieldErrors.serviceAddress =
        'Ingresa una dirección de servicio válida (entre 4 y 255 caracteres).';
    }

    const allowedSet = new Set<string>(SERVICE_OPTIONS);
    const rawServices = Array.isArray(body.serviceTypes) ? body.serviceTypes : [];
    const serviceTypes = Array.from(
      new Set(
        rawServices
          .filter((item): item is string => typeof item === 'string')
          .map((item) => item.trim())
          .filter((item) => allowedSet.has(item))
      )
    );
    if (serviceTypes.length === 0) {
      fieldErrors.serviceTypes = 'Selecciona al menos un tipo de servicio válido.';
    }

    const rawDescription =
      typeof body.description === 'string' ? body.description.trim() : '';
    if (rawDescription.length > 1500) {
      fieldErrors.description =
        'La descripción adicional no puede superar los 1500 caracteres.';
    }
    const details = rawDescription.length > 0 ? rawDescription : null;

    const contactPreference: ContactPreference =
      body.contactPreference === 'llamada' ? 'llamada' : 'whatsapp';

    if (body.acceptPolicy !== true) {
      fieldErrors.acceptPolicy =
        'Debes autorizar el tratamiento de datos para continuar.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Por favor revisa los campos señalados antes de continuar.',
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // 3. Prevención de envíos repetidos idénticos
    const fingerprint = `${phone.replace(/\D/g, '')}:${serviceTypes.slice().sort().join('|')}`;
    if (isDuplicateSubmission(fingerprint, now)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Ya recibimos una solicitud idéntica hace unos segundos. Si necesitas agregar algo, espera un momento o contáctanos por WhatsApp o llamada.',
        },
        { status: 429 }
      );
    }

    // 4. Etapas separadas de base de datos con registro seguro por etapa
    const consentDate = new Date();
    let insertId = 0;

    // Etapa 1: configuración de variables
    let pool: ReturnType<typeof getMysqlPool>;
    try {
      pool = getMysqlPool();
    } catch (err) {
      const error = toSafeError(err);
      console.error('[contact-form]', {
        stage: 'configuración de variables',
        code: error.code,
        message: error.message,
      });
      return controlledDbErrorResponse();
    }

    // Etapa 2: conexión MySQL (SELECT 1)
    try {
      await testDatabaseConnection(pool);
    } catch (err) {
      const error = toSafeError(err);
      console.error('[contact-form]', {
        stage: 'conexión MySQL',
        code: error.code,
        message: error.message,
      });
      return controlledDbErrorResponse();
    }

    // Etapa 3: verificación / creación segura de tabla
    try {
      const exists = await checkSolicitudesTableExists(pool);
      if (!exists) {
        await ensureSolicitudesTable(pool);
      }
    } catch (err) {
      const error = toSafeError(err);
      console.error('[contact-form]', {
        stage: 'tabla inexistente',
        code: error.code,
        message: error.message,
      });
      return controlledDbErrorResponse();
    }

    // Etapa 4: consulta INSERT parametrizada
    try {
      const [result] = await pool.execute<ResultSetHeader>(
        `INSERT INTO solicitudes_servicio
          (nombre, telefono, direccion, servicios, detalles, preferencia_contacto, consentimiento_aceptado, consentimiento_fecha)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          fullName,
          phone,
          serviceAddress,
          JSON.stringify(serviceTypes),
          details,
          contactPreference,
          1,
          formatMysqlDatetime(consentDate),
        ]
      );
      insertId = result.insertId;
    } catch (err) {
      const error = toSafeError(err);
      console.error('[contact-form]', {
        stage: 'consulta INSERT',
        code: error.code,
        message: error.message,
      });
      return controlledDbErrorResponse();
    }

    // Etapa 5: envío por Resend (si falla, conservar el registro en MySQL)
    let emailSent = true;
    try {
      await sendSolicitudNotification({
        id: insertId,
        nombre: fullName,
        telefono: phone,
        direccion: serviceAddress,
        servicios: serviceTypes,
        detalles: details,
        preferenciaContacto: contactPreference,
        consentimientoFecha: consentDate,
      });
    } catch (err) {
      emailSent = false;
      const error = toSafeError(err);
      console.error('[contact-form]', {
        stage: 'envío por Resend',
        code: error.code,
        message: error.message,
      });
    }

    return NextResponse.json(
      {
        ok: true,
        id: insertId,
        emailSent,
        message: 'Tu solicitud fue registrada correctamente.',
      },
      { status: 201 }
    );
  } catch {
    console.error('[solicitudes] Error inesperado en endpoint');
    return NextResponse.json(
      {
        ok: false,
        error:
          'Ocurrió un error al procesar tu solicitud. Por favor intenta nuevamente.',
      },
      { status: 500 }
    );
  }
}
