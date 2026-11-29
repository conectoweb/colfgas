/**
 * Constantes y Datos Oficiales del Sitio Web
 * COLFGAS CONSTRUCCIONES S.A.S.
 *
 * DATOS CONFIRMADOS:
 * - Técnicos certificados por el SENA.
 * - Enfoque exclusivo: Redes de gas para construcciones residenciales e industriales.
 *   (NO ofrece gas para vehículos, estaciones de servicio, conversión ni automotores).
 * - Servicios: Construcción, instalación y mantenimiento de redes de gas.
 * - WhatsApp y teléfono: 320 827 1724 (https://wa.me/573208271724 / tel:+573208271724).
 * - Dirección: Calle 75 #105C-15, Bogotá, Colombia.
 * - Cualquier dato no confirmado formalmente se señala como [CONFIRMAR CON COLFGAS].
 */

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  sector: 'residencial' | 'industrial' | 'ambos';
  summary: string;
  description: string;
  features: string[];
  normativa: string;
  needsConfirmation?: boolean;
  confirmationNote?: string;
  iconName: string;
  ctaLabel?: string;
  ctaHref?: string;
  detailHref?: string;
  detailLabel?: string;
}

export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  scopeItems: string[];
  normativa: string;
  iconName: string;
  imageSrc: string;
  imageAlt: string;
  targetHref: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residencial' | 'Industrial' | 'Obra Civil' | 'Mantenimiento';
  sectorLabel: string;
  location: string;
  scope: string;
  description: string;
  isPlaceholder: boolean;
  confirmationDetails: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface DifferentialItem {
  title: string;
  description: string;
  badge?: string;
  iconName: string;
}

export const COMPANY_INFO = {
  legalName: 'COLFGAS CONSTRUCCIONES S.A.S.',
  tradeName: 'COLFGAS',
  senaCertification: 'Técnicos certificados por el SENA',
  sicCode: '900934610',
  sicDisclaimer:
    'Este registro no constituye una certificación de conformidad, garantía del servicio ni acreditación.',
  slogan: 'Instalaciones de gas natural para viviendas, comercios e industrias',
  missionStatement:
    'Empresa dedicada a instalaciones, puntos adicionales, reparaciones, mantenimientos, trámites y solicitudes para redes fijas de gas natural en viviendas, comercios e industrias, con técnicos certificados por el SENA.',
  focusDisclaimer:
    'Especialistas en redes e instalaciones fijas de gas para viviendas, comercios e industrias. No ofrecemos servicios para gas vehicular, conversión de motores ni estaciones de servicio (GNCV).',
  phoneDisplay: '320 827 1724',
  phoneValue: '+573208271724',
  phoneCallUrl: 'tel:+573208271724',
  phones: [
    {
      display: '320 827 1724',
      value: '+573208271724',
      label: 'Línea Directa y WhatsApp',
      isConfirmed: true,
    },
  ],
  whatsapp: {
    number: '573208271724',
    display: '320 827 1724',
    url: 'https://wa.me/573208271724',
    defaultMessage:
      'Hola, me comunico desde el sitio web de COLFGAS CONSTRUCCIONES S.A.S. Deseo solicitar asesoría o cotización para un servicio de gas natural.',
    isConfirmed: true,
  },
  contactAddress: 'Calle 75 #105C-15, Bogotá, Colombia',
  address: 'Calle 75 #105C-15, Bogotá, Colombia',
  isAddressConfirmed: true,
  addressDetails: 'Dirección de contacto: Calle 75 #105C-15, Bogotá, Colombia',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle+75+%23105C-15%2C+Bogot%C3%A1%2C+Colombia',
  coverageArea: '[CONFIRMAR COBERTURA EXACTA CON COLFGAS]',
  hours: '[CONFIRMAR HORARIO EXACTO CON COLFGAS]',
  email: 'colfgas@gmail.com',
  socialMedia: {
    facebook: 'https://www.facebook.com/p/Colfgas-Construcciones-SAS-100066587345532/',
    isFacebookConfirmed: true,
  },
};

