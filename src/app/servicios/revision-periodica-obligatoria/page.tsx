import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  FileCheck,
  Wrench,
  Clock,
  ClipboardCheck,
} from 'lucide-react';
import { COMPANY_INFO } from '@/lib/constants';
import { JsonLd } from '@/components/JsonLd';
import { FaqAccordion, FaqItem } from '@/components/FaqAccordion';
import { getServicePageSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Revisión del Gas cada 5 Años (RPO)',
  description:
    'En COLFGAS te acompañamos durante el proceso de revisión del gas: revisamos tu instalación, reparamos daños o defectos y te orientamos en el proceso ante el organismo acreditado por ONAC.',
  alternates: {
    canonical: '/servicios/revision-periodica-obligatoria',
  },
};

const FAQS_RPO: FaqItem[] = [
  {
    question: '¿Qué es la Revisión Periódica Obligatoria (RPO) y cuándo debe hacerse?',
    answer:
      'La RPO es una inspección obligatoria de la instalación interna de gas natural que debe realizarse entre los 55 y los 60 meses. Puedes consultar la fecha límite exacta directamente en tu factura del servicio de gas.',
    category: 'Normativa y Plazos',
  },
  {
    question: '¿Quién realiza y certifica oficialmente la RPO?',
    answer:
      'La inspección oficial únicamente puede realizarla un Organismo de Inspección Acreditado por ONAC. Ese organismo acreditado es quien emite el certificado o informe de inspección correspondiente y lo reporta al distribuidor, como Vanti, entidad que recibe y registra dicho certificado.',
    category: 'Organismo Acreditado',
  },
  {
    question: '¿Cómo te ayuda COLFGAS antes de la Revisión Periódica Obligatoria?',
    answer:
      'En COLFGAS revisamos las condiciones de tu instalación de gas. Si encontramos daños o defectos, te explicamos qué se debe corregir y te presentamos una cotización; las reparaciones o adecuaciones tienen un costo adicional y solo se realizan con tu aprobación.',
    category: 'Acompañamiento COLFGAS',
  },
  {
    question: '¿Qué ocurre si durante la inspección oficial encuentran defectos?',
    answer:
      'Si el organismo acreditado encuentra defectos en la instalación interna, puedes corregirlos con COLFGAS —que los cotiza por separado con costo adicional y los ejecuta solo con tu aprobación— o con otro proveedor competente, y luego coordinar una nueva inspección oficial con un organismo acreditado por ONAC.',
    category: 'Corrección de Defectos',
  },
];

