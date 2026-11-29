'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  Filter,
  AlertTriangle,
} from 'lucide-react';

export interface FaqPageItem {
  question: string;
  answer: string;
  category:
    | 'Certificación'
    | 'Servicios'
    | 'Contacto y Cotización'
    | 'Calidad y Seguridad'
    | 'Cobertura';
  hasConfirmationNote?: boolean;
}

export function FaqPageClient({ faqs }: { faqs: FaqPageItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = [
    'Todas',
    'Certificación',
    'Servicios',
    'Contacto y Cotización',
    'Calidad y Seguridad',
    'Cobertura',
  ];

  const filteredFaqs =
    selectedCategory === 'Todas'
      ? faqs
      : faqs.filter((f) => f.category === selectedCategory);

  return (
    <>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#F4F7F8] via-white to-[#F4F7F8] border-b border-slate-200 py-12 sm:py-16 text-[#263238]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex items-center justify-center sm:justify-start gap-2 text-xs text-[#5B6570]">
              <li>
                <Link href="/" className="hover:text-[#0066B3] transition-colors">
                  Inicio
                </Link>
              </li>
              <li>/</li>
              <li className="font-semibold text-[#0066B3]">Preguntas Frecuentes</li>
            </ol>
          </nav>

          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-[#0066B3] border border-sky-200 mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#0066B3]" aria-hidden="true" />
            <span>Centro de Respuestas Técnicas</span>
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-normal text-[#263238] leading-tight">
            Preguntas Frecuentes
          </h1>

          <p className="mt-3 text-base sm:text-lg text-[#5B6570] max-w-3xl leading-relaxed">
            Información clara sobre nuestros servicios en redes fijas de gas natural, técnicos certificados por el SENA, registro SIC y canales de contacto.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Verified Information Box */}
          <div className="mb-10 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#263238] flex items-start gap-3.5">
            <ShieldCheck className="w-6 h-6 text-[#287A1C] flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm space-y-1">
              <strong className="font-bold text-[#287A1C]">Información Verificada:</strong> Las respuestas presentadas en esta sección corresponden a los datos oficiales confirmados por COLFGAS CONSTRUCCIONES S.A.S.
            </div>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="mb-10 flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="text-xs font-bold text-[#5B6570] uppercase tracking-wider mr-2 hidden sm:inline-flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              Filtrar por:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setOpenIndex(0);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#0066B3] ${
                  selectedCategory === cat
                    ? 'bg-[#0066B3] text-white shadow-sm'
                    : 'bg-slate-100 text-[#263238] hover:bg-slate-200'
                }`}
                aria-pressed={selectedCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-4 mb-16">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white shadow-sm transition-all overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066B3] hover:bg-slate-50/70 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg bg-sky-50 text-[#0066B3] font-bold text-xs flex items-center justify-center flex-shrink-0">
                        {idx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#263238]">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#5B6570] transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? 'rotate-180 text-[#0066B3]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 text-sm text-[#5B6570] leading-relaxed border-t border-slate-100 bg-[#F4F7F8]/40">
                      <p>{faq.answer}</p>
                      {faq.hasConfirmationNote && (
                        <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-amber-700 flex-shrink-0" aria-hidden="true" />
                          <span>Dato sujeto a validación final con el cliente o memoria de obra.</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Contact & Navigation Banner */}
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-4">
            <h3 className="text-2xl font-bold text-[#263238]">
              ¿Tienes otra pregunta sobre tu proyecto de gas?
            </h3>
            <p className="text-sm text-[#5B6570] max-w-xl mx-auto">
              Comunícate con nuestro equipo para recibir orientación técnica y cotizaciones sobre redes fijas de gas.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/servicios"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#0066B3] bg-white border border-sky-200 hover:bg-sky-50 shadow-sm transition-all"
              >
                <span>Ver Servicios</span>
              </Link>
              <Link
                href="/servicios/mantenimiento"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#287A1C] bg-white border border-emerald-200 hover:bg-emerald-50 shadow-sm transition-all"
              >
                <span>Servicio de Mantenimiento</span>
              </Link>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0066B3] hover:bg-[#005291] shadow-md transition-all"
              >
                <span>Contactar / Cotizar</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