export const SITE_METADATA = {
  siteName: 'COLFGAS CONSTRUCCIONES S.A.S.',
  defaultTitle: 'Instalaciones de Gas Natural | COLFGAS',
  titleTemplate: '%s | COLFGAS CONSTRUCCIONES S.A.S.',
  defaultDescription:
    'Instalaciones, puntos adicionales, reparaciones, mantenimientos y trámites para redes fijas de gas natural. Técnicos certificados por el SENA.',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL &&
    !process.env.NEXT_PUBLIC_SITE_URL.includes('localhost')
      ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
      : 'https://colfgas.com',
  locale: 'es_CO',
};

export const NAV_LINKS = [
  { name: 'Inicio', href: '/' },
  { name: 'Servicios', href: '/servicios' },
  { name: 'Proyectos', href: '/proyectos' },
  { name: 'Nosotros', href: '/nosotros' },
];

export const ABOUT_SUB_LINKS = [
  {
    name: 'Sobre nosotros',
    href: '/nosotros',
    description: 'Empresa especializada en redes de gas para vivienda e industria',
  },
  {
    name: 'Preguntas frecuentes',
    href: '/preguntas-frecuentes',
    description: 'Respuestas a dudas habituales sobre procesos y servicios',
  },
  {
    name: 'Mapa del sitio',
    href: '/mapa-del-sitio',
    description: 'Índice visual y navegable de todas las páginas del sitio',
  },
];

export const SERVICE_SUB_LINKS = [
  {
    name: 'Todos los servicios',
    href: '/servicios',
    description: 'Portafolio integral de redes e ingeniería de gas',
  },
  {
    name: 'Gas residencial',
    href: '/servicios/gas-residencial',
    description: 'Redes y montantes para edificios multifamiliares y vivienda',
  },
  {
    name: 'Gas industrial',
    href: '/servicios/gas-industrial',
    description: 'Líneas y estaciones de regulación para industrias y comercio',
  },
  {
    name: 'Mantenimiento de redes',
    href: '/servicios/mantenimiento',
    description: 'Mantenimiento de sistemas de gas y pruebas de hermeticidad',
  },
];

/**
 * SERVICIOS CONFIRMADOS:
 * Construcción, instalación y mantenimiento de redes de gas para viviendas e industria.
 */