export default function RevisionPeriodicaObligatoriaPage() {
  const serviceJsonLd = getServicePageSchema({
    path: '/servicios/revision-periodica-obligatoria',
    pageTitle: 'Revisión del Gas cada 5 Años (RPO)',
    pageDescription:
      'En COLFGAS te acompañamos durante el proceso de revisión del gas: revisamos tu instalación, reparamos daños o defectos y te orientamos en el proceso ante el organismo acreditado por ONAC.',
    serviceName: 'Revisión del gas cada 5 años (RPO)',
    serviceType:
      'Acompañamiento, revisión técnica, reparaciones de daños o defectos y orientación para la Revisión Periódica Obligatoria (RPO)',
    serviceDescription:
      'En COLFGAS revisamos las condiciones de tu instalación de gas y te acompañamos durante el proceso de la Revisión Periódica Obligatoria. Si encontramos daños o defectos, te explicamos qué se debe corregir y te presentamos una cotización. Las reparaciones o adecuaciones tienen un costo adicional y solo se realizan con tu aprobación. Después, te orientamos sobre la inspección oficial con el organismo acreditado por ONAC, que emite el certificado y lo reporta a Vanti.',
    areaServed: 'Bogotá, Colombia',
    aboutName: 'Acompañamiento, revisión y reparaciones para la Revisión Periódica Obligatoria del gas (RPO)',
    mentions: [
      'Organismo de Inspección Acreditado por ONAC',
      'ONAC',
      'Vanti',
    ],
    breadcrumbName: 'Revisión del gas cada 5 años (RPO)',
  });

  const steps = [
    {
      title: '1. Verifica tu fecha en la factura',
      desc: 'La RPO se conoce comúnmente como revisión cada 5 años y su plazo oficial es entre los 55 y 60 meses. Consulta la fecha límite directamente en tu factura de gas.',
      icon: Clock,
    },
    {
      title: '2. Revisión técnica previa con COLFGAS',
      desc: 'Revisamos las condiciones de tu instalación interna. Si se requieren reparaciones o adecuaciones, COLFGAS las cotiza por separado, tienen costo adicional y solo se realizan con tu aprobación.',
      icon: Wrench,
    },
    {
      title: '3. Inspección oficial por organismo ONAC',
      desc: 'Un Organismo de Inspección Acreditado por ONAC realiza la inspección oficial, emite el certificado y lo reporta al distribuidor, como Vanti.',
      icon: FileCheck,
    },
    {
      title: '4. Si hay defectos, corrección y nueva inspección',
      desc: 'Puedes corregir los hallazgos con COLFGAS (cotizados por separado, con costo adicional y previa aprobación) o con otro proveedor competente, y luego coordinar una nueva inspección oficial con un organismo acreditado por ONAC.',
      icon: ClipboardCheck,
    },
  ];

  return (
    <>
      <JsonLd data={serviceJsonLd} />

      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-[#F4F7F8] via-white to-[#F4F7F8] border-b border-slate-200 py-12 sm:py-16 text-[#263238]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-3">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-[#5B6570]">
                <li>
                  <Link href="/" className="hover:text-[#0066B3] transition-colors">
                    Inicio
                  </Link>
                </li>
                <li>/</li>
                <li>
                  <Link href="/servicios" className="hover:text-[#0066B3] transition-colors">
                    Servicios
                  </Link>
                </li>
                <li>/</li>
                <li className="font-semibold text-[#0066B3]">
                  Revisión del gas cada 5 años (RPO)
                </li>
              </ol>
            </nav>

            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-100 text-[#0066B3] border border-sky-200 mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0066B3]" aria-hidden="true" />
              <span>Plazo oficial: entre 55 y 60 meses</span>
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-normal text-[#263238] leading-tight">
              Revisión del gas cada 5 años (RPO)
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#5B6570] max-w-3xl leading-relaxed">
              En COLFGAS revisamos las condiciones de tu instalación de gas y te acompañamos durante el proceso de la Revisión Periódica Obligatoria (plazo oficial entre <strong>55 y 60 meses</strong>). Si encontramos daños o defectos, te explicamos qué se debe corregir y te presentamos una cotización; las reparaciones o adecuaciones tienen costo adicional y solo se realizan con tu aprobación. La inspección oficial la realiza un organismo acreditado por ONAC, que emite el certificado y lo reporta a Vanti.
            </p>

            {/* Primary CTA */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066B3] hover:bg-[#005291] shadow-md transition-all"
              >
                <span>Solicitar revisión técnica</span>
                <ArrowRight className="w-4 h-4 text-white" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20 bg-white text-[#263238]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Acompañamiento para la revisión de gas a 5 años */}
          <div className="rounded-3xl bg-sky-50/60 border border-sky-200 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#0066B3] text-white flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#263238]">
                  Acompañamiento para la revisión de gas a 5 años
                </h2>
                <p className="text-sm sm:text-base text-[#5B6570] leading-relaxed max-w-3xl">
                  Nuestro servicio incluye la revisión técnica previa, la orientación sobre el proceso y la cotización por separado de cualquier ajuste requerido (con costo adicional y ejecución únicamente bajo tu aprobación), antes de que el organismo acreditado por ONAC realice la inspección oficial, emita el certificado y lo reporte a Vanti.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-sm text-[#263238]">
                  <li className="flex items-center gap-2 rounded-xl bg-white border border-sky-100 px-3.5 py-2.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#287A1C] flex-shrink-0" aria-hidden="true" />
                    <span>Revisión técnica de la instalación</span>
                  </li>
                  <li className="flex items-center gap-2 rounded-xl bg-white border border-sky-100 px-3.5 py-2.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#287A1C] flex-shrink-0" aria-hidden="true" />
                    <span>Cotización de ajustes requeridos</span>
                  </li>
                  <li className="flex items-center gap-2 rounded-xl bg-white border border-sky-100 px-3.5 py-2.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#287A1C] flex-shrink-0" aria-hidden="true" />
                    <span>Reparaciones con aprobación previa</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Qué se revisa y cómo consultar la fecha límite en la factura */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#F4F7F8] border border-slate-200 p-6 sm:p-8 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#263238]">
                ¿Qué revisamos en tu instalación de gas?
              </h2>
              <p className="text-sm text-[#5B6570] leading-relaxed">
                Antes de la visita del organismo acreditado, verificamos los puntos técnicos clave para detectar posibles hallazgos y preparar la instalación antes de la visita oficial:
              </p>
              <ul className="space-y-2.5 text-sm text-[#263238]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#287A1C] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Estado de tuberías fijas, uniones y pruebas de hermeticidad para descartar fugas.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#287A1C] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Funcionamiento de válvulas de paso, llaves de corte y reguladores de presión.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#287A1C] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Condiciones de ventilación en recintos con estufas, hornos o calentadores.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#287A1C] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Si se requieren ajustes o reparaciones, se cotizan por separado con costo adicional y solo se realizan con tu aprobación.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-[#F4F7F8] border border-slate-200 p-6 sm:p-8 space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#263238]">
                ¿Cómo consultar la fecha límite en tu factura?
              </h2>
              <p className="text-sm text-[#5B6570] leading-relaxed">
                La Revisión Periódica Obligatoria debe realizarse entre los <strong>55 y 60 meses</strong> contados desde la última certificación o habilitación del servicio.
              </p>
              <ul className="space-y-2.5 text-sm text-[#263238]">
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0066B3] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Revisa el recuadro informativo o la sección de <strong>“Revisión Periódica”</strong> en tu factura mensual del servicio de gas.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0066B3] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Allí aparece la <strong>fecha máxima límite</strong> para presentar el certificado emitido por un organismo acreditado por ONAC.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0066B3] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Programar tu revisión técnica previa con anticipación te da tiempo para corregir cualquier defecto antes de esa fecha.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Pasos del Proceso RPO */}
          <div>
            <div className="max-w-3xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0066B3]">
                Paso a Paso
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#263238] mt-1">
                ¿Cómo funciona el proceso de la RPO?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5B6570]">
                Sigue estas etapas para preparar tu instalación a tiempo y evitar contratiempos durante la inspección oficial.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="rounded-2xl bg-[#F4F7F8] border border-slate-200 p-6 space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-[#0066B3] flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#263238]">{step.title}</h3>
                    <p className="text-sm text-[#5B6570] leading-relaxed">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#287A1C]">
                Dudas Frecuentes
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#263238] mt-1">
                Preguntas frecuentes sobre la RPO
              </h2>
            </div>

            <FaqAccordion items={FAQS_RPO} />
          </div>

          {/* CTA & Internal Links */}
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10 text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#263238]">
              ¿Se acerca la fecha de tu Revisión Periódica Obligatoria?
            </h2>
            <p className="text-sm sm:text-base text-[#5B6570] max-w-2xl mx-auto">
              Contáctanos para revisar tu instalación interna y, si se requieren reparaciones o adecuaciones, recibir una cotización por separado para ejecutarlas con tu aprobación antes de la inspección oficial con el organismo acreditado por ONAC.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066B3] hover:bg-[#005291] shadow-md transition-all"
              >
                <span>Solicitar revisión técnica</span>
                <ArrowRight className="w-4 h-4 text-white" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-2.5 text-xs">
              <span className="font-bold text-[#263238]">Enlaces relacionados:</span>
              <Link
                href="/servicios"
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-[#263238] font-semibold transition-colors"
              >
                Todos los servicios
              </Link>
              <Link
                href="/servicios/mantenimiento"
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-[#263238] font-semibold transition-colors"
              >
                Mantenimiento de redes
              </Link>
              <Link
                href="/servicios/gas-residencial"
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-[#263238] font-semibold transition-colors"
              >
                Gas residencial
              </Link>
              <Link
                href="/preguntas-frecuentes"
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-[#263238] font-semibold transition-colors"
              >
                Preguntas frecuentes
              </Link>
              <Link
                href="/contacto"
                className="px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:bg-slate-100 text-[#0066B3] font-semibold transition-colors"
              >
                Página de contacto
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
