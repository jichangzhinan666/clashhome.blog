// 从 GitHub 公开 API 抓取 Clash 生态各项目的真实状态（是否归档、最新版本、发布时间）。
// 输出 src/data/clients.snapshot.json。无网络或被限流时保留上一次快照，不编造数据。
// 用法：node scripts/fetch-clients.mjs
import { writeFile, readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outFile = path.join(root, 'src', 'data', 'clients.snapshot.json');

const repos = [
  'MetaCubeX/mihomo',
  'clash-verge-rev/clash-verge-rev',
  'mihomo-party-org/clash-party',
  'chen08209/FlClash',
  'MetaCubeX/ClashMetaForAndroid',
  'libnyanpasu/clash-nyanpasu',
  'MetaCubeX/ClashX.Meta',
  'KaringX/clashmi',
  'vernesong/OpenClash',
  'zzzgydi/clash-verge',
  'Dreamacro/clash',
  'Fndroid/clash_for_windows_pkg',
  'Kr328/ClashForAndroid',
  'yichengchen/clashX',
  'tindy2013/subconverter',
  'MetaCubeX/metacubexd',
  'Zephyruso/zashboard',
  'haishanh/yacd',
  'Loyalsoldier/clash-rules',
  'MetaCubeX/meta-rules-dat',
  'blackmatrix7/ios_rule_script',
];

const headers = { 'User-Agent': 'static-site-build-script', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function get(url) {
  const res = await fetch(url, { headers });
  if (res.status === 404) return { missing: true };
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.json();
}

const result = { fetchedAt: new Date().toISOString(), source: 'api.github.com', repos: {} };
let failed = 0;
for (const slug of repos) {
  try {
    const repo = await get(`https://api.github.com/repos/${slug}`);
    if (repo.missing) {
      result.repos[slug] = { exists: false };
      console.log(`${slug}: 404（仓库不存在或已删除）`);
      continue;
    }
    let latest = null;
    const rel = await get(`https://api.github.com/repos/${repo.full_name}/releases/latest`);
    if (!rel.missing) latest = { tag: rel.tag_name, publishedAt: rel.published_at, prerelease: rel.prerelease };
    result.repos[slug] = {
      exists: true,
      fullName: repo.full_name,
      renamed: repo.full_name.toLowerCase() !== slug.toLowerCase(),
      archived: repo.archived,
      pushedAt: repo.pushed_at,
      stars: repo.stargazers_count,
      license: repo.license?.spdx_id ?? null,
      description: repo.description ?? '',
      homepage: repo.homepage ?? '',
      latest,
    };
    console.log(`${slug}: full=${repo.full_name} archived=${repo.archived} pushed=${repo.pushed_at?.slice(0, 10)} stars=${repo.stargazers_count} license=${repo.license?.spdx_id} latest=${latest ? latest.tag + '@' + latest.publishedAt.slice(0, 10) : 'none'} | ${repo.description ?? ''}`);
  } catch (e) {
    failed++;
    console.log(`${slug}: 抓取失败 ${e.message}`);
  }
}

if (failed > 0 && existsSync(outFile)) {
  const prev = JSON.parse(await readFile(outFile, 'utf8'));
  for (const slug of repos) if (!result.repos[slug] && prev.repos[slug]) result.repos[slug] = { ...prev.repos[slug], stale: true };
}
await mkdir(path.dirname(outFile), { recursive: true });
await writeFile(outFile, JSON.stringify(result, null, 2) + '\n', 'utf8');
console.log(`已写入 ${path.relative(root, outFile)}（失败 ${failed} 项）`);
