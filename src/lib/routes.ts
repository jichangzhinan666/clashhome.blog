// 全站可索引 URL 的唯一清单：sitemap、RSS 与审计脚本都以它为准。
import { ENTRIES } from './content';
import { DETAIL_BRANDS, BRAND_META, SITE, SNAPSHOT_DATE } from './site';

export interface Route { path: string; lastmod: string; priority: number; changefreq: string }

const maxDate = (ds: string[]) => ds.sort().pop() ?? SITE.launched;
const sectionMod = (s: string) => maxDate(ENTRIES.filter((e) => e.section === s).map((e) => e.fm.updated));
const today = SITE.launched;

export const ROUTES: Route[] = [
  { path: '/', lastmod: maxDate([...ENTRIES.map((e) => e.fm.updated), SNAPSHOT_DATE]), priority: 1.0, changefreq: 'weekly' },
  { path: '/errors/', lastmod: sectionMod('errors'), priority: 0.9, changefreq: 'weekly' },
  { path: '/config/', lastmod: sectionMod('config'), priority: 0.9, changefreq: 'monthly' },
  { path: '/guides/', lastmod: sectionMod('guides'), priority: 0.8, changefreq: 'weekly' },
  { path: '/clients/', lastmod: SNAPSHOT_DATE, priority: 0.9, changefreq: 'weekly' },
  { path: '/airports/', lastmod: BRAND_META.importedAt, priority: 0.9, changefreq: 'weekly' },
  { path: '/tools/', lastmod: today, priority: 0.7, changefreq: 'monthly' },
  { path: '/tools/rule-match/', lastmod: today, priority: 0.8, changefreq: 'monthly' },
  { path: '/tools/config-builder/', lastmod: today, priority: 0.8, changefreq: 'monthly' },
  { path: '/glossary/', lastmod: today, priority: 0.7, changefreq: 'monthly' },
  { path: '/faq/', lastmod: today, priority: 0.7, changefreq: 'monthly' },
  { path: '/about/', lastmod: today, priority: 0.4, changefreq: 'yearly' },
  { path: '/methodology/', lastmod: SNAPSHOT_DATE, priority: 0.4, changefreq: 'monthly' },
  { path: '/disclosure/', lastmod: today, priority: 0.3, changefreq: 'yearly' },
  { path: '/privacy/', lastmod: today, priority: 0.2, changefreq: 'yearly' },
  ...ENTRIES.map((e) => ({
    path: e.url,
    lastmod: e.section === 'clients' ? maxDate([e.fm.updated, SNAPSHOT_DATE]) : e.fm.updated,
    priority: e.section === 'errors' || e.section === 'config' ? 0.8 : 0.7,
    changefreq: 'monthly',
  })),
  ...DETAIL_BRANDS.map((b) => ({ path: `/airports/${b.slug}/`, lastmod: BRAND_META.importedAt, priority: 0.6, changefreq: 'monthly' })),
];
