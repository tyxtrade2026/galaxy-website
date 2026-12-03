/**
 * 生成 WebP 占位图（简约风：白/浅灰底 + 蓝色网格 + 蓝色文字）
 * 运行：npm run images
 * 后续用真实照片替换 src/images/ 下的同名 .webp 文件即可。
 */
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const OUT = path.join(__dirname, '..', 'src', 'images');
fs.mkdirSync(OUT, { recursive: true });

function gridSVG(w, h) {
  return `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#eef2f7"/>
      </linearGradient>
      <pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M40 0H0V40" fill="none" stroke="rgba(30,155,240,0.10)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect width="100%" height="100%" fill="url(#p)"/>
    <circle cx="${w * 0.85}" cy="${h * 0.2}" r="${Math.min(w, h) * 0.28}" fill="none" stroke="rgba(30,155,240,0.16)" stroke-width="1.5"/>
    <rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="none" stroke="rgba(30,155,240,0.22)" stroke-width="2"/>
  </svg>`;
}

async function make(name, w, h, label, sub) {
  const texts = `
    <text x="50%" y="47%" fill="#0d233d" font-family="Arial,sans-serif" font-size="${Math.round(w / 16)}" font-weight="bold" text-anchor="middle">${escapeXml(label)}</text>
    <text x="50%" y="60%" fill="#1e9bf0" font-family="Arial,sans-serif" font-size="${Math.round(w / 30)}" letter-spacing="2" text-anchor="middle">${escapeXml(sub || 'PLACEHOLDER IMAGE')}</text>
  `;
  const svg = gridSVG(w, h).replace('</svg>', texts + '</svg>');
  await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(path.join(OUT, name));
  console.log('  ✓', name);
}

function escapeXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

(async () => {
  console.log('Generating WebP placeholders...');

  // Core
  await make('factory.webp', 1400, 900, 'FACTORY', 'Shandong Galaxy Production Base');
  await make('hero.webp', 1200, 1000, 'MODULAR BUILDING', 'Container Houses & Space Capsules');
  await make('who.webp', 1400, 900, 'WHO WE ARE', 'Founded 2016 · 300+ Employees');
  await make('solution.webp', 1200, 900, 'ONE-STOP SOLUTION', 'Move-in Ready Modular Buildings');

  // Products (9)
  const products = [
    ['product-camp.webp', 'CAMP'],
    ['product-quick-assembly.webp', 'QUICK-ASSEMBLY'],
    ['product-packaged.webp', 'PACKAGED'],
    ['product-expandable.webp', 'EXPANDABLE'],
    ['product-folding.webp', 'FOLDING'],
    ['product-special.webp', 'SPECIAL'],
    ['product-space-capsule.webp', 'SPACE CAPSULE'],
    ['product-apple-cabin.webp', 'APPLE CABIN'],
  ];
  for (const [n, l] of products) await make(n, 900, 700, l, 'GALAXY PRODUCT');

  // Projects (12)
  for (let i = 1; i <= 12; i++) await make(`project-${i}.webp`, 900, 650, `PROJECT ${String(i).padStart(2, '0')}`, 'GALAXY PROJECT');

  // News (8)
  for (let i = 1; i <= 8; i++) await make(`news-${i}.webp`, 800, 550, `NEWS ${String(i).padStart(2, '0')}`, 'LATEST UPDATE');

  // Bases (5)
  const bases = [['base-weifang.webp', 'WEIFANG'], ['base-foshan.webp', 'FOSHAN'], ['base-suzhou.webp', 'SUZHOU'], ['base-yili.webp', 'YILI'], ['base-hengshui.webp', 'HENGSHUI']];
  for (const [n, l] of bases) await make(n, 900, 600, l, 'PRODUCTION BASE');

  // Certificates (3)
  const certs = [['cert-iso9001.webp', 'ISO 9001'], ['cert-iso14001.webp', 'ISO 14001'], ['cert-iso45001.webp', 'ISO 45001']];
  for (const [n, l] of certs) await make(n, 700, 900, l, 'CERTIFICATE');

  console.log('Done. All images saved to src/images/');
})().catch((e) => { console.error(e); process.exit(1); });
