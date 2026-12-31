import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import githubAlerts from 'starlight-github-alerts';
import linksValidator from 'starlight-links-validator';
import redirects from './redirects.json' with { type: 'json' };

// Pages show up in the sidebar by themselves: add a file to the group's folder.
const group = (label, directory, collapsed = false) => ({
  label,
  collapsed,
  items: [{ autogenerate: { directory } }],
});

export default defineConfig({
  site: 'https://modding.kittenspaceagency.wiki',
  // Old Wiki.js addresses, so existing links keep working.
  redirects,
  integrations: [
    starlight({
      title: 'KSA Modding Wiki',
      description: 'Community documentation for modding Kitten Space Agency.',
      logo: { src: './src/assets/logo.png', alt: '' },
      favicon: '/favicon.png',
      customCss: [
        '@fontsource-variable/jetbrains-mono/wght.css', // titles, menus, headings, code
        '@fontsource-variable/atkinson-hyperlegible-next/wght.css', // running text
        './src/styles/custom.css',
      ],
      // The wiki is dark only, so code blocks need just the dark colours.
      expressiveCode: { themes: ['starlight-dark'] },
      lastUpdated: true,
      editLink: { baseUrl: 'https://github.com/KSAModding/KSAModding/edit/main/' },
      social: [
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/nt4fK4QuTz' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/KSAModding/KSAModding' },
      ],
      components: {
        LastUpdated: './src/components/LastUpdated.astro',
        PageTitle: './src/components/PageTitle.astro',
        // Both empty: they pick and switch between light and dark.
        ThemeProvider: './src/components/DarkOnly.astro',
        ThemeSelect: './src/components/DarkOnly.astro',
      },
      plugins: [githubAlerts(), linksValidator()],
      sidebar: [
        { label: 'Home', link: '/' },
        { label: 'Game Wiki', link: 'https://kittenspaceagency.wiki.gg/' },
        group('Getting Started', 'getting-started'),
        group('Fundamentals', 'fundamentals'),
        group('Modding Guides', 'guides'),
        group('Pipelines & Tools', 'pipelines'),
        group('Modding Guides - Code', 'code'),
        group('Modding Guides - GUI', 'gui'),
        group('XML', 'xml'),
        group('Advanced & Internals', 'internals', true),
        group('Troubleshooting', 'troubleshooting'),
        group('Meta', 'meta', true),
        group('Contributing', 'contributing'),
      ],
    }),
  ],
});
