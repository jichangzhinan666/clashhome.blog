// 生成 public/og.png（1200x630）、logo-512.png、apple-touch-icon.png。
// 只在品牌视觉调整时手动运行：node scripts/make-images.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const font = `font-family="Microsoft YaHei, PingFang SC, Noto Sans SC, sans-serif"`;

const house = (x, y, s) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M6 15.5 16 6.5l10 9V25a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z" fill="#182032" stroke="#f5a524" stroke-width="2" stroke-linejoin="round"/>
    <rect x="13" y="17" width="6" height="6" rx="1" fill="#f5a524"/>
  </g>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="88%" cy="0%" r="60%"><stop offset="0" stop-color="#f5a524" stop-opacity=".28"/><stop offset="1" stop-color="#f5a524" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0%" cy="100%" r="55%"><stop offset="0" stop-color="#0c6a59" stop-opacity=".4"/><stop offset="1" stop-color="#0c6a59" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0f1522"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>
  ${house(80, 70, 3.4)}
  <text x="200" y="140" ${font} font-size="54" font-weight="700" fill="#ffffff">Clash之家</text>
  <text x="80" y="300" ${font} font-size="66" font-weight="800" fill="#ffffff">把 Clash 的配置、订阅和报错</text>
  <text x="80" y="388" ${font} font-size="66" font-weight="800" fill="#f5a524">一次弄明白</text>
  <text x="80" y="480" ${font} font-size="30" fill="#c4cce0">排错库 · 配置手册 · 规则命中工具 · 客户端现状</text>
  <text x="80" y="560" font-family="Consolas, monospace" font-size="26" fill="#8591ab">clashhome.blog</text>
</svg>`;

const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#0f1522"/><path d="M6 15.5 16 6.5l10 9V25a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z" fill="#182032" stroke="#f5a524" stroke-width="2" stroke-linejoin="round"/><rect x="13" y="17" width="6" height="6" rx="1" fill="#f5a524"/></svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(path.join(pub, 'og.png'));
await sharp(Buffer.from(logo), { density: 300 }).resize(512, 512).png().toFile(path.join(pub, 'logo-512.png'));
await sharp(Buffer.from(logo), { density: 300 }).resize(180, 180).png().toFile(path.join(pub, 'apple-touch-icon.png'));
console.log('已生成 og.png、logo-512.png、apple-touch-icon.png');
