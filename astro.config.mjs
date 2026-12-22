import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import plantuml from 'astro-plantuml';

import node from '@astrojs/node';

export default defineConfig({
  // output: 'server',
  integrations: [
    mermaid({
      autoTheme: true,
      }),

    plantuml(),
    starlight({
      // prerende: false,
      title: 'IngPlace Docs',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/marciojalber/docs.ingplace.com' }],
      sidebar: [
        {
          label: 'Início',
          items: [
            // Each item here is one entry in the navigation menu.
            { label: 'Introdução', slug: 'inicio/introducao' },
            { label: 'Roadmap', slug: 'inicio/roadmap' },
          ],
        },
        {
          label: 'Especificações',
          items: [{ autogenerate: { directory: 'especificacoes' } }],
        },
        {
          label: 'Anexos',
          items: [{ autogenerate: { directory: 'anexos' } }],
        },
      ],
    }),
	],

  adapter: node({
    mode: 'standalone',
  }),
});
