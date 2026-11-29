import { Resend } from 'resend';

export interface SolicitudEmailPayload {
  id: number;
  nombre: string;
  telefono: string;
  direccion: string;
  servicios: string[];
  detalles: string | null;
  preferenciaContacto: 'whatsapp' | 'llamada';
  consentimientoFecha: Date;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendSolicitudNotification(
  data: SolicitudEmailPayload
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.EMAIL_TO?.trim() || 'colfgas@gmail.com';
  const from = process.env.EMAIL_FROM?.trim();

  if (!apiKey || !from || !to) {
    throw new Error('RESEND_CONFIG_MISSING');
  }

  const resend = new Resend(apiKey);

  const preferenceLabel =
    data.preferenciaContacto === 'llamada' ? 'Llamada telefónica' : 'WhatsApp';
  const serviciosText = data.servicios.join(', ');
  const fechaIso = data.consentimientoFecha.toISOString();

  const textBody = [
    `Nueva solicitud de servicio #${data.id} - COLFGAS CONSTRUCCIONES S.A.S.`,
    '',
    `Nombre: ${data.nombre}`,
    `Teléfono: ${data.telefono}`,
    `Dirección del servicio: ${data.direccion}`,
    `Servicios solicitados: ${serviciosText}`,
    `Preferencia de contacto: ${preferenceLabel}`,
    `Detalles adicionales: ${data.detalles || 'Sin detalles adicionales'}`,
    `Consentimiento de datos registrado: ${fechaIso}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #263238; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0066B3; margin-bottom: 16px;">Nueva solicitud de servicio #${data.id}</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Nombre:</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.nombre)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Teléfono:</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.telefono)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Dirección del servicio:</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.direccion)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Servicios:</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(serviciosText)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Preferencia de contacto:</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(preferenceLabel)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Detalles:</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.detalles || 'Sin detalles adicionales')}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Fecha consentimiento:</td><td style="padding: 8px;">${escapeHtml(fechaIso)}</td></tr>
      </table>
    </div>
  `;

  const { error } = await resend.emails.send({
    from,
    to: [to],
    subject: `Nueva solicitud de servicio #${data.id} - COLFGAS`,
    text: textBody,
    html: htmlBody,
  });

  if (error) {
    const err = new Error(error.name || 'RESEND_SEND_FAILED');
    throw err;
  }
}
