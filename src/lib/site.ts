import brandsData from '../data/brands.json';
import snapshot from '../data/clients.snapshot.json';

export const SITE = {
  name: 'Clash之家',
  domain: 'clashhome.blog',
  url: 'https://clashhome.blog',
  title: 'Clash之家 - Clash 配置手册、报错速查与客户端教程',
  description:
    'Clash之家是独立的 Clash 中文资料站：按报错原文查原因的排错库、逐字段讲解的 Clash 配置手册、规则命中模拟器，以及各客户端官方地址与维护现状、34 家机场的 Clash 订阅方式对照。',
  tagline: 'Clash 配置与排错资料站',
  author: {
    name: '孟子南',
    role: '网络连接技术研究爱好者',
    bio: '长期观察机场与 VPN 行业变化，关注服务稳定性与真实体验，分享个人使用经验，帮助读者找到适合自己的网络服务。',
    url: '/about/',
  },
  launched: '2026-12-16',
  locale: 'zh-CN',
  indexNowKey: 'b7e41c9a05d84f3e9a6c2d18f07b53ae',
  // Bing Webmaster Tools 验证码：站长拿到后填在这里，留空则不输出 meta 标签
  bingVerification: '',
};

export const NAV = [
  { href: '/errors/', label: '排错库', desc: '按报错原文查原因' },
  { href: '/config/', label: '配置手册', desc: '逐字段讲解 config.yaml' },
  { href: '/guides/', label: '指南', desc: '概念与上手' },
  { href: '/clients/', label: '客户端', desc: '官方地址与维护现状' },
  { href: '/airports/', label: '机场订阅', desc: '34 家 Clash 订阅方式' },
  { href: '/tools/', label: '工具', desc: '规则命中、配置生成' },
];

export const abs = (p: string) => new URL(p, SITE.url).href;

// ---------- 品牌资料 ----------
export type Brand = (typeof brandsData.brands)[number];
export const BRANDS = brandsData.brands as Brand[];
export const BRAND_META = {
  sourceDate: brandsData.sourceDate,
  auditDate: brandsData.auditDate,
  importedAt: brandsData.importedAt,
  count: brandsData.count,
};
export const DETAIL_BRANDS = BRANDS.filter((b) => b.hasDetail);

// 与本站运营方存在关联的品牌（除推广佣金之外的关系）。依据站长在其另一站点已公开的披露；
// 如关系有变化或还有其他品牌，改这里即可，披露页、对照表与品牌页会同步更新。
export const AFFILIATED_SLUGS = ['lingdongyun'];
export const isAffiliated = (slug: string) => AFFILIATED_SLUGS.includes(slug);

export const SUB_ACCESS_LABEL: Record<string, string> = {
  'after-purchase': '购买后联系客服开通',
  hidden: '用户中心不显示，需向客服索取',
  pending: '政策有变更，待官方确认',
  unknown: '未收录',
};

// ---------- 客户端 GitHub 快照 ----------
type RepoInfo = {
  exists: boolean;
  fullName?: string;
  renamed?: boolean;
  archived?: boolean;
  pushedAt?: string;
  license?: string | null;
  latest?: { tag: string; publishedAt: string } | null;
};
export const SNAPSHOT = snapshot as { fetchedAt: string; repos: Record<string, RepoInfo> };
export const SNAPSHOT_DATE = SNAPSHOT.fetchedAt.slice(0, 10);
export const repoInfo = (slug: string): RepoInfo | null => SNAPSHOT.repos[slug] ?? null;

export function repoStatus(slug: string): { label: string; tone: 'ok' | 'warn' | 'bad' } {
  const r = repoInfo(slug);
  if (!r) return { label: '不在快照范围', tone: 'warn' };
  if (!r.exists) return { label: '仓库地址已不存在', tone: 'bad' };
  if (r.archived) return { label: '已归档（只读）', tone: 'warn' };
  return { label: '维护中', tone: 'ok' };
}

// 快照里需要人工更正或补充说明的条目（均已通过 GitHub API 逐项核对，见 docs/CONTENT_AUDIT.md）
export const REPO_NOTES: Record<string, { license?: string; path?: string; note: string }> = {
  'MetaCubeX/mihomo': {
    license: 'GPL-3.0',
    path: '/tree/Meta',
    note: '该仓库的默认分支（main）显示的是一个与代理无关的 Python 项目说明，这不是地址错误。内核源码在 Meta（稳定）与 Alpha（开发）分支，发布页（Releases）里的文件才是内核本体。',
  },
};
export const repoLink = (slug: string) => {
  const r = repoInfo(slug);
  return r?.exists ? `https://github.com/${r.fullName}${REPO_NOTES[slug]?.path ?? ''}` : null;
};
export const repoLicense = (slug: string) => REPO_NOTES[slug]?.license ?? repoInfo(slug)?.license ?? null;

export const fmtDate =(iso?: string | null) => (iso ? iso.slice(0, 10) : '—');