export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'construccion-redes',
    slug: 'construccion',
    title: 'Instalaciones Internas y Puntos Adicionales',
    shortTitle: 'Instalaciones y Puntos',
    sector: 'ambos',
    summary:
      'Instalación interna residencial, instalación interna comercial, instalación industrial y habilitación de punto adicional para equipos a gas.',
    description:
      'Ejecutamos instalaciones de redes fijas de gas natural para viviendas, comercios e industrias con técnicos certificados por el SENA, incluyendo tendido de tuberías, centros de medición y puntos adicionales.',
    features: [
      'Instalación interna residencial para casas y apartamentos',
      'Instalación interna comercial para locales y cocinas',
      'Instalación industrial para procesos térmicos y calderas',
      'Habilitación de punto adicional para estufas o calentadores',
      'Montaje de tuberías fijas y centros de medición',
    ],
    normativa: 'Técnicos Certificados SENA',
    iconName: 'Building2',
  },
  {
    id: 'instalacion-redes',
    slug: 'instalacion',
    title: 'Mantenimiento de Redes y Calentadores',
    shortTitle: 'Mantenimiento',
    sector: 'ambos',
    summary:
      'Mantenimiento de redes de gas natural y mantenimiento de calentadores para un funcionamiento seguro en hogares, comercios e industrias.',
    description:
      'Realizamos mantenimiento preventivo y correctivo en redes fijas de gas natural y calentadores, revisando uniones, válvulas y presión de trabajo con técnicos certificados por el SENA.',
    features: [
      'Mantenimiento de redes fijas de gas natural',
      'Mantenimiento de calentadores a gas',
      'Inspección de válvulas de corte y reguladores',
      'Pruebas de hermeticidad (verificación de ausencia de fugas)',
      'Adecuación técnica de ventilación y conexiones',
    ],
    normativa: 'Vivienda, Comercio e Industria',
    iconName: 'Wrench',
  },
  {
    id: 'mantenimiento-redes',
    slug: 'mantenimiento',
    title: 'Reparaciones, Revisión de 5 Años y Trámites',
    shortTitle: 'Reparaciones y Trámites',
    sector: 'ambos',
    summary:
      'Reparaciones en redes de gas, preparación para revisión obligatoria de cinco años, trámites y solicitudes asociadas a redes fijas.',
    description:
      'Atendemos reparaciones de fugas o fallas en tuberías, alistamiento para la revisión obligatoria de cinco años y acompañamiento en trámites y solicitudes de redes de gas natural.',
    features: [
      'Reparaciones de tuberías y detección de fugas de gas',
      'Alistamiento para la revisión obligatoria de cinco años',
      'Gestión de trámites y solicitudes para redes fijas',
      'Sustitución de reguladores, llaves de paso y accesorios',
      'Verificación de presión estática con manómetro',
    ],
    normativa: 'Inspección y Trámites',
    iconName: 'ShieldCheck',
  },
  {
    id: 'revision-periodica-obligatoria',
    slug: 'revision-periodica-obligatoria',
    title: 'Revisión del gas cada 5 años (RPO)',
    shortTitle: 'Revisión cada 5 años (RPO)',
    sector: 'ambos',
    summary:
      'En COLFGAS revisamos las condiciones de tu instalación de gas y te acompañamos durante el proceso de la Revisión Periódica Obligatoria. Si encontramos daños o defectos, te explicamos qué se debe corregir y te presentamos una cotización.',
    description:
      'En COLFGAS revisamos las condiciones de tu instalación de gas y te acompañamos durante el proceso de la Revisión Periódica Obligatoria. Si encontramos daños o defectos, te explicamos qué se debe corregir y te presentamos una cotización. Las reparaciones o adecuaciones tienen un costo adicional y solo se realizan con tu aprobación. Después, te orientamos sobre la inspección oficial con el organismo acreditado por ONAC, que emite el certificado y lo reporta a Vanti.',
    features: [
      'Revisión de condiciones de la instalación de gas entre los 55 y 60 meses',
      'Si hay daños o defectos, te explicamos qué corregir y te presentamos cotización',
      'Las reparaciones o adecuaciones tienen costo adicional y solo se realizan con tu aprobación',
      'Orientación sobre la inspección oficial con el organismo acreditado por ONAC',
      'El organismo acreditado por ONAC emite el certificado y lo reporta a Vanti',
    ],
    normativa: 'Revisión cada 5 años • Certificación oficial: Organismo ONAC',
    iconName: 'ShieldCheck',
    ctaLabel: 'Solicitar revisión técnica',
    ctaHref: '/contacto',
    detailHref: '/servicios/revision-periodica-obligatoria',
    detailLabel: 'Ver detalle RPO →',
  },
];

/**
 * SOLUCIONES SEPARADAS: RESIDENCIALES E INDUSTRIALES
 */
export const RESIDENTIAL_SOLUTION: SolutionItem = {
  id: 'solucion-residencial',
  title: 'Instalaciones de Gas Residencial y Comercial',
  subtitle: 'Instalación interna residencial, comercial, puntos adicionales y revisión de cinco años',
  description:
    'Ejecutamos instalaciones internas residenciales y comerciales, puntos adicionales, mantenimiento de calentadores, reparaciones y alistamiento para la revisión obligatoria de cinco años con técnicos certificados por el SENA.',
  scopeItems: [
    'Instalación interna residencial y comercial en redes fijas de gas natural',
    'Adecuación de punto adicional para estufas, hornos o calentadores',
    'Alistamiento técnico para la revisión obligatoria de cinco años',
    'Mantenimiento de calentadores y revisión de ventilaciones',
    'Pruebas de hermeticidad (verificación de que no existan fugas)',
    'Trámites y solicitudes para redes internas de gas',
  ],
  normativa: 'Técnicos Certificados SENA',
  iconName: 'Home',
  imageSrc: '/images/galeria/gran-banco-de-medidores-de-gas.webp',
  imageAlt: 'Batería centralizada de medidores de gas natural en gabinete técnico para edificación residencial',
  targetHref: '/servicios/gas-residencial',
};

