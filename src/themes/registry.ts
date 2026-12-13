/**
 * 主题注册表：新增配色或排版时，只需要在这里追加一项。
 * 页面内容不感知具体主题，只通过 data-theme / data-layout 渲染。
 */
export const themes = [
  {
    id: 'sunrise',
    name: '晨曦橙',
    icon: '☀️',
    description: '温暖、阳光，默认推荐',
    swatch: 'oklch(68% 0.19 52)',
  },
  {
    id: 'matcha',
    name: '抹茶青',
    icon: '🍵',
    description: '清爽安静的绿色调',
    swatch: 'oklch(66% 0.14 145)',
  },
  {
    id: 'midnight',
    name: '夜航蓝',
    icon: '🌙',
    description: '深色沉浸阅读',
    swatch: 'oklch(72% 0.15 255)',
  },
  {
    id: 'sakura',
    name: '樱花粉',
    icon: '🌸',
    description: '轻盈柔软的日常',
    swatch: 'oklch(74% 0.13 350)',
  },
] as const;

export const layouts = [
  {
    id: 'magazine',
    name: '杂志流',
    icon: '▦',
    description: '大图与卡片，信息丰富',
  },
  {
    id: 'classic',
    name: '经典栏',
    icon: '▤',
    description: '窄栏居中，安静阅读',
  },
  {
    id: 'focus',
    name: '极简列表',
    icon: '☰',
    description: '去掉装饰，只留下文字',
  },
] as const;

export type ThemeId = (typeof themes)[number]['id'];
export type LayoutId = (typeof layouts)[number]['id'];

export const THEME_STORAGE_KEY = 'ffnight-theme';
export const LAYOUT_STORAGE_KEY = 'ffnight-layout';

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return themes.some((theme) => theme.id === value);
}

export function isLayoutId(value: string | null | undefined): value is LayoutId {
  return layouts.some((layout) => layout.id === value);
}
