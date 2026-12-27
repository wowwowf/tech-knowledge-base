import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://wowwowf.github.io',
  base: '/tech-knowledge-base',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'wowwowf 的知识库',
      locales: { root: { label: '简体中文', lang: 'zh-CN' } },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub 仓库', href: 'https://github.com/wowwowf/tech-knowledge-base' },
      ],
      pagefind: true,
      pagination: false,
      credits: false,
      customCss: ['./src/styles/site.css'],
      components: {
        ThemeProvider: './src/components/ThemeProvider.astro',
        SiteTitle: './src/components/SiteTitle.astro',
        Hero: './src/components/Home.astro',
        Sidebar: './src/components/Sidebar.astro',
        Footer: './src/components/Directory.astro',
      },
    }),
  ],
});
