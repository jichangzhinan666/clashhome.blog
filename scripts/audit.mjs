// 全站审计：对 dist/ 的构建产物和 src/content/ 的源文件逐项检查。
// 状态只有 PASS / FAIL / WARNING / PENDING / N/A；没有执行的检查不会写成 PASS。
// 输出 reports/audit.json，有 FAIL 时退出码为 1。
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import YAML from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ORIGIN = 'https://clashhome.blog';
if (!existsSync(dist)) { console.error('dist/ 不存在，请先 npm run build'); process.exit(1); }

const results = [];
const add = (id, name, status, detail, evidence = []) => results.push({ id, name, status, detail, evidence: evidence.slice(0, 12) });
const judge = (id, name, bad, okDetail, level = 'FAIL') => add(id, name, bad.length ? level : 'PASS', bad.length ? `${bad.length} 处问题` : okDetail, bad);

// ---------- 读取页面 ----------
const walk = (dir) => readdirSync(dir).flatMap((f) => { const p = path.join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(dist);
const pages = files.filter((f) => f.endsWith('.html')).map((f) => {
  const html = readFileSync(f, 'utf8');
  let url = '/' + path.relative(dist, f).replace(/\\/g, '/').replace(/index\.html$/, '');
  if (url === '/404.html') url = '/404/';
  const pick = (re) => (html.match(re) || [])[1] ?? null;
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] ?? '';
  const text = main.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
  return {
    file: f, url, html, main, text,
    title: pick(/<title>([^<]*)<\/title>/),
    desc: pick(/<meta name="description" content="([^"]*)"/),
    canonical: pick(/<link rel="canonical" href="([^"]*)"/),
    robots: pick(/<meta name="robots" content="([^"]*)"/),
    lang: pick(/<html lang="([^"]*)"/),
    h1: [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim()),
    ld: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    links: [...html.matchAll(/<a\s[^>]*href="([^"]*)"[^>]*>/g)].map((m) => ({ href: m[1], tag: m[0] })),
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    han: (text.match(/[一-鿿]/g) || []).length,
  };
});
const byUrl = new Map(pages.map((p) => [p.url, p]));
const indexable = pages.filter((p) => !/noindex/.test(p.robots ?? ''));
const width = (s) => [...s].reduce((n, c) => n + (c.charCodeAt(0) > 0x2e7f ? 1 : 0.5), 0); // 汉字计 1，英文数字计 0.5

// ---------- A. 页面基础 SEO ----------
judge('A01', '每页有且只有一个 <title>', pages.filter((p) => !p.title).map((p) => p.url), `${pages.length} 页均有 title`);
{
  const seen = new Map();
  for (const p of indexable) seen.set(p.title, [...(seen.get(p.title) || []), p.url]);
  judge('A02', '可索引页面 title 互不重复', [...seen].filter(([, u]) => u.length > 1).map(([t, u]) => `${t} ← ${u.join(', ')}`), `${indexable.length} 个 title 全部唯一`);
}
judge('A03', 'title 长度（≤ 36 个汉字宽度）', indexable.filter((p) => width(p.title) > 36).map((p) => `${p.url} (${width(p.title)}) ${p.title}`), '全部在范围内', 'WARNING');
judge('A04', '每页有 meta description', pages.filter((p) => !p.desc).map((p) => p.url), `${pages.length} 页均有 description`);
{
  const seen = new Map();
  for (const p of indexable) seen.set(p.desc, [...(seen.get(p.desc) || []), p.url]);
  judge('A05', '可索引页面 description 互不重复', [...seen].filter(([, u]) => u.length > 1).map(([, u]) => u.join(', ')), '全部唯一');
}
judge('A06', 'description 长度（55–125 个汉字宽度）', indexable.filter((p) => width(p.desc) < 55 || width(p.desc) > 125).map((p) => `${p.url} (${width(p.desc)})`), '全部在范围内', 'WARNING');
judge('A07', 'canonical 存在且等于自身绝对地址', pages.filter((p) => p.canonical !== ORIGIN + p.url).map((p) => `${p.url} → ${p.canonical}`), '全部正确');
judge('A08', '每页恰好一个 H1', pages.filter((p) => p.h1.length !== 1).map((p) => `${p.url}: ${p.h1.length} 个`), '全部恰好一个');
{
  const seen = new Map();
  for (const p of indexable) seen.set(p.h1[0], [...(seen.get(p.h1[0]) || []), p.url]);
  judge('A09', '可索引页面 H1 互不重复', [...seen].filter(([, u]) => u.length > 1).map(([t, u]) => `${t} ← ${u.join(', ')}`), '全部唯一');
}
judge('A10', 'html lang="zh-CN"', pages.filter((p) => p.lang !== 'zh-CN').map((p) => p.url), '全部正确');
judge('A11', '标题层级不跳级（H1 后不直接出现 H3 以下）', pages.filter((p) => { const hs = [...p.main.matchAll(/<h([1-6])/g)].map((m) => +m[1]); return hs.some((h, i) => i > 0 && h - hs[i - 1] > 1); }).map((p) => p.url), '无跳级', 'WARNING');
judge('A12', 'viewport 与 charset', pages.filter((p) => !/<meta charset="utf-8"/i.test(p.html) || !/name="viewport"/.test(p.html)).map((p) => p.url), '全部存在');
judge('A13', 'Open Graph 基本标签（title/description/url/image）', pages.filter((p) => !['og:title', 'og:description', 'og:url', 'og:image'].every((k) => p.html.includes(`property="${k}"`))).map((p) => p.url), '全部存在');

