import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

export interface PostCover {
  from: string;
  to: string;
  glyph: string;
  image?: string;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  category: string;
  tags: string[];
  featured: boolean;
  cover: PostCover;
}

const coverPalettes = [
  { from: '#ffcf66', to: '#ff7a45', glyph: '✦' },
  { from: '#ffb76b', to: '#ff6b6b', glyph: '◆' },
  { from: '#ffd36e', to: '#ff8a4c', glyph: '◌' },
  { from: '#ffc978', to: '#ffa07a', glyph: '▦' },
  { from: '#ffbe6f', to: '#ff7e79', glyph: '◎' },
];

const categoryGlyphs: Record<string, string> = {
  技术: '⌘',
  前端: '⌘',
  算法: '◎',
  设计: '✦',
  运维: '◇',
  后端: '◆',
  数据: '▦',
  语言: '{}',
  游戏: '✧',
  生活: '☀',
  阅读: '▤',
};

function hashString(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
}

function createFallbackCover(slug: string, category: string): PostCover {
  const palette = coverPalettes[hashString(slug) % coverPalettes.length];

  return {
    from: palette.from,
    to: palette.to,
    glyph: categoryGlyphs[category] ?? palette.glyph,
  };
}

export function getEntrySlug(entry: BlogEntry): string {
  return entry.data.slug ?? entry.id;
}

export function toPost(entry: BlogEntry): Post {
  const { data } = entry;
  const slug = getEntrySlug(entry);
  const fallbackCover = createFallbackCover(slug, data.category);

  return {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    date: data.date.toISOString().slice(0, 10),
    readMinutes: data.readMinutes,
    category: data.category,
    tags: data.tags,
    featured: data.featured ?? false,
    cover: {
      from: data.cover?.from ?? fallbackCover.from,
      to: data.cover?.to ?? fallbackCover.to,
      glyph: data.cover?.glyph ?? fallbackCover.glyph,
      image: data.cover?.image,
    },
  };
}

export async function getPostEntries(): Promise<BlogEntry[]> {
  const entries = await getCollection('blog');

  return entries.sort(
    (a, b) =>
      b.data.date.valueOf() - a.data.date.valueOf() ||
      getEntrySlug(a).localeCompare(getEntrySlug(b)),
  );
}

export async function getAllPosts(): Promise<Post[]> {
  return (await getPostEntries()).map(toPost);
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const entry = (await getPostEntries()).find((item) => getEntrySlug(item) === slug);
  return entry ? toPost(entry) : undefined;
}

export function formatDate(date: string | Date): string {
  const value = typeof date === 'string' ? new Date(`${date}T00:00:00`) : date;

  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(value);
}
