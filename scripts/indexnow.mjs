// IndexNow 提交（Bing 等搜索引擎）。默认只预览；加 --submit 才真正提交。
// 只在站点已部署、密钥文件线上可访问之后使用。提交属于对外动作，由站长决定何时执行。
// 用法：node scripts/indexnow.mjs            预览将提交的 URL
//       node scripts/indexnow.mjs --submit   校验线上密钥文件后提交
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const host = 'clashhome.blog';
const key = (readFileSync(path.join(root, 'src/lib/site.ts'), 'utf8').match(/indexNowKey: '([a-f0-9]+)'/) || [])[1];
const sitemap = path.join(root, 'dist', 'sitemap.xml');
if (!key) { console.error('未在 src/lib/site.ts 中找到 indexNowKey'); process.exit(1); }
if (!existsSync(sitemap)) { console.error('dist/sitemap.xml 不存在，请先 npm run build'); process.exit(1); }

const urlList = [...readFileSync(sitemap, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const keyLocation = `https://${host}/${key}.txt`;
console.log(`共 ${urlList.length} 个 URL，密钥文件 ${keyLocation}`);

if (!process.argv.includes('--submit')) {
  for (const u of urlList.slice(0, 10)) console.log('  ' + u);
  console.log(`  …（预览模式，未提交。确认站点已上线后加 --submit）`);
  process.exit(0);
}

const probe = await fetch(keyLocation).then(async (r) => (r.ok ? (await r.text()).trim() : `HTTP ${r.status}`)).catch((e) => `无法访问：${e.message}`);
if (probe !== key) { console.error(`线上密钥文件校验失败（得到：${probe}）。站点可能尚未部署，已取消提交。`); process.exit(1); }

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
console.log(`IndexNow 返回 HTTP ${res.status}（200/202 表示已接收，不代表一定收录）`);
process.exit(res.ok ? 0 : 1);