// ---------- B. 结构化数据 ----------
{
  const bad = [];
  const types = {};
  for (const p of pages) for (const raw of p.ld) {
    try {
      const j = JSON.parse(raw);
      for (const n of j['@graph'] ?? [j]) types[n['@type']] = (types[n['@type']] || 0) + 1;
      const s = JSON.stringify(j);
      if (/aggregateRating|"review"|ratingValue/i.test(s)) bad.push(`${p.url}: 含评分/评价类标记`);
    } catch (e) { bad.push(`${p.url}: JSON-LD 解析失败 ${e.message}`); }
  }
  judge('B01', 'JSON-LD 可解析且不含评分/评价标记', bad, `类型统计 ${JSON.stringify(types)}`);
  judge('B02', '非首页的可索引页面带 BreadcrumbList', indexable.filter((p) => p.url !== '/' && !p.ld.some((l) => l.includes('BreadcrumbList'))).map((p) => p.url), '全部带面包屑标记');
}

// ---------- C. 链接 ----------
{
  const broken = [], noSlash = [], badAnchor = [];
  const inbound = new Map(pages.map((p) => [p.url, new Set()]));
  for (const p of pages) for (const { href } of p.links) {
    if (!href.startsWith('/') || href.startsWith('//')) {
      if (href.startsWith('#') && href.length > 1 && !p.ids.has(decodeURIComponent(href.slice(1)))) badAnchor.push(`${p.url} → ${href}`);
      continue;
    }
    const [pathname, hash] = href.split('#');
    const isFile = /\.[a-z0-9]+$/i.test(pathname);
    if (isFile) { if (!existsSync(path.join(dist, pathname))) broken.push(`${p.url} → ${href}`); continue; }
    if (!pathname.endsWith('/')) { noSlash.push(`${p.url} → ${href}`); continue; }
    const target = byUrl.get(pathname);
    if (!target) { broken.push(`${p.url} → ${href}`); continue; }
    if (target.url !== p.url) inbound.get(target.url).add(p.url);
    if (hash && !target.ids.has(decodeURIComponent(hash))) badAnchor.push(`${p.url} → ${href}`);
  }
  judge('C01', '站内链接全部指向存在的页面', broken, `检查 ${pages.reduce((n, p) => n + p.links.filter((l) => l.href.startsWith('/')).length, 0)} 条站内链接`);
  judge('C02', '站内链接统一带结尾斜杠', noSlash, '全部带斜杠');
  judge('C03', '锚点（#id）在目标页面存在', badAnchor, '全部存在');
  judge('C04', '无孤立页面（每个可索引页面至少有 1 个来自其他页面的入链）', indexable.filter((p) => p.url !== '/' && inbound.get(p.url).size === 0).map((p) => p.url), '全部有入链');
  const few = indexable.filter((p) => p.url !== '/' && inbound.get(p.url).size > 0 && inbound.get(p.url).size < 3).map((p) => `${p.url} (${inbound.get(p.url).size})`);
  judge('C05', '每个可索引页面的入链 ≥ 3', few, '全部 ≥ 3', 'WARNING');
}
{
  const brands = JSON.parse(readFileSync(path.join(root, 'src/data/brands.json'), 'utf8')).brands;
  const affHosts = new Set(brands.map((b) => new URL(b.affUrl).host));
  const allowHosts = new Set(['github.com', 'wiki.metacubex.one', 'www.clashverge.dev']);
  const badRel = [], unknown = [], affOutside = [];
  let affCount = 0, extCount = 0;
  for (const p of pages) for (const { href, tag } of p.links) {
    if (!/^https?:\/\//.test(href)) continue;
    const host = new URL(href).host;
    if (host === 'clashhome.blog') continue;
    extCount++;
    if (affHosts.has(host)) {
      affCount++;
      if (!/rel="sponsored nofollow noopener"/.test(tag)) badRel.push(`${p.url} → ${href}`);
      if (p.url !== '/' && !p.url.startsWith('/airports/')) affOutside.push(`${p.url} → ${href}`);
    } else if (!allowHosts.has(host)) unknown.push(`${p.url} → ${href}`);
    else if (/target="_blank"/.test(tag) && !/noopener/.test(tag)) badRel.push(`${p.url} → ${href}（缺 noopener）`);
  }
  judge('C06', '推广链接全部带 rel="sponsored nofollow noopener"', badRel, `${affCount} 条推广链接全部合规`);
  judge('C07', '推广链接只出现在首页机场区块与 /airports/ 栏目', affOutside, '其他页面没有推广链接');
  judge('C08', '站外链接只指向白名单域名（GitHub、mihomo 文档、Clash Verge Rev 文档、品牌官网）', unknown, `共 ${extCount} 条站外链接`);
  const noLabel = [];
  for (const p of pages) for (const m of p.html.matchAll(/<a class="aff"[\s\S]*?<\/a>/g)) if (!m[0].includes('推广')) noLabel.push(p.url);
  judge('C09', '每个推广链接旁有“推广”字样', noLabel, '全部带标识');
  const needDisc = pages.filter((p) => p.html.includes('class="aff"') && !p.html.includes('href="/disclosure/"'));
  judge('C10', '含推广链接的页面都链接到披露页', needDisc.map((p) => p.url), '全部有披露入口');
}

// ---------- D. 抓取与索引 ----------
{
  const sm = existsSync(path.join(dist, 'sitemap.xml')) ? readFileSync(path.join(dist, 'sitemap.xml'), 'utf8') : '';
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, ''));
  judge('D01', 'sitemap.xml 中的 URL 全部对应已构建页面', locs.filter((u) => !byUrl.has(u)), `${locs.length} 个 URL`);
  judge('D02', '所有可索引页面都在 sitemap 中', indexable.filter((p) => !locs.includes(p.url)).map((p) => p.url), '无遗漏');
  judge('D03', 'noindex 页面不在 sitemap 中', pages.filter((p) => /noindex/.test(p.robots ?? '') && locs.includes(p.url)).map((p) => p.url), '无');
  judge('D04', 'sitemap 每条都有合法 lastmod', [...sm.matchAll(/<url>([\s\S]*?)<\/url>/g)].filter((m) => !/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(m[1])).map((m) => m[1].slice(0, 80)), '全部合法');
  const robots = existsSync(path.join(dist, 'robots.txt')) ? readFileSync(path.join(dist, 'robots.txt'), 'utf8') : '';
  judge('D05', 'robots.txt 存在、允许抓取并声明 sitemap', [!robots && '缺少 robots.txt', robots && !/Sitemap: https:\/\/clashhome\.blog\/sitemap\.xml/.test(robots) && '未声明 sitemap', /Disallow: \/\s*$/m.test(robots) && '存在全站 Disallow'].filter(Boolean), '正常');
  const key = (readFileSync(path.join(root, 'src/lib/site.ts'), 'utf8').match(/indexNowKey: '([a-f0-9]+)'/) || [])[1];
  const keyFile = path.join(dist, `${key}.txt`);
  judge('D06', 'IndexNow 密钥文件存在且内容与密钥一致', existsSync(keyFile) && readFileSync(keyFile, 'utf8').trim() === key ? [] : ['密钥文件缺失或不一致'], `/${key}.txt`);
  judge('D07', 'RSS 可用（rss.xml 存在且条目数 > 0）', existsSync(path.join(dist, 'rss.xml')) && /<item>/.test(readFileSync(path.join(dist, 'rss.xml'), 'utf8')) ? [] : ['rss.xml 缺失或为空'], 'rss.xml 正常');
  judge('D08', '核心正文在静态 HTML 中（每个可索引页面 <main> 内汉字 ≥ 300）', indexable.filter((p) => p.han < 300).map((p) => `${p.url} (${p.han})`), `最少 ${Math.min(...indexable.map((p) => p.han))} 字`);
  judge('D09', '主导航为标准 <a href> 链接', pages.filter((p) => !/<nav class="nav"[^>]*>\s*(<a href="\/[a-z]+\/"[^>]*>[^<]+<\/a>\s*){6}/.test(p.html)).map((p) => p.url), '全部为标准链接');
}

