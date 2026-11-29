'use client';

import { useWebMCP } from 'use-webmcp-tool';

export function WebMCPTools() {
  useWebMCP({
    name: 'get_colfgas_contact_info',
    description:
      'Returns Colfgas public contact details, address, phone number and the contact page URL. Use when a visitor asks how to contact Colfgas.',
    inputSchema: {},
    annotations: { readOnlyHint: true },
    execute: () => ({
      company: 'Colfgas',
      address: 'Calle 90 Sur # 4F-33 Este, Bogotá, Colombia',
      phone: '+57 320 827 1724',
      whatsapp: '+57 320 827 1724',
      contactPage: 'https://colfgas.com/contacto/',
    }),
  });

  useWebMCP({
    name: 'go_to_contact_page',
    description:
      'Navigates the visitor to the Colfgas contact page to request information or a technical visit.',
    inputSchema: {},
    execute: () => {
      window.location.assign('/contacto/');
      return 'Se abrió la página de contacto de Colfgas (/contacto/).';
    },
  });

  return null;
}
