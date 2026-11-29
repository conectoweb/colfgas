import { COMPANY_INFO, SERVICES_CATALOG } from './constants';

export const CANONICAL_BASE_URL = 'https://colfgas.com';
export const BUSINESS_ID = `${CANONICAL_BASE_URL}/#business`;
export const WEBSITE_ID = `${CANONICAL_BASE_URL}/#website`;
export const LOGO_URL = `${CANONICAL_BASE_URL}/logos/logo-colfgas.png`;

export interface BreadcrumbInputItem {
  name: string;
  path: string;
}

export interface FaqSchemaInput {
  question: string;
  answer: string;
}

export interface ServiceSchemaInput {
  path: string;
  pageTitle: string;
  pageDescription: string;
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  areaServed: string;
  aboutName: string;
  mentions: string[];
  breadcrumbName: string;
}

export type JsonLdNode = Record<string, unknown>;

export function toAbsoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') {
    return `${CANONICAL_BASE_URL}/`;
  }
  return normalized.endsWith('/')
    ? `${CANONICAL_BASE_URL}${normalized}`
    : `${CANONICAL_BASE_URL}${normalized}/`;
}

export function createBreadcrumbListNode(
  id: string,
  items: BreadcrumbInputItem[]
): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function createGlobalBusinessNode(): JsonLdNode {
  return {
    '@type': 'ProfessionalService',
    '@id': BUSINESS_ID,
    name: 'Colfgas',
    url: `${CANONICAL_BASE_URL}/`,
    logo: LOGO_URL,
    telephone: '+57 320 827 1724',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle 90 Sur # 4F-33 Este',
      addressLocality: 'Bogotá',
      addressCountry: 'CO',
    },
    areaServed: 'Bogotá, Colombia',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+57 320 827 1724',
      contactType: 'customer service',
    },
  };
}

export function createWebSiteNode(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Colfgas',
    url: `${CANONICAL_BASE_URL}/`,
    publisher: {
      '@id': BUSINESS_ID,
    },
    inLanguage: 'es-CO',
  };
}

export function getHomeSchema(): JsonLdNode {
  const pageUrl = toAbsoluteUrl('/');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      createGlobalBusinessNode(),
      createWebSiteNode(),
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Instalaciones de Gas Natural | COLFGAS',
        description:
          'Instalaciones, puntos adicionales, reparaciones, mantenimientos y trámites para redes fijas de gas natural. Técnicos certificados por el SENA.',
        inLanguage: 'es-CO',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        mainEntity: {
          '@id': BUSINESS_ID,
        },
        about: [
          {
            '@type': 'Service',
            name: 'Servicios de gas residencial',
            serviceType: 'Instalación y redes de gas residencial',
            url: toAbsoluteUrl('/servicios/gas-residencial'),
          },
          {
            '@type': 'Service',
            name: 'Servicios de gas industrial',
            serviceType: 'Instalación y redes de gas industrial',
            url: toAbsoluteUrl('/servicios/gas-industrial'),
          },
          {
            '@type': 'Service',
            name: 'Mantenimiento de instalaciones de gas',
            serviceType: 'Mantenimiento y pruebas de hermeticidad de redes de gas',
            url: toAbsoluteUrl('/servicios/mantenimiento'),
          },
        ],
      },
    ],
  };
}

export function getServicesCollectionSchema(): JsonLdNode {
  const pageUrl = toAbsoluteUrl('/servicios');
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const itemListId = `${pageUrl}#services-list`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Servicios de Redes de Gas Natural',
        description:
          'Instalaciones, puntos adicionales, reparaciones, mantenimientos y trámites para redes fijas de gas natural. Técnicos certificados por el SENA.',
        inLanguage: 'es-CO',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        breadcrumb: {
          '@id': breadcrumbId,
        },
        mainEntity: {
          '@id': itemListId,
        },
      },
      {
        '@type': 'ItemList',
        '@id': itemListId,
        name: 'Portafolio de servicios de redes fijas de gas natural',
        itemListElement: SERVICES_CATALOG.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Service',
            name: service.title,
            serviceType: service.shortTitle,
            description: service.description,
            areaServed: 'Bogotá, Colombia',
            provider: {
              '@id': BUSINESS_ID,
            },
          },
        })),
      },
      createBreadcrumbListNode(breadcrumbId, [
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
      ]),
    ],
  };
}