export const INDUSTRIAL_SOLUTION: SolutionItem = {
  id: 'solucion-industrial',
  title: 'Instalaciones de Gas Industrial',
  subtitle: 'Líneas de suministro y mantenimiento de redes para plantas y comercios',
  description:
    'Realizamos instalaciones industriales de gas natural, tendido de tuberías fijas, reparaciones y mantenimiento de redes con técnicos certificados por el SENA.',
  scopeItems: [
    'Instalación industrial de redes fijas de gas natural',
    'Líneas de suministro en acero soldado y polietileno PEAD',
    'Estaciones de regulación y medición (control de presión y consumo)',
    'Conexión técnica para calderas, hornos y equipos industriales',
    'Reparaciones y mantenimiento preventivo de redes industriales',
    'Pruebas de hermeticidad y verificación de uniones',
  ],
  normativa: 'Técnicos Certificados SENA',
  iconName: 'Factory',
  imageSrc: '/images/galeria/corredor-de-obra-con-tuberias-amarillas.webp',
  imageAlt: 'Tendido de tuberías de gas en corredor técnico de obra para sector industrial y comercial',
  targetHref: '/servicios/gas-industrial',
};

/**
 * PROYECTOS: Fotografías documentales reales entregadas para el sitio
 * (No se inventan ubicaciones, alcances, resultados ni nombres de proyectos)
 */
export const PROJECTS_GALLERY: ProjectItem[] = [
  {
    id: 'proyecto-1',
    title: 'Medidores y Red Interna Residencial',
    category: 'Residencial',
    sectorLabel: 'Sector Residencial',
    location: 'Instalación interna y medidores',
    scope: 'Instalación de batería centralizada de medidores y tuberías de distribución en red fija',
    description:
      'Montaje de centros de medición residenciales con reguladores individuales y válvulas de corte.',
    isPlaceholder: false,
    confirmationDetails: 'Instalación interna y centros de medición',
    imageSrc: '/images/galeria/gran-banco-de-medidores-de-gas.webp',
    imageAlt: 'Batería centralizada de medidores de gas natural instalada en gabinete técnico residencial',
  },
  {
    id: 'proyecto-2',
    title: 'Tendido de Colectores y Líneas de Gas',
    category: 'Industrial',
    sectorLabel: 'Sector Comercial e Industrial',
    location: 'Líneas y colectores',
    scope: 'Montaje de colectores, tuberías de distribución y válvulas de control en obra',
    description:
      'Montaje de colectores y líneas de suministro fijo para instalaciones comerciales e industriales.',
    isPlaceholder: false,
    confirmationDetails: 'Tendido de líneas y colectores',
    imageSrc: '/images/galeria/colectores-de-gas-en-obra.webp',
    imageAlt: 'Montaje de colectores y tuberías fijas de gas natural en obra',
  },
  {
    id: 'proyecto-3',
    title: 'Mantenimiento e Inspección de Redes',
    category: 'Mantenimiento',
    sectorLabel: 'Mantenimiento e Inspección',
    location: 'Revisión técnica de redes',
    scope: 'Revisión técnica de uniones, válvulas y pruebas de hermeticidad en tubería fija',
    description:
      'Inspección y ajuste de tuberías para verificar el funcionamiento seguro de la red y ausencia de fugas.',
    isPlaceholder: false,
    confirmationDetails: 'Mantenimiento y pruebas de hermeticidad',
    imageSrc: '/images/galeria/tecnico-revisando-tuberias-de-gas.webp',
    imageAlt: 'Técnico certificado realizando inspección y mantenimiento en tuberías de gas natural',
  },
];

/**
 * POR QUÉ ELEGIRNOS:
 * Basado estrictamente en datos confirmados.
 */
export const WHY_CHOOSE_US: DifferentialItem[] = [
  {
    title: 'Técnicos Certificados por el SENA',
    description:
      'Nuestro personal técnico cuenta con certificación del SENA para ejecutar instalaciones, reparaciones y mantenimientos de redes fijas de gas natural.',
    badge: 'Personal Calificado',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Portafolio Integral en Redes Fijas',
    description:
      'Atendemos instalación interna residencial, comercial e industrial, puntos adicionales, mantenimiento de calentadores, revisión de cinco años y trámites.',
    badge: 'Vivienda, Comercio e Industria',
    iconName: 'Building2',
  },
  {
    title: 'Pruebas de Hermeticidad y Seguridad',
    description:
      'Verificamos las uniones y la presión de las tuberías mediante pruebas de hermeticidad (control de fugas) antes de poner en servicio la red.',
    badge: 'Control Técnico',
    iconName: 'CheckCircle2',
  },
  {
    title: 'Atención Directa por Teléfono y WhatsApp',
    description:
      'Comunícate directamente con nuestro equipo a través de la página de Contacto o mediante el formulario del sitio para solicitar asesoría o cotización.',
    badge: 'Contacto Directo',
    iconName: 'Wrench',
  },
];

