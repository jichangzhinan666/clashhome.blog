// 由真实构建与审计结果生成两份数据型报告：
//   docs/URL_KEYWORD_MAP.md      URL 与关键词映射
//   docs/TECHNICAL_SEO_AUDIT.md  技术 SEO 审计
// 先运行 npm run build && npm run audit，再运行本脚本。其余报告为手写，改动站点后需人工同步。
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import YAML from 'yaml';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const auditFile = path.join(root, 'reports', 'audit.json');
if (!existsSync(auditFile)) { console.error('reports/audit.json 不存在，请先 npm run audit'); process.exit(1); }
const audit = JSON.parse(readFileSync(auditFile, 'utf8'));
const pageByUrl = new Map(audit.pageList.map((p) => [p.url, p]));
const date = audit.summary.generatedAt.slice(0, 10);

// ---------- URL_KEYWORD_MAP ----------
const STATIC = {
  '/': ['首页', '导航型 + 品牌词', 'clash之家、clash 之家、clashhome；辅助：clash 配置、clash 报错、clash 教程'],
  '/errors/': ['栏目页 / 工具', '问题排查（入口）', 'clash 报错、clash 无法使用、clash无法上网'],
  '/config/': ['栏目页', '信息查询（入口）', 'clash配置文件、clash配置文件格式、clash配置教程'],
  '/guides/': ['栏目页', '信息查询（入口）', 'clash教程、clash使用教程'],
  '/clients/': ['栏目页 / 数据表', '导航型（找官方地址）', 'clash客户端、clash客户端大全、clash下载github、clash官网github'],
  '/airports/': ['专题页 / 数据表', '商业调查', 'clash机场、clash订阅机场、clash机场订阅、clash订阅购买、clash节点购买注意事项'],
  '/tools/': ['栏目页', '工具', 'clash 工具、clash 在线工具'],
  '/tools/rule-match/': ['工具页', '工具', 'clash规则测试、clash规则设置、clash分流规则'],
  '/tools/config-builder/': ['工具页', '工具', 'clash配置文件生成、clash配置文件生成器、clash yaml文件生成'],
  '/glossary/': ['专题页', '信息查询', 'clash 代理组是什么意思、clash系统代理是什么意思、clash是什么模式'],
  '/faq/': ['专题页', '信息查询', 'clash常见问题、clash怎么用、clash是什么'],
  '/about/': ['信任页', '品牌 / E-E-A-T', '孟子南、clash之家 作者'],
  '/methodology/': ['信任页', '品牌 / E-E-A-T', '—'],
  '/disclosure/': ['信任页', '品牌 / E-E-A-T', '—'],
  '/privacy/': ['信任页', '合规', '—'],
};
const INTENT = { errors: '问题排查', config: '信息查询（参考手册）', guides: '信息查询（概念与上手）', clients: '导航型 + 上手教程' };
const TYPE = { errors: '文章页 · 排错', config: '文章页 · 手册', guides: '文章页 · 指南', clients: '文章页 · 客户端' };

const rows = [];
for (const [url, [type, intent, kw]] of Object.entries(STATIC)) rows.push([url, type, intent, kw, pageByUrl.get(url)?.title ?? '（未构建）', pageByUrl.get(url)?.han ?? '']);
for (const section of ['errors', 'config', 'guides', 'clients']) {
  const dir = path.join(root, 'src', 'content', section);
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
    const fm = YAML.parse(readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)[1]);
    const url = `/${section}/${f.replace(/\.md$/, '')}/`;
    rows.push([url, TYPE[section], INTENT[section], (fm.keywords ?? []).join('、'), pageByUrl.get(url)?.title ?? '（未构建）', pageByUrl.get(url)?.han ?? '']);
  }
}
const brands = JSON.parse(readFileSync(path.join(root, 'src/data/brands.json'), 'utf8')).brands.filter((b) => b.hasDetail);
for (const b of brands) {
  const url = `/airports/${b.slug}/`;
  const n = b.name.replace(/（.*?）/g, '');
  rows.push([url, '数据页 · 品牌', '品牌词 + 商业调查', `${n} clash、${n} 订阅、${n}机场`, pageByUrl.get(url)?.title ?? '（未构建）', pageByUrl.get(url)?.han ?? '']);
}
const allKw = rows.flatMap((r) => r[3].split('、').map((k) => k.trim()).filter((k) => k && k !== '—'));
const dup = [...new Set(allKw.filter((k, i) => allKw.indexOf(k) !== i))];