export function getServicePageSchema(input: ServiceSchemaInput): JsonLdNode {
  const pageUrl = toAbsoluteUrl(input.path);
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const serviceId = `${pageUrl}#service`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: input.pageTitle,
        description: input.pageDescription,
        inLanguage: 'es-CO',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        breadcrumb: {
          '@id': breadcrumbId,
        },
        mainEntity: {
          '@id': serviceId,
        },
      },
      {
        '@type': 'Service',
        '@id': serviceId,
        name: input.serviceName,
        serviceType: input.serviceType,
        description: input.serviceDescription,
        areaServed: input.areaServed,
        url: pageUrl,
        provider: {
          '@id': BUSINESS_ID,
        },
        about: {
          '@type': 'Thing',
          name: input.aboutName,
        },
        mentions: input.mentions.map((entityName) => ({
          '@type': 'Thing',
          name: entityName,
        })),
      },
      createBreadcrumbListNode(breadcrumbId, [
        { name: 'Inicio', path: '/' },
        { name: 'Servicios', path: '/servicios' },
        { name: input.breadcrumbName, path: input.path },
      ]),
    ],
  };
}

export function getProjectsCollectionSchema(): JsonLdNode {
  const pageUrl = toAbsoluteUrl('/proyectos');
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Proyectos y Fichas Técnicas de Obra | COLFGAS CONSTRUCCIONES S.A.S.',
        description:
          'Registro fotográfico y tipología de servicios de redes fijas de gas para los sectores residencial, comercial e industrial de COLFGAS CONSTRUCCIONES S.A.S.',
        inLanguage: 'es-CO',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        breadcrumb: {
          '@id': breadcrumbId,
        },
        about: [
          {
            '@type': 'Thing',
            name: 'Proyectos de redes de gas residencial',
          },
          {
            '@type': 'Thing',
            name: 'Proyectos de redes de gas industrial',
          },
        ],
      },
      createBreadcrumbListNode(breadcrumbId, [
        { name: 'Inicio', path: '/' },
        { name: 'Proyectos', path: '/proyectos' },
      ]),
    ],
  };
}

export function getContactPageSchema(): JsonLdNode {
  const pageUrl = toAbsoluteUrl('/contacto');
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Contáctanos | Redes de Gas en Bogotá',
        description:
          'Comunícate con COLFGAS al 320 827 1724 o por WhatsApp para asesoría en redes fijas de gas residencial e industrial.',
        inLanguage: 'es-CO',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        breadcrumb: {
          '@id': breadcrumbId,
        },
        mainEntity: {
          '@id': BUSINESS_ID,
        },
        about: [
          {
            '@type': 'ContactPoint',
            name: 'Teléfono y WhatsApp de atención',
            telephone: '+57 320 827 1724',
            contactType: 'customer service',
            url: COMPANY_INFO.whatsapp.url,
          },
          {
            '@type': 'PostalAddress',
            streetAddress: COMPANY_INFO.address,
            addressLocality: 'Bogotá',
            addressCountry: 'CO',
          },
        ],
      },
      createBreadcrumbListNode(breadcrumbId, [
        { name: 'Inicio', path: '/' },
        { name: 'Contáctanos', path: '/contacto' },
      ]),
    ],
  };
}

export function getFaqPageSchema(faqs: FaqSchemaInput[]): JsonLdNode {
  const pageUrl = toAbsoluteUrl('/preguntas-frecuentes');
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Preguntas Frecuentes | COLFGAS CONSTRUCCIONES S.A.S.',
        description:
          'Preguntas frecuentes sobre certificaciones, redes fijas de gas natural residencial e industrial, pruebas de hermeticidad y contacto con COLFGAS.',
        inLanguage: 'es-CO',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        breadcrumb: {
          '@id': breadcrumbId,
        },
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      createBreadcrumbListNode(breadcrumbId, [
        { name: 'Inicio', path: '/' },
        { name: 'Preguntas Frecuentes', path: '/preguntas-frecuentes' },
      ]),
    ],
  };
}

export function getWebPageWithBreadcrumbSchema(input: {
  path: string;
  name: string;
  description: string;
  breadcrumbs: BreadcrumbInputItem[];
}): JsonLdNode {
  const pageUrl = toAbsoluteUrl(input.path);
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: input.name,
        description: input.description,
        inLanguage: 'es-CO',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        breadcrumb: {
          '@id': breadcrumbId,
        },
      },
      createBreadcrumbListNode(breadcrumbId, input.breadcrumbs),
    ],
  };
}