// ---------- E. 性能与资源 ----------
{
  const big = pages.filter((p) => statSync(p.file).size > 120 * 1024).map((p) => `${p.url} ${(statSync(p.file).size / 1024).toFixed(0)}KB`);
  judge('E01', '单页 HTML ≤ 120KB', big, `最大 ${(Math.max(...pages.map((p) => statSync(p.file).size)) / 1024).toFixed(0)}KB`, 'WARNING');
  const ext = pages.filter((p) => /<(script|link|img|iframe)[^>]+(src|href)="https?:\/\/(?!clashhome\.blog)/.test(p.html.replace(/<link rel="canonical"[^>]*>/g, ''))).map((p) => p.url);
  judge('E02', '不加载任何第三方脚本、样式、字体、图片、iframe', ext, '无第三方资源请求');
  const assets = files.filter((f) => /\.(js|css)$/.test(f));
  const total = assets.reduce((n, f) => n + statSync(f).size, 0);
  add('E03', 'JS/CSS 总体积', total > 300 * 1024 ? 'WARNING' : 'PASS', `${assets.length} 个文件，共 ${(total / 1024).toFixed(1)}KB`, assets.map((f) => `${path.relative(dist, f)} ${(statSync(f).size / 1024).toFixed(1)}KB`));
  const imgs = pages.flatMap((p) => [...p.html.matchAll(/<img\s[^>]*>/g)].filter((m) => !/alt="/.test(m[0])).map(() => p.url));
  judge('E04', '图片均有 alt（本站正文无位图，仅检查存在的 <img>）', imgs, '无缺失');
  judge('E05', 'og.png / favicon.svg / logo-512.png / apple-touch-icon.png 存在', ['og.png', 'favicon.svg', 'logo-512.png', 'apple-touch-icon.png'].filter((f) => !existsSync(path.join(dist, f))), '全部存在');
}

// ---------- F. 内容源文件 ----------
{
  const cdir = path.join(root, 'src/content');
  const mdFiles = walk(cdir).filter((f) => f.endsWith('.md'));
  const fmBad = [], verBad = [], phraseBad = [], yamlBad = [], h1Bad = [], lenBad = [], relBad = [], linkBad = [], seoBad = [], fpBad = [];
  const range = { errors: [900, 1700], config: [1300, 2500], guides: [1300, 2300], clients: [900, 1600] };
  const forbidden = /亲测|实测有效|本站实测|我测试了|我实测|最好的机场|排名第一|100%\s*(解决|有效|可用)|官方推荐|官方认证|永久有效|史上最全|终极/;
  const firstPerson = /我(用了|试了|测了|亲自|自己用)/;
  const urls = new Set(pages.map((p) => p.url));
  let yamlBlocks = 0;
  for (const f of mdFiles) {
    const rel = path.relative(cdir, f).replace(/\\/g, '/');
    const section = rel.split('/')[0];
    const raw = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
    const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) { fmBad.push(`${rel}: 没有 frontmatter`); continue; }
    let fm;
    try { fm = YAML.parse(m[1]); } catch (e) { fmBad.push(`${rel}: ${e.message.split('\n')[0]}`); continue; }
    const body = m[2];
    for (const k of ['title', 'seoTitle', 'description', 'date', 'updated', 'keywords', 'summary', 'faq', 'related']) if (fm[k] === undefined) fmBad.push(`${rel}: 缺 ${k}`);
    if (section === 'errors' && (!Array.isArray(fm.signatures) || !fm.category)) fmBad.push(`${rel}: 缺 signatures/category`);
    if (section === 'config' && (!Array.isArray(fm.keys) || typeof fm.order !== 'number')) fmBad.push(`${rel}: 缺 keys/order`);
    if (section === 'clients' && (fm.repo === undefined || !fm.kind || !fm.status)) fmBad.push(`${rel}: 缺 repo/kind/status`);
    if (fm.seoTitle && (width(fm.seoTitle) < 14 || width(fm.seoTitle) > 31)) seoBad.push(`${rel}: seoTitle 宽度 ${width(fm.seoTitle)}`);
    for (const u of fm.related ?? []) if (!urls.has(u)) relBad.push(`${rel}: related ${u}`);
    for (const l of body.matchAll(/\]\((\/[^)\s#]*)(#[^)]*)?\)/g)) if (!urls.has(l[1])) linkBad.push(`${rel}: ${l[1]}`);
    const prose = body.replace(/```[\s\S]*?```/g, '');
    if (/^# /m.test(prose)) h1Bad.push(rel);
    const ver = prose.match(/\bv\d+\.\d+(\.\d+)?\b/g);
    if (ver) verBad.push(`${rel}: ${[...new Set(ver)].join(' ')}`);
    const all = prose + JSON.stringify(fm);
    const ph = all.match(forbidden); if (ph) phraseBad.push(`${rel}: “${ph[0]}” …${all.slice(Math.max(0, ph.index - 14), ph.index + 20).replace(/\n/g, ' ')}…`);
    const fp = prose.match(firstPerson); if (fp) fpBad.push(`${rel}: “${fp[0]}”`);
    const han = (prose.match(/[一-鿿]/g) || []).length;
    // template 页以一整份带注释的配置为主体，注释不计入正文字数，下限单独放宽
    const [lo, hi] = rel === 'config/template.md' ? [900, 2500] : (range[section] ?? [0, 1e9]);
    if (han < lo || han > hi) lenBad.push(`${rel}: ${han} 字（范围 ${lo}–${hi}）`);
    for (const b of body.matchAll(/```ya?ml\n([\s\S]*?)```/g)) {
      yamlBlocks++;
      try { const docs = YAML.parseAllDocuments(b[1]); for (const d of docs) if (d.errors.length) throw d.errors[0]; if (/\t/.test(b[1])) throw new Error('含 Tab'); }
      catch (e) { if (!/错误写法|错误示例|错误的|会报错|# ✗|# 错/.test(body.slice(Math.max(0, b.index - 160), b.index + 60))) yamlBad.push(`${rel}: ${String(e.message).split('\n')[0]}`); }
    }
  }
  judge('F01', '内容 frontmatter 可解析且必填字段齐全', fmBad, `${mdFiles.length} 个文件`);
  judge('F02', 'seoTitle 宽度在 14–31 之间（加站名后不超长）', seoBad, '全部在范围内', 'WARNING');
  judge('F03', 'related 与正文站内链接全部指向存在的页面', [...relBad, ...linkBad], '全部有效');
  judge('F04', '正文不含 H1', h1Bad, '无');
  judge('F05', '正文不含具体版本号', verBad, '无');
  judge('F06', '不含禁用表述（亲测、实测有效、最好、官方推荐、终极等）', phraseBad, '无');
  judge('F07', '不含第一人称测试/使用经历', fpBad, '无');
  judge('F08', '正文汉字数在栏目范围内', lenBad, '全部在范围内', 'WARNING');
  judge('F09', 'YAML 示例代码块可被解析（标注为错误示例的除外）', yamlBad, `${yamlBlocks} 个代码块`);
}

// ---------- G. 品牌数据 ----------
{
  const data = JSON.parse(readFileSync(path.join(root, 'src/data/brands.json'), 'utf8'));
  const bad = [];
  const tablePage = byUrl.get('/airports/');
  const homePage = byUrl.get('/');
  const isBrandArea = (u) => u === '/' || u.startsWith('/airports/');
  for (const b of data.brands) {
    if (!tablePage?.html.includes(b.affUrl.replace(/&/g, '&amp;')) && !tablePage?.html.includes(b.affUrl)) bad.push(`${b.name}: 对照表中的推广链接与资料不一致`);
    if (!homePage?.html.includes(b.affUrl.replace(/&/g, '&amp;')) && !homePage?.html.includes(b.affUrl)) bad.push(`${b.name}: 首页机场区块中的推广链接与资料不一致`);
    if (b.hasDetail) {
      const p = byUrl.get(`/airports/${b.slug}/`);
      if (!p) { bad.push(`${b.name}: 缺少品牌页`); continue; }
      for (const k of ['protocolRaw', 'subAccess', 'devices']) if (b[k] && !p.text.replace(/\s+/g, '').includes(b[k].replace(/\s+/g, '').replace(/&/g, ' ').slice(0, 24).trim())) bad.push(`${b.name}: 品牌页 ${k} 与资料原文不一致`);
    } else if (byUrl.has(`/airports/${b.slug}/`)) bad.push(`${b.name}: 无协议字段却生成了品牌页`);
  }
  judge('G01', '品牌页字段与导入的资料原文一致，推广链接与资料一致', bad, `${data.brands.length} 家品牌，${data.brands.filter((b) => b.hasDetail).length} 个品牌页`);
  const leak = pages.filter((p) => /优惠码|折扣码|待复核|内部审核/.test(p.text) && isBrandArea(p.url)).map((p) => p.url);
  judge('G02', '首页与品牌页面不出现优惠码与内部审核用语', leak.filter((u) => { const t = byUrl.get(u).text; return /待复核|内部审核/.test(t) || /优惠码\s*[:：]?\s*[A-Za-z0-9]{3,}/.test(t); }), '无');
  const rank = pages.filter((p) => isBrandArea(p.url) && /排行榜|第一名|综合评分|\d(\.\d)?\s*分(?![钟类])/.test(p.text)).map((p) => p.url);
  judge('G03', '首页与机场栏目不含排行榜、名次与评分', rank, '无');
  {
    // README 是 GitHub 仓库首页：站内链接必须对应已构建页面，推广链接必须与资料一致并带推广说明。
    const readme = readFileSync(path.join(root, 'README.md'), 'utf8');
    const affUrls = new Set(data.brands.map((b) => b.affUrl));
    const affHostSet = new Set(data.brands.map((b) => new URL(b.affUrl).host));
    const rbad = [];
    let nSite = 0, nAff = 0;
    for (const m of readme.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
      const u = new URL(m[1]);
      if (u.host === 'clashhome.blog') { nSite++; if (!byUrl.has(u.pathname)) rbad.push(`README 链接指向不存在的页面：${u.pathname}`); }
      else if (affHostSet.has(u.host)) { nAff++; if (!affUrls.has(m[1])) rbad.push(`README 推广链接与资料不一致：${m[1]}`); }
      else rbad.push(`README 含白名单外的站外链接：${m[1]}`);
    }
    if (nAff > 0 && !/推广链接/.test(readme)) rbad.push('README 含推广链接但没有推广说明');
    if (/优惠码|排行榜|第一名|综合评分/.test(readme)) rbad.push('README 含优惠码或排名用语');
    judge('G05', 'README 的站内链接有效，推广链接与资料一致并有推广说明', rbad, `${nSite} 条站内链接，${nAff} 条推广链接`);
  }
  add('G04', '品牌事实是否为当前有效', 'PENDING', `资料原始日期 ${data.sourceDate}，本次未逐家在官网核实价格、协议与订阅政策`);
}

// ---------- 无法在本地执行的检查 ----------
add('H01', 'Bing 收录、曝光与排名', 'PENDING', '站点尚未部署，无 Bing Webmaster Tools 数据');
add('H02', '线上响应头、HTTPS、状态码与 404 行为', 'PENDING', '需部署后在真实域名上检查');
add('H03', 'IndexNow 提交', 'PENDING', '需部署并确认密钥文件可访问后，由站长决定是否提交');
add('H04', 'Core Web Vitals 实测', 'PENDING', '需线上环境真实用户数据或 Lighthouse 实测');

// ---------- 输出 ----------
const count = (s) => results.filter((r) => r.status === s).length;
const summary = { generatedAt: new Date().toISOString(), pages: pages.length, indexable: indexable.length, PASS: count('PASS'), FAIL: count('FAIL'), WARNING: count('WARNING'), PENDING: count('PENDING') };
mkdirSync(path.join(root, 'reports'), { recursive: true });
writeFileSync(path.join(root, 'reports', 'audit.json'), JSON.stringify({ summary, results, pageList: pages.map((p) => ({ url: p.url, title: p.title, h1: p.h1[0], desc: p.desc, han: p.han, indexable: !/noindex/.test(p.robots ?? '') })) }, null, 2), 'utf8');
for (const r of results) {
  console.log(`${r.status.padEnd(7)} ${r.id} ${r.name} — ${r.detail}`);
  if (r.status === 'FAIL' || r.status === 'WARNING') for (const e of r.evidence) console.log(`          · ${e}`);
}
console.log(`\n页面 ${summary.pages}（可索引 ${summary.indexable}）｜PASS ${summary.PASS}  FAIL ${summary.FAIL}  WARNING ${summary.WARNING}  PENDING ${summary.PENDING}`);
process.exit(summary.FAIL ? 1 : 0);