export const DIFFERENTIALS = WHY_CHOOSE_US;

/**
 * PREGUNTAS FRECUENTES:
 * Basadas únicamente en datos confirmados.
 */
export const FAQS_LANDING = [
  {
    question: '¿Quiénes realizan las instalaciones y mantenimientos en COLFGAS?',
    answer:
      'Los trabajos de instalación, reparación y mantenimiento son ejecutados por técnicos certificados por el SENA.',
    category: 'Certificación SENA',
  },
  {
    question: '¿Qué servicios ofrece COLFGAS para redes de gas natural?',
    answer:
      'Ofrecemos instalación interna residencial, instalación interna comercial, instalación industrial, punto adicional, revisión obligatoria de cinco años, mantenimiento de calentadores, mantenimiento de redes, reparaciones, trámites y solicitudes.',
    category: 'Servicios',
  },
  {
    question: '¿Qué significa el Código SIC de registro 900934610?',
    answer:
      'Código SIC de registro: 900934610 (alcance residencial y comercial). Este registro no constituye una certificación de conformidad, garantía del servicio ni acreditación.',
    category: 'Registro SIC',
  },
  {
    question: '¿Prestan servicios para gas vehicular o conversión de motores?',
    answer:
      'No. COLFGAS trabaja exclusivamente con redes fijas de gas natural para viviendas, comercios e industrias. No prestamos servicios para gas vehicular (GNCV) ni estaciones de servicio.',
    category: 'Alcance Operativo',
  },
  {
    question: '¿Cómo puedo solicitar una cotización o servicio?',
    answer:
      'Puedes llenar el formulario en nuestra página de Contacto, o comunicarte desde allí mediante nuestros botones de llamada telefónica y WhatsApp.',
    category: 'Contacto',
  },
  {
    question: '¿Cuál es la dirección de contacto de COLFGAS?',
    answer:
      'La dirección de contacto informada por el cliente es Calle 75 #105C-15, Bogotá, Colombia.',
    category: 'Ubicación',
  },
];

/**
 * CHECKLIST DE VALIDACIÓN CON EL CLIENTE
 */
export const CLIENT_VALIDATION_CHECKLIST = [
  {
    id: 'certificacion-sena',
    label: 'Técnicos certificados por el SENA',
    description: 'Confirmado por el cliente: los técnicos son certificados por el SENA.',
    status: 'Confirmado',
  },
  {
    id: 'registro-sic',
    label: 'Código SIC de registro: 900934610',
    description:
      'Alcance residencial/comercial. Este registro no constituye una certificación de conformidad, garantía del servicio ni acreditación.',
    status: 'Confirmado',
  },
  {
    id: 'enfoque-sin-vehiculos',
    label: 'Enfoque exclusivo sin gas vehicular',
    description:
      'Confirmado: Trabaja con redes fijas de gas natural para viviendas, comercios e industrias. No ofrece gas para vehículos.',
    status: 'Confirmado',
  },
  {
    id: 'servicios-principales',
    label: 'Servicios ofrecidos',
    description:
      'Instalaciones internas residenciales, comerciales e industriales, punto adicional, revisión de cinco años, mantenimiento de calentadores, reparaciones, mantenimiento de redes y trámites.',
    status: 'Confirmado',
  },
  {
    id: 'telefono-whatsapp',
    label: 'WhatsApp y teléfono de contacto',
    description: 'Confirmado: atención por llamada y WhatsApp en /contacto.',
    status: 'Confirmado',
  },
  {
    id: 'direccion-contacto',
    label: 'Dirección de contacto y sede',
    description: 'Confirmado: Calle 75 #105C-15, Bogotá, Colombia.',
    status: 'Confirmado',
  },
];
