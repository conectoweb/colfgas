'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/constants';
import { MessageCircle, CheckCircle2, Phone, AlertCircle } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Instalación interna residencial',
  'Instalación interna comercial',
  'Instalación industrial',
  'Revisión obligatoria de cinco años',
  'Mantenimiento de calentadores',
  'Punto adicional',
  'Reparaciones',
  'Mantenimiento de redes',
  'Trámites y solicitudes',
] as const;

interface FormData {
  fullName: string;
  phone: string;
  serviceAddress: string;
  serviceTypes: string[];
  description: string;
  contactPreference: 'whatsapp' | 'llamada';
  acceptPolicy: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  serviceAddress?: string;
  serviceTypes?: string;
  acceptPolicy?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    serviceAddress: '',
    serviceTypes: [],
    description: '',
    contactPreference: 'whatsapp',
    acceptPolicy: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const [preparedWhatsappUrl, setPreparedWhatsappUrl] = useState<string>(
    COMPANY_INFO.whatsapp.url
  );

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Por favor ingresa tu nombre.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Por favor ingresa un número de teléfono o celular.';
    } else if (!/^[0-9+ ()-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Ingresa un formato de teléfono válido (ej. 320 827 1724).';
    }

    if (!formData.serviceAddress.trim()) {
      newErrors.serviceAddress = 'Por favor ingresa la dirección donde requieres el servicio.';
    }

    if (formData.serviceTypes.length === 0) {
      newErrors.serviceTypes = 'Selecciona al menos un tipo de servicio.';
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
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('idle');
      return;
    }

    const preferenceLabel =
      formData.contactPreference === 'llamada' ? 'Llamada telefónica' : 'WhatsApp';

    const text = `*SOLICITUD DE SERVICIO - COLFGAS CONSTRUCCIONES S.A.S.*
👤 *Nombre:* ${formData.fullName.trim()}
📞 *Teléfono:* ${formData.phone.trim()}
📍 *Dirección del servicio:* ${formData.serviceAddress.trim()}
🛠️ *Tipos de servicio:* ${formData.serviceTypes.join(', ')}
📲 *Prefiere contacto por:* ${preferenceLabel}${
      formData.description.trim()
        ? `\n📝 *Descripción:* ${formData.description.trim()}`
        : ''
    }

_Enviado desde el formulario del sitio web de COLFGAS_`;

    const encoded = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.number}?text=${encoded}`;

    setPreparedWhatsappUrl(whatsappUrl);
    if (formData.contactPreference === 'whatsapp') {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
    setStatus('success');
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
              <p className="font-bold text-[#287A1C]">¡Solicitud preparada correctamente!</p>
              <p className="mt-1 text-emerald-900">
                {formData.contactPreference === 'whatsapp'
                  ? 'Preparamos tu mensaje para enviarlo por WhatsApp. Si la ventana no se abrió automáticamente, usa el botón de abajo.'
                  : `Elegiste contacto por llamada telefónica. Puedes llamarnos directamente al ${COMPANY_INFO.phoneDisplay} o enviar tu resumen por WhatsApp.`}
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

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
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
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm text-[#263238] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066B3]"
          />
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
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066B3] hover:bg-[#005291] shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3] min-h-[48px]"
          >
            <span>Enviar Solicitud</span>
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
    </div>
  );
}
