import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { FaqPageClient, FaqPageItem } from '@/components/FaqPageClient';
import { getFaqPageSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Preguntas Frecuentes',
  description:
    'Preguntas frecuentes sobre certificaciones, redes fijas de gas natural residencial e industrial, pruebas de hermeticidad y contacto con COLFGAS.',
  alternates: {
    canonical: '/preguntas-frecuentes',
  },
};

const ALL_FAQS: FaqPageItem[] = [
  {
    question: '¿Los técnicos de COLFGAS cuentan con certificación del SENA?',
    answer:
      'Sí. En COLFGAS CONSTRUCCIONES S.A.S. los técnicos son certificados por el SENA para ejecutar instalaciones, reparaciones y mantenimientos en redes fijas de gas natural. Además, la empresa cuenta con Código SIC de registro: 900934610 (alcance residencial y comercial; este registro no constituye una certificación de conformidad, garantía del servicio ni acreditación).',
    category: 'Certificación',
  },
  {
    question: '¿Qué tipo de servicios ofrece COLFGAS CONSTRUCCIONES S.A.S.?',
    answer:
      'Nos especializamos en tres áreas fundamentales: 1) Construcción de redes matrices y acometidas de gas; 2) Instalación de redes de distribución interna, montantes verticales y centros de medición; y 3) Mantenimiento técnico de sistemas de gas y pruebas de hermeticidad para edificaciones residenciales e industriales.',
    category: 'Servicios',
  },
  {
    question: '¿COLFGAS presta servicios para gas vehicular o conversión de motores?',
    answer:
      'No. En COLFGAS estamos enfocados exclusivamente en redes fijas de gas por tubería para edificaciones de vivienda, comercio e industrias. No realizamos conversión de motores a gas, no comercializamos cilindros vehiculares ni operamos estaciones de servicio de combustible vehicular (GNCV).',
    category: 'Servicios',
  },
  {
    question: '¿Ofrecen mantenimiento a calentadores o estufas domésticas?',
    answer:
      'Nuestro portafolio de mantenimiento cubre la infraestructura de la red de gas: tuberías fijas, montantes, reguladores de presión, válvulas de corte y pruebas de hermeticidad. La atención de gasodomésticos o artefactos de consumo individuales requiere evaluación previa caso a caso [CONFIRMAR CON COLFGAS].',
    category: 'Servicios',
    hasConfirmationNote: true,
  },
  {
    question: '¿Cómo puedo solicitar una cotización o visita técnica?',
    answer:
      'Puedes comunicarte a través de nuestra página de contacto oficial por WhatsApp o llamada telefónica. Atendemos solicitudes tanto para obras nuevas en planos como para reparaciones o mantenimiento de redes de gas en Bogotá y municipios vecinos.',
    category: 'Contacto y Cotización',
  },
  {
    question: '¿Dónde está ubicada la dirección de contacto de COLFGAS?',
    answer:
      'Nuestra dirección de contacto está ubicada en la Calle 75 #105C-15, Bogotá, Colombia.',
    category: 'Contacto y Cotización',
  },
  {
    question: '¿Cuál es la cobertura geográfica de atención de COLFGAS?',
    answer:
      'Nuestra base de operaciones principal se encuentra en Bogotá y la región de Cundinamarca, con capacidad operativa de evaluar proyectos en otras zonas del país según el alcance de la obra [CONFIRMAR COBERTURA EXACTA CON COLFGAS].',
    category: 'Cobertura',
    hasConfirmationNote: true,
  },
  {
    question: '¿Cuáles son los horarios de atención al público?',
    answer:
      'Atendemos consultas y requerimientos a través de nuestros canales oficiales de contacto durante jornada laboral [CONFIRMAR HORARIO EXACTO CON COLFGAS]. Para urgencias de obra coordinamos previamente con el cliente.',
    category: 'Contacto y Cotización',
    hasConfirmationNote: true,
  },
  {
    question: '¿Qué es una prueba de hermeticidad y por qué es indispensable?',
    answer:
      'Es un ensayo de seguridad neumática reglamentario en el que se presuriza la red con aire o gas inerte utilizando un manómetro certificado. Permite constatar que no existan microfugas ni caídas de presión en las uniones de la tubería, siendo requisito obligatorio para la habilitación del servicio de gas ante la empresa distribuidora.',
    category: 'Calidad y Seguridad',
  },
  {
    question: '¿Qué estándares de calidad y seguridad rigen los proyectos de COLFGAS?',
    answer:
      'Nuestras instalaciones se ejecutan con criterios de seguridad técnica y pruebas de hermeticidad (verificación de ausencia de fugas) por técnicos certificados por el SENA.',
    category: 'Calidad y Seguridad',
  },
  {
    question: '¿Qué documentación técnica suministra COLFGAS para la contratación de obras?',
    answer:
      'COLFGAS CONSTRUCCIONES S.A.S. entrega la propuesta comercial formal, memorias técnicas, planos hidrosanitarios de gas y certificados de conformidad requeridos para la ejecución y legalización de proyectos residenciales e industriales.',
    category: 'Certificación',
  },
];

export default function PreguntasFrecuentesPage() {
  const faqJsonLd = getFaqPageSchema(ALL_FAQS);

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <FaqPageClient faqs={ALL_FAQS} />
    </>
  );
}
