import type { LayoutId, ThemeId } from './themes/registry';

export const siteConfig = {
  title: '晚风手记',
  shortTitle: 'FFNight',
  tagline: '把日常写成会发光的小事',
  description: '一个关于算法、工程与生活的个人博客。写点代码，也写点阳光。',
  lang: 'zh-CN',
  author: {
    name: 'frostfishc',
    role: '算法工程师 / 大模型应用实践者',
    bio: '关注算法落地与工程效率，喜欢把复杂问题拆成可验证的小步骤，也记录过程中的思考。',
    avatar: '🌤️',
    location: '远程友好',
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '文章', href: '/blog/' },
    { label: '关于', href: '/about/' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/frostfishc' },
    { label: 'Email', href: 'mailto:frostfishc@163.com' },
  ],
  theme: {
    defaultTheme: 'sunrise' as ThemeId,
    defaultLayout: 'magazine' as LayoutId,
  },
} as const;
