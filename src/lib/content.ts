import type { MarkdownInstance, MarkdownHeading } from 'astro';

export type Section = 'errors' | 'config' | 'guides' | 'clients';

export interface Frontmatter {
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  updated: string;
  keywords: string[];
  summary: string;
  faq?: { q: string; a: string }[];
  related?: string[];
  // errors
  signatures?: string[];
  category?: string;
  // config
  order?: number;
  keys?: string[];
  // clients
  repo?: string;
  kind?: string;
  platforms?: string[];
  status?: 'active' | 'archived' | 'removed';
}

export interface Entry {
  section: Section;
  slug: string;
  url: string;
  fm: Frontmatter;
  Content: MarkdownInstance<Frontmatter>['Content'];
  headings: MarkdownHeading[];
  chars: number;
}

const mods = import.meta.glob<MarkdownInstance<Frontmatter>>('../content/*/*.md', { eager: true });

const hanCount = (s: string) => (s.match(/[一-鿿]/g) || []).length;

export const ENTRIES: Entry[] = Object.entries(mods)
  .map(([file, m]) => {
    const [, section, slug] = file.match(/content\/([^/]+)\/([^/]+)\.md$/)!;
    return {
      section: section as Section,
      slug,
      url: `/${section}/${slug}/`,
      fm: m.frontmatter,
      Content: m.Content,
      headings: m.getHeadings(),
      chars: hanCount(m.rawContent()),
    };
  })
  .sort((a, b) => a.slug.localeCompare(b.slug));

export const bySection = (s: Section) => ENTRIES.filter((e) => e.section === s);
export const byUrl = (url: string) => ENTRIES.find((e) => e.url === url);

export const SECTION_META: Record<Section, { label: string; href: string; schema: string }> = {
  errors: { label: '排错库', href: '/errors/', schema: 'TechArticle' },
  config: { label: '配置手册', href: '/config/', schema: 'TechArticle' },
  guides: { label: '指南', href: '/guides/', schema: 'Article' },
  clients: { label: '客户端', href: '/clients/', schema: 'TechArticle' },
};

// 客户端在表格里显示的短名称（文章标题较长，不适合放进表格）
export const CLIENT_NAMES: Record<string, string> = {
  'clash-verge-rev': 'Clash Verge Rev',
  'clash-party': 'Clash Party',
  flclash: 'FlClash',
  'clash-nyanpasu': 'Clash Nyanpasu',
  'clashx-meta': 'ClashX Meta',
  'clash-meta-for-android': 'Clash Meta for Android',
  'clash-mi': 'Clash Mi',
  openclash: 'OpenClash',
  mihomo: 'mihomo（内核）',
  'clash-for-windows': 'Clash for Windows',
};
export const clientName = (e: Entry) => CLIENT_NAMES[e.slug] ?? e.fm.title;

export const ERROR_CATEGORIES = ['订阅', '配置文件', '节点与连接', '系统代理与 TUN', 'DNS', '启动与端口'];

// 站内其他固定页面的标题，供“相关阅读”显示
export const STATIC_TITLES: Record<string, string> = {
  '/': 'Clash之家首页',
  '/errors/': 'Clash 排错库',
  '/config/': 'Clash 配置手册',
  '/guides/': 'Clash 指南',
  '/clients/': 'Clash 客户端现状与官方地址',
  '/airports/': '34 家机场的 Clash 订阅方式对照',
  '/tools/': 'Clash 小工具',
  '/tools/rule-match/': '规则命中模拟器',
  '/tools/config-builder/': '配置片段生成器',
  '/glossary/': 'Clash 术语表',
  '/faq/': 'Clash 常见问题',
  '/about/': '关于本站与作者',
  '/methodology/': '资料来源与方法',
  '/disclosure/': '推广关系披露',
};

export const titleOf = (url: string) => byUrl(url)?.fm.title ?? STATIC_TITLES[url] ?? url;
