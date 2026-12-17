// 解析站长提交的品牌资料 MD → src/data/brands.json
// 只抽取与“在 Clash 里使用”相关的字段，原值照搬，不改写、不推断缺失字段。
// source/ 不存在时（例如在托管平台构建）沿用已提交的 brands.json 快照。
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'source');
const outFile = path.join(root, 'src', 'data', 'brands.json');

const SLUGS = {
  灵动云: 'lingdongyun', 暮光加速: 'muguang', 微风网络: 'weifeng', 飞猫云: 'feimaoyun', 大佬云: 'dalaoyun',
  飞V: 'flyv', 浪网: 'wavenet', 隐形人: 'yinxingren', 梯子云: 'tiziyun', 无忧连接: 'wuyou',
  Firefly: 'firefly', 全球云: 'quanqiuyun', 唯兔云: 'weituyun', 灵猫网络: 'lingmao', 跨界云: 'kuajieyun',
  闪跃: 'flashleap', Sogo云: 'sogoyun', 星岛梦: 'xingdaomeng', 光速云: 'guangsuyun', U1S1: 'u1s1',
  极连云: 'jilianyun', 光年梯: 'guangnianti', 宇宙云: 'yuzhouyun', 二猫云: 'ermaoyun', 一翻云: 'yifanyun',
  边缘节点: 'edgenova', 可信云: 'kexinyun', 速界: 'sujie', 快狸: 'kuaili', 榴莲云: 'liulianyun',
  闪电云: 'shandianyun', 环球云: 'huanqiuyun', 神行云: 'shenxingyun', 云界云: 'yunjieyun',
};

const file = existsSync(srcDir) ? readdirSync(srcDir).filter((f) => /^brands.*\.md$/.test(f)).sort().pop() : null;
if (!file) {
  if (existsSync(outFile)) {
    console.log('未找到 source/brands*.md，沿用现有 src/data/brands.json 快照。');
    process.exit(0);
  }
  console.error('未找到 source/brands*.md，且没有 brands.json 快照，无法构建。');
  process.exit(1);
}

const md = readFileSync(path.join(srcDir, file), 'utf8').replace(/\r\n/g, '\n');
const head = md.split(/\n## /)[0];
const sourceDate = (head.match(/原始资料日期：(\d{4}-\d{2}-\d{2})/) || [])[1] ?? null;
const auditDate = (head.match(/文件审计日期：(\d{4}-\d{2}-\d{2})/) || [])[1] ?? null;

// 去掉只给内部审核看的括注
const stripInternal = (s) => s.replace(/（[^（）]*(?:历史记录|待复核|需再次确认|内部)[^（）]*）/g, '').trim();

const PROTO = [
  [/shadowsocks|\bss\b/i, 'Shadowsocks'],
  [/vless/i, 'VLESS'],
  [/vmess/i, 'VMess'],
  [/trojan/i, 'Trojan'],
  [/hysteria\s*2|hy2/i, 'Hysteria2'],
  [/tuic/i, 'TUIC'],
];
// 原版 Clash 内核不认识的协议：遇到这些，订阅必须配 mihomo 内核的客户端
const MIHOMO_ONLY = new Set(['VLESS', 'Hysteria2', 'TUIC']);

const brands = [];
const conflicts = [];
for (const block of md.split(/\n(?=## )/).slice(1)) {
  const sections = block.split(/\n(?=### )/);
  if (sections.length < 5) continue; // 非品牌段（附录、审核规则）
  const f = {};
  const plans = [];
  for (const sec of sections.slice(1)) {
    const num = sec.split('\n')[0].replace(/^### /, '').split('、')[0];
    let inCycle = false;
    for (const line of sec.split('\n')) {
      const top = line.match(/^- ([^：:]{1,16})[：:]\s*(.*)$/);
      if (top) {
        f[`${num}/${top[1].trim()}`] = top[2].trim();
        inCycle = num === '三' && top[1].trim() === '周期套餐';
        continue;
      }
      const sub = line.match(/^ {2,}- (.+)$/);
      if (sub && inCycle) plans.push(sub[1].trim());
      else if (/^\S/.test(line)) inCycle = false;
    }
  }
  const name = f['一/中文名'];
  if (!name) continue;
  const key = Object.keys(SLUGS).find((k) => name.startsWith(k));
  if (!key) {
    conflicts.push(`未登记 slug 的品牌：${name}（已跳过）`);
    continue;
  }
  const protocolRaw = f['二/协议'] ?? null;
  const protocols = protocolRaw ? PROTO.filter(([re]) => re.test(protocolRaw)).map(([, n]) => n) : [];
  const subAccess = f['五/订阅链接获取'] ?? null;
  let subAccessType = 'unknown';
  if (subAccess) {
    if (/待官方确认|待确认|政策变更/.test(subAccess)) subAccessType = 'pending';
    else if (/不在用户中心直接显示/.test(subAccess)) subAccessType = 'hidden';
    else if (/联系客服/.test(subAccess)) subAccessType = 'after-purchase';
  }
  brands.push({
    order: brands.length + 1,
    slug: SLUGS[key],
    name,
    nameEn: f['一/英文名'] ?? f['一/英文品牌'] ?? null,
    affUrl: f['一/推广链接'] ?? null,
    founded: f['一/成立时间'] ?? null,
    regions: f['二/节点地区'] ?? null,
    lineType: f['二/线路类型'] ?? null,
    protocolRaw,
    protocols,
    reality: protocolRaw ? /reality/i.test(protocolRaw) : false,
    needsMihomo: protocols.some((p) => MIHOMO_ONLY.has(p)),
    multiplier: f['二/倍率'] ?? null,
    devices: f['五/设备数'] ?? null,
    systems: f['五/支持系统'] ?? null,
    usage: f['五/使用方式'] ?? null,
    clashImport: f['五/可导入 Clash'] ?? null,
    thirdParty: f['五/第三方客户端'] ?? null,
    subAccess: subAccess ? stripInternal(subAccess) : null,
    subAccessType,
    reminder: f['五/提醒'] ?? null,
    download: f['五/下载渠道'] ?? null,
    trial: f['八/试用'] ?? null,
    plans, // 原样保留；不计算“最低价”，各品牌套餐写法不一，推算容易出错
    hasDetail: protocols.length > 0, // 有协议字段才生成“在 Clash 里使用”分析页
  });
}

const data = {
  sourceFile: file,
  sourceDate,
  auditDate,
  importedAt: new Date().toISOString().slice(0, 10),
  count: brands.length,
  conflicts,
  brands,
};
writeFileSync(outFile, JSON.stringify(data, null, 2) + '\n', 'utf8');
const detail = brands.filter((b) => b.hasDetail).length;
console.log(`已导入 ${brands.length} 个品牌（${detail} 个含协议字段，生成分析页），来源 ${file}，原始日期 ${sourceDate}`);
if (conflicts.length) console.log('注意：\n' + conflicts.join('\n'));
const miss = (k) => brands.filter((b) => !b[k]).map((b) => b.name);
for (const k of ['affUrl', 'protocolRaw', 'systems', 'subAccess']) console.log(`  缺 ${k}: ${miss(k).length} 家${miss(k).length ? '（' + miss(k).join('、') + '）' : ''}`);
console.log('  订阅获取类型:', JSON.stringify(brands.reduce((a, b) => ((a[b.subAccessType] = (a[b.subAccessType] || 0) + 1), a), {})));
