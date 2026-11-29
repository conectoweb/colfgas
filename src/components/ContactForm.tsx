'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/constants';
import { SERVICE_OPTIONS, ContactPreference } from '@/lib/solicitudes';
import { MessageCircle, CheckCircle2, Phone, AlertCircle, Loader2, X } from 'lucide-react';

interface FormData {
  fullName: string;
  phone: string;
  serviceAddress: string;
  serviceTypes: string[];
  description: string;
  contactPreference: ContactPreference;
  acceptPolicy: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  serviceAddress?: string;
  serviceTypes?: string;
  description?: string;
  acceptPolicy?: string;
}

const INITIAL_FORM_STATE: FormData = {
  fullName: '',
  phone: '',
  serviceAddress: '',
  serviceTypes: [],
  description: '',
  contactPreference: 'whatsapp',
  acceptPolicy: false,
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_STATE);
  const [website, setWebsite] = useState(''); // Honeypot anti-spam
  const [formStartedAt, setFormStartedAt] = useState<number>(0);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [savedRequestId, setSavedRequestId] = useState<number | null>(null);
  const [lastPreference, setLastPreference] = useState<ContactPreference>('whatsapp');
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState<string>(
    COMPANY_INFO.whatsapp.url
  );

  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const modalCloseButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setFormStartedAt(Date.now());
  }, []);

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    requestAnimationFrame(() => {
      submitButtonRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!showSuccessModal) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      modalCloseButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [showSuccessModal]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Por favor ingresa tu nombre.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Por favor ingresa un número de teléfono o celular.';
    } else if (!/^[0-9+ ()-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Ingresa un formato de teléfono válido (ej. 320 827 1724).';
    }

    if (!formData.serviceAddress.trim() || formData.serviceAddress.trim().length < 4) {
      newErrors.serviceAddress = 'Por favor ingresa la dirección donde requieres el servicio.';
    }

    if (formData.serviceTypes.length === 0) {
      newErrors.serviceTypes = 'Selecciona al menos un tipo de servicio.';
    }

    if (formData.description.trim().length > 1500) {
      newErrors.description = 'La descripción adicional no puede superar los 1500 caracteres.';
    }

    if (!formData.acceptPolicy) {
      newErrors.acceptPolicy = 'Debes autorizar el tratamiento de datos para continuar.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTextChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => {
      const exists = prev.serviceTypes.includes(service);
      const updated = exists
        ? prev.serviceTypes.filter((item) => item !== service)
        : [...prev.serviceTypes, service];
      return { ...prev, serviceTypes: updated };
    });
    if (errors.serviceTypes) {
      setErrors((prev) => ({ ...prev, serviceTypes: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError(null);

    if (!validate()) {
      setStatus('idle');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/solicitudes/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          serviceAddress: formData.serviceAddress.trim(),
          serviceTypes: formData.serviceTypes,
          description: formData.description.trim(),
          contactPreference: formData.contactPreference,
          acceptPolicy: formData.acceptPolicy,
          website,
          formStartedAt: formStartedAt || Date.now(),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: number;
        error?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
        }
        setSubmitError(
          data?.error ||
            'No fue posible registrar tu solicitud en este momento. Por favor intenta de nuevo o contáctanos por WhatsApp o llamada.'
        );
        setStatus('idle');
        return;
      }

      const preferenceLabel =
        formData.contactPreference === 'llamada' ? 'Llamada telefónica' : 'WhatsApp';

      const whatsappSummary = `*SOLICITUD #${data.id ?? ''} - COLFGAS CONSTRUCCIONES S.A.S.*
👤 *Nombre:* ${formData.fullName.trim()}
📞 *Teléfono:* ${formData.phone.trim()}
📍 *Dirección:* ${formData.serviceAddress.trim()}
🛠️ *Servicios:* ${formData.serviceTypes.join(', ')}
📲 *Preferencia:* ${preferenceLabel}${
        formData.description.trim()
          ? `\n📝 *Detalles:* ${formData.description.trim()}`
          : ''
      }`;

      setPreparedWhatsappUrl(
        `https://wa.me/${COMPANY_INFO.whatsapp.number}?text=${encodeURIComponent(
          whatsappSummary
        )}`
      );
      setLastPreference(formData.contactPreference);
      setSavedRequestId(typeof data.id === 'number' ? data.id : null);
      setStatus('success');
      setShowSuccessModal(true);
      setFormData(INITIAL_FORM_STATE);
      setFormStartedAt(Date.now());
    } catch {
      setSubmitError(
        'Ocurrió un problema de conexión al enviar tu solicitud. Por favor intenta de nuevo o contáctanos por WhatsApp o llamada.'
      );
      setStatus('idle');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 lg:p-10">
      <div className="mb-6">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-[#287A1C] mb-2">
          Solicitud de Servicio
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#263238]">
          Solicita tu Cotización o Visita Técnica
        </h2>
        <p className="mt-2 text-sm text-[#5B6570] leading-relaxed">
          Completa los datos básicos del servicio. No solicitamos NIT ni correo electrónico. También puedes comunicarte directamente al{' '}
          <a href={COMPANY_INFO.phoneCallUrl} className="font-bold text-[#0066B3] hover:underline">
            {COMPANY_INFO.phoneDisplay}
          </a>
          .
        </p>
      </div>

      {status === 'success' && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-3"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#287A1C] flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-[#287A1C]">
                ¡Solicitud {savedRequestId ? `#${savedRequestId} ` : ''}registrada correctamente!
              </p>
              <p className="mt-1 text-emerald-900">
                {lastPreference === 'whatsapp'
                  ? 'Guardamos tu solicitud y nuestro equipo te contactará por WhatsApp. Si deseas acelerar la atención, puedes enviarnos el resumen ahora.'
                  : `Guardamos tu solicitud y nuestro equipo te contactará por llamada telefónica. También puedes llamarnos directamente al ${COMPANY_INFO.phoneDisplay}.`}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pl-8">
            <a
              href={preparedWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-[#263238] bg-[#43BE24] hover:bg-[#37A51D] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enviar resumen por WhatsApp</span>
            </a>
            <a
              href={COMPANY_INFO.phoneCallUrl}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#0066B3] hover:bg-[#005291] transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Llamar al {COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3 text-xs sm:text-sm"
        >
          <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-bold text-rose-800">No se pudo completar el envío</p>
            <p className="mt-0.5">{submitError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Campo trampa anti-spam (oculto para usuarios reales) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Sitio web</label>
          <input
            type="text"
            id="website"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Nombre */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-wider text-[#263238] mb-1.5"
            >
              Nombre <span className="text-rose-600" aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleTextChange}
              placeholder="Ej. Carlos Rodríguez"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#263238] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066B3] ${
                errors.fullName ? 'border-rose-500 bg-rose-50/40' : 'border-slate-300 bg-white'
              }`}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            />
            {errors.fullName && (
              <p
                id="fullName-error"
                role="alert"
                className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1"
              >
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Teléfono */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold uppercase tracking-wider text-[#263238] mb-1.5"
            >
              Teléfono <span className="text-rose-600" aria-hidden="true">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleTextChange}
              placeholder="Ej. 320 827 1724"
              className={`w-full px-4 py-3 rounded-xl border text-sm text-[#263238] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066B3] ${
                errors.phone ? 'border-rose-500 bg-rose-50/40' : 'border-slate-300 bg-white'
              }`}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && (
              <p
                id="phone-error"
                role="alert"
                className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1"
              >
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>
        </div>

        {/* Dirección del servicio */}
        <div>
          <label
            htmlFor="serviceAddress"
            className="block text-xs font-semibold uppercase tracking-wider text-[#263238] mb-1.5"
          >
            Dirección del servicio <span className="text-rose-600" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="serviceAddress"
            name="serviceAddress"
            value={formData.serviceAddress}
            onChange={handleTextChange}
            placeholder="Ej. Calle 75 #105C-15, barrio o ciudad"
            className={`w-full px-4 py-3 rounded-xl border text-sm text-[#263238] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066B3] ${
              errors.serviceAddress ? 'border-rose-500 bg-rose-50/40' : 'border-slate-300 bg-white'
            }`}
            aria-invalid={!!errors.serviceAddress}
            aria-describedby={errors.serviceAddress ? 'serviceAddress-error' : undefined}
          />
          {errors.serviceAddress && (
            <p
              id="serviceAddress-error"
              role="alert"
              className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              <span>{errors.serviceAddress}</span>
            </p>
          )}
        </div>

        {/* Tipo de servicio (selección múltiple) */}
        <fieldset
          aria-describedby={errors.serviceTypes ? 'serviceTypes-error' : undefined}
          className="space-y-2.5"
        >
          <legend className="block text-xs font-semibold uppercase tracking-wider text-[#263238]">
            Tipo de servicio (puedes elegir varios) <span className="text-rose-600" aria-hidden="true">*</span>
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {SERVICE_OPTIONS.map((service) => {
              const checked = formData.serviceTypes.includes(service);
              const inputId = `service-${service.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
              return (
                <label
                  key={service}
                  htmlFor={inputId}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                    checked
                      ? 'bg-sky-50 border-[#0066B3] text-[#0066B3] font-semibold'
                      : 'bg-white border-slate-200 text-[#263238] hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    id={inputId}
                    checked={checked}
                    onChange={() => handleServiceToggle(service)}
                    className="w-4 h-4 rounded border-slate-300 text-[#0066B3] focus:ring-[#0066B3]"
                  />
                  <span>{service}</span>
                </label>
              );
            })}
          </div>
          {errors.serviceTypes && (
            <p
              id="serviceTypes-error"
              role="alert"
              className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              <span>{errors.serviceTypes}</span>
            </p>
          )}
        </fieldset>

        {/* Preferencia de contacto */}
        <fieldset className="space-y-2.5">
          <legend className="block text-xs font-semibold uppercase tracking-wider text-[#263238]">
            ¿Cómo prefieres que te contactemos?
          </legend>
          <div className="flex flex-wrap gap-3">
            <label
              htmlFor="pref-whatsapp"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                formData.contactPreference === 'whatsapp'
                  ? 'bg-emerald-50 border-[#287A1C] text-[#287A1C] font-semibold'
                  : 'bg-white border-slate-200 text-[#263238] hover:bg-slate-50'
              }`}
            >
              <input
                type="radio"
                id="pref-whatsapp"
                name="contactPreference"
                value="whatsapp"
                checked={formData.contactPreference === 'whatsapp'}
                onChange={() =>
                  setFormData((prev) => ({ ...prev, contactPreference: 'whatsapp' }))
                }
                className="w-4 h-4 text-[#287A1C] focus:ring-[#287A1C]"
              />
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </label>

            <label
              htmlFor="pref-llamada"
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                formData.contactPreference === 'llamada'
                  ? 'bg-sky-50 border-[#0066B3] text-[#0066B3] font-semibold'
                  : 'bg-white border-slate-200 text-[#263238] hover:bg-slate-50'
              }`}
            >
              <input
                type="radio"
                id="pref-llamada"
                name="contactPreference"
                value="llamada"
                checked={formData.contactPreference === 'llamada'}
                onChange={() =>
                  setFormData((prev) => ({ ...prev, contactPreference: 'llamada' }))
                }
                className="w-4 h-4 text-[#0066B3] focus:ring-[#0066B3]"
              />
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Llamada telefónica</span>
            </label>
          </div>
        </fieldset>

        {/* Descripción opcional */}
        <div>
          <label
            htmlFor="description"
            className="block text-xs font-semibold uppercase tracking-wider text-[#263238] mb-1.5"
          >
            Descripción opcional
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleTextChange}
            placeholder="Cuéntanos detalles adicionales si lo deseas (ej. tipo de inmueble, cantidad de puntos o equipo a revisar)..."
            className={`w-full px-4 py-3 rounded-xl border text-sm text-[#263238] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066B3] ${
              errors.description ? 'border-rose-500 bg-rose-50/40' : 'border-slate-300 bg-white'
            }`}
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? 'description-error' : undefined}
          />
          {errors.description && (
            <p
              id="description-error"
              role="alert"
              className="mt-1.5 text-xs text-rose-600 font-medium flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              <span>{errors.description}</span>
            </p>
          )}
        </div>

        {/* Autorización de tratamiento de datos */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="acceptPolicy"
              name="acceptPolicy"
              checked={formData.acceptPolicy}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, acceptPolicy: e.target.checked }));
                if (errors.acceptPolicy) {
                  setErrors((prev) => ({ ...prev, acceptPolicy: undefined }));
                }
              }}
              className="w-4 h-4 mt-0.5 rounded border-slate-300 text-[#0066B3] focus:ring-[#0066B3]"
              aria-invalid={!!errors.acceptPolicy}
              aria-describedby={errors.acceptPolicy ? 'acceptPolicy-error' : undefined}
            />
            <label htmlFor="acceptPolicy" className="text-xs text-[#263238] leading-relaxed">
              Autorizo a {COMPANY_INFO.legalName} el tratamiento de mis datos de contacto para atender esta solicitud, conforme a la{' '}
              <Link
                href="/politica-de-privacidad"
                className="text-[#0066B3] underline font-semibold hover:text-[#005291]"
              >
                Política de Privacidad de COLFGAS
              </Link>
              . <span className="text-rose-600" aria-hidden="true">*</span>
            </label>
          </div>
          {errors.acceptPolicy && (
            <p
              id="acceptPolicy-error"
              role="alert"
              className="text-xs text-rose-600 font-medium ml-7 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
              <span>{errors.acceptPolicy}</span>
            </p>
          )}
        </div>

        {/* Botón de envío */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            ref={submitButtonRef}
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066B3] hover:bg-[#005291] disabled:opacity-60 disabled:cursor-not-allowed shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3] min-h-[48px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Enviando…</span>
              </>
            ) : (
              <span>Enviar Solicitud</span>
            )}
          </button>
          <a
            href={COMPANY_INFO.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-[#263238] bg-[#43BE24] hover:bg-[#37A51D] transition-all min-h-[48px]"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp directo: {COMPANY_INFO.phoneDisplay}</span>
          </a>
        </div>
      </form>

      {/* Modal de Confirmación Accesible */}
      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-success-title"
            aria-describedby="modal-success-desc"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 text-center space-y-5"
          >
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Cerrar ventana de confirmación"
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-[#263238] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3] transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 text-[#287A1C] flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h3
                id="modal-success-title"
                className="text-xl sm:text-2xl font-bold text-[#263238]"
              >
                ¡Solicitud recibida!
              </h3>
              <p
                id="modal-success-desc"
                className="text-sm text-[#5B6570] leading-relaxed"
              >
                Gracias por contactar a COLFGAS. Nos comunicaremos contigo por teléfono o WhatsApp.
              </p>
              {savedRequestId && (
                <p className="text-xs font-semibold text-[#0066B3] pt-1">
                  Número de referencia: #{savedRequestId}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                ref={modalCloseButtonRef}
                type="button"
                onClick={handleCloseModal}
                className="w-full min-h-[46px] inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#0066B3] hover:bg-[#005291] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3] transition-colors"
              >
                Cerrar
              </button>
              <a
                href={preparedWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#263238] bg-[#43BE24] hover:bg-[#37A51D] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enviar resumen por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