let md = `# URL 与关键词映射\n\n> 由 \`scripts/make-docs.mjs\` 根据 ${date} 的构建结果自动生成，共 ${rows.length} 个可索引 URL。\n> “目标查询词”取自 Bing 联想词采样（见 \`docs/research/bing-2026-12-16.md\`）与各页 frontmatter 的 keywords。**全部没有搜索量数据，均为待验证关键词**，上线后以 Bing Webmaster Tools 的实际查询词为准。\n\n## 各类页面承担的搜索意图\n\n| 页面类型 | 承担的意图 | 说明 |\n|---|---|---|\n| 首页 | 品牌词导航 | 只争取“clash之家”及其变体；不与内页抢具体问题词 |\n| 栏目页 | 宽泛的入口词 | “clash 报错”“clash配置文件”“clash客户端”这类没有具体问题的查询 |\n| 排错文章 | 问题排查 | 一页只对应一类报错原文或现象，标题直接复述报错 |\n| 手册文章 | 信息查询 | 一页只讲配置文件的一段，承接“xx 是什么意思 / 怎么写” |\n| 指南文章 | 概念与上手 | 承接“是什么 / 怎么用 / 哪个好 / 要不要开”类问题 |\n| 客户端页 | 导航 + 教程 | 承接“客户端名 + 使用教程 / 官网 / 是什么” |\n| 机场对照页 | 商业调查 | 承接“clash机场”“clash订阅购买”，只提供事实对照 |\n| 品牌页 | 品牌词 | 承接“品牌名 + clash / 订阅” |\n| 工具页 | 工具 | 承接“生成 / 测试”类查询 |\n\n## 映射表\n\n| URL | 页面类型 | 搜索意图 | 目标查询词（待验证） | Title | 正文汉字 |\n|---|---|---|---|---|---|\n`;
for (const r of rows) md += `| \`${r[0]}\` | ${r[1]} | ${r[2]} | ${r[3]} | ${String(r[4]).replace(/\|/g, '｜')} | ${r[5]} |\n`;
md += `\n## 关键词重叠检查\n\n${dup.length ? `以下查询词被分配给了不止一个 URL，属于有意安排的“入口页 + 详情页”关系或需要后续观察是否互相竞争：\n\n${dup.map((k) => `- ${k}：${rows.filter((r) => r[3].split('、').map((x) => x.trim()).includes(k)).map((r) => '`' + r[0] + '`').join('、')}`).join('\n')}` : '没有查询词被分配给多个 URL。'}\n\n处理原则：同一个查询词出现在两页时，由**更具体的那一页**承担（例如“clash tun模式是什么”归指南页，“clash tun模式配置”归手册页，“clash tun模式 无法上网”归排错页），另一页只在正文里链接过去，不在 Title 里重复这个词。\n`;
writeFileSync(path.join(root, 'docs', 'URL_KEYWORD_MAP.md'), md, 'utf8');

// ---------- TECHNICAL_SEO_AUDIT ----------
const GROUP = { A: '页面基础 SEO', B: '结构化数据', C: '链接与推广标记', D: '抓取与索引', E: '性能与资源', F: '内容源文件', G: '品牌数据', H: '需上线后验证' };
const METHOD = {
  A: '脚本逐个读取 dist/ 下的 HTML，用正则抽取 title、description、canonical、H1 等并比对',
  B: '脚本解析每页的 application/ld+json，统计类型并检查禁用标记',
  C: '脚本抽取每页全部 <a>，站内链接与 dist/ 文件对照，站外链接与白名单及品牌推广域名对照',
  D: '脚本读取 dist/sitemap.xml、robots.txt、rss.xml 与密钥文件，并与页面清单交叉核对',
  E: '脚本统计文件体积并扫描第三方资源引用',
  F: '脚本用 YAML 解析器读取 src/content/ 下每个 Markdown 的 frontmatter 与代码块，并做文本规则检查',
  G: '脚本把 brands.json 的字段与对应品牌页的渲染文本逐项比对',
  H: '未执行：本地无法验证',
};
const s = audit.summary;
let t = `# 技术 SEO 审计\n\n> 由 \`scripts/make-docs.mjs\` 根据 \`reports/audit.json\`（${s.generatedAt}）自动生成。审计脚本：\`scripts/audit.mjs\`。\n> 检查对象：\`dist/\` 构建产物 ${s.pages} 个页面（可索引 ${s.indexable} 个）与 \`src/content/\` 源文件。\n\n**汇总：PASS ${s.PASS} · FAIL ${s.FAIL} · WARNING ${s.WARNING} · PENDING ${s.PENDING}**\n\n状态含义：PASS 已执行且通过；FAIL 已执行但有问题；WARNING 有潜在风险；PENDING 缺少资料、权限或外部数据，尚未验证。\n`;
for (const g of Object.keys(GROUP)) {
  const items = audit.results.filter((r) => r.id.startsWith(g));
  if (!items.length) continue;
  t += `\n## ${g}. ${GROUP[g]}\n\n执行方法：${METHOD[g]}。\n\n| 编号 | 检查项 | 状态 | 实际结果 |\n|---|---|---|---|\n`;
  for (const r of items) t += `| ${r.id} | ${r.name.replace(/\|/g, '｜').replace(/</g, '&lt;')} | **${r.status}** | ${r.detail.replace(/\|/g, '｜').replace(/</g, '&lt;')} |\n`;
  const bad = items.filter((r) => (r.status === 'FAIL' || r.status === 'WARNING') && r.evidence.length);
  for (const r of bad) t += `\n${r.id} 的证据：\n\n${r.evidence.map((e) => `- ${e}`).join('\n')}\n`;
}
t += `\n## 本次审计没有覆盖的范围\n\n- 没有用真实浏览器跑 Lighthouse / Core Web Vitals，性能结论仅限“文件体积与第三方资源”这一层。\n- 没有验证线上环境：HTTPS、响应头（\`public/_headers\` 只对支持该文件的托管平台生效）、状态码、404 页面的真实返回码。\n- 结构化数据只做了“可解析 + 无评分标记”的检查，没有提交到 Bing 的标记验证工具。\n- 审计脚本基于正则抽取，不等同于搜索引擎的渲染结果。\n`;
writeFileSync(path.join(root, 'docs', 'TECHNICAL_SEO_AUDIT.md'), t, 'utf8');
console.log(`已生成 docs/URL_KEYWORD_MAP.md（${rows.length} 行）与 docs/TECHNICAL_SEO_AUDIT.md`);
