import { defineConfig } from 'vitepress';

export default defineConfig({
  base: '/soul-plus-next/',
  cleanUrls: true,
  ignoreDeadLinks: true,
  rewrites: {
    'index.en.md': 'en/index.md',
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'SoulPlus-Next',
      description: '魂+ Next 南加北加论坛体验增强油猴套件',
      themeConfig: {
        nav: [{ text: '首页', link: '/' }, { text: 'GitHub', link: 'https://github.com/jiozhaoyue/soul-plus-next' }],
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      title: 'SoulPlus-Next',
      description: 'South Plus forum experience enhancement userscript suite',
      themeConfig: {
        nav: [{ text: 'Home', link: '/en/' }, { text: 'GitHub', link: 'https://github.com/jiozhaoyue/soul-plus-next' }],
      },
    },
  },
  themeConfig: {
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/jiozhaoyue/soul-plus-next' }],
  },
});
