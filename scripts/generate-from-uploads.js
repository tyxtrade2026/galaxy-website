/**
 * 用用户上传的 26 张图片生成网站所需的 29 张图片，替换剩余占位图。
 * 处理：等比缩放居中裁剪到目标尺寸、亮度/饱和度微调、叠加科技感线条（证书除外）。
 * 运行：node scripts/generate-from-uploads.js
 */
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'src', 'images');
const CB = 'C:/Users/marke/.workbuddy/clipboard-images/';
const WX = 'D:/Users/marke/Documents/xwechat_files/wxid_d3r8mhjngu2l21_cb9a/temp/RWTemp/2026-10/698eab14de1aa4aeffac033d8419893c/';

/* 上传图片索引（与拼图编号一致） */
const S = {
  1: CB + 'clipboard-2026-12-01T06-51-45-708Z-5c40e53c.jpg',   // ISO14001 绿
  2: WX + '6cc242c5d4718368fc7b404aa6d8ebf5.jpg',              // ISO9001 蓝
  3: CB + 'clipboard-2026-12-01T06-51-45-716Z-f8954b75.jpg',   // ISO45001 黄
  4: CB + 'clipboard-2026-12-01T06-51-45-718Z-e3739e74.jpg',   // 工厂外景卡车
  5: CB + 'clipboard-2026-12-01T06-51-45-720Z-5dbb9623.jpg',   // 焊接车间
  6: CB + 'clipboard-2026-12-01T06-51-45-722Z-3db3a039.jpg',   // 喷涂车间
  7: CB + 'clipboard-2026-12-01T06-51-45-725Z-6293594f.jpg',   // 生产线
  8: CB + 'clipboard-2026-12-01T06-51-45-727Z-25d204ff.jpg',   // 营地实景带线
  9: CB + 'clipboard-2026-12-01T06-51-45-731Z-a306386c.jpg',   // 营地实景带线
  10: CB + 'clipboard-2026-12-01T06-51-45-734Z-469b3eeb.jpg',  // 钢结构施工带线
  11: CB + 'clipboard-2026-12-01T06-51-45-737Z-f80f94f3.jpg',  // 营地实景带线
  12: CB + 'clipboard-2026-12-01T06-51-45-740Z-34b79e80.jpg',  // 钢结构施工
  13: CB + 'clipboard-2026-12-01T06-51-45-743Z-f34b06d0.jpg',  // 钢结构施工带线
  14: CB + 'clipboard-2026-12-01T06-51-45-746Z-9bd70fa4.jpg',  // 夜间吊装
  15: CB + 'clipboard-2026-12-01T06-51-45-749Z-a5c77bed.jpg',  // 夜间吊装
  16: CB + 'clipboard-2026-12-01T06-51-45-752Z-4c202d85.jpg',  // 营地实景带线
  17: CB + 'clipboard-2026-12-01T06-51-45-754Z-8b4cf17d.jpg',  // 营地实景带线
  18: CB + 'clipboard-2026-12-01T06-51-45-757Z-05abda3b.jpg',  // 箱体实景
  19: CB + 'clipboard-2026-12-01T06-51-45-760Z-4c76df96.jpg',  // 营地实景带线
  20: CB + 'clipboard-2026-12-01T06-51-45-764Z-1014fb70.jpg',  // 箱体+水罐
  21: CB + 'clipboard-2026-12-01T06-51-45-767Z-1d75149a.jpg',  // 营地实景带线
  22: CB + 'clipboard-2026-12-01T06-51-45-769Z-ab75ffe0.jpg',  // 营地实景
  23: CB + 'clipboard-2026-12-01T06-51-45-771Z-5439d4c0.jpg',  // 营地实景带线
  24: CB + 'clipboard-2026-12-01T06-51-45-773Z-b23be4c4.jpg',  // 钢结构施工
  25: CB + 'clipboard-2026-12-01T06-51-45-776Z-3b4f8a82.jpg',  // 营地实景带线
  26: CB + 'clipboard-2026-12-01T06-51-45-778Z-54350339.jpg',  // 营地实景
};

/* 目标图片 → [源图编号, 宽, 高, 类型]
   类型: cert=证书原样保留 / plain=仅调色 / tech=叠加科技线条
*/
const TASKS = {
  // 三体系证书：原图等比缩放，不裁剪不加特效，保证文字清晰
  'cert-iso14001.webp': [1, 700, 900, 'cert'],
  'cert-iso9001.webp': [2, 700, 900, 'cert'],
  'cert-iso45001.webp': [3, 700, 900, 'cert'],

  // 五大生产基地：用工厂/车间图
  'base-weifang.webp': [4, 900, 600, 'plain'],   // 总部工厂外景
  'base-foshan.webp': [5, 900, 600, 'plain'],    // 焊接车间
  'base-suzhou.webp': [6, 900, 600, 'plain'],    // 喷涂车间
  'base-yili.webp': [7, 900, 600, 'plain'],      // 生产线
  'base-hengshui.webp': [24, 900, 600, 'tech'],  // 钢结构施工

  // 一站式解决方案：科技线施工全景
  'solution.webp': [13, 1200, 900, 'tech'],

  // 12 个案例（顺序对应 data.js 的 PROJECTS）
  'project-1.webp': [8, 900, 650, 'tech'],    // 中东油田营地
  'project-2.webp': [23, 900, 650, 'tech'],   // 学生宿舍
  'project-3.webp': [17, 900, 650, 'tech'],   // 商业街
  'project-4.webp': [11, 900, 650, 'tech'],   // 蒙古150套
  'project-5.webp': [20, 900, 650, 'plain'],  // 矿区住房
  'project-6.webp': [9, 900, 650, 'tech'],    // 海边太空舱
  'project-7.webp': [21, 900, 650, 'tech'],   // 应急安置房
  'project-8.webp': [25, 900, 650, 'tech'],   // 大学公寓
  'project-9.webp': [16, 900, 650, 'tech'],   // 苹果舱山间
  'project-10.webp': [18, 900, 650, 'plain'], // 服务站
  'project-11.webp': [26, 900, 650, 'plain'], // 多哥仓库
  'project-12.webp': [19, 900, 650, 'tech'],  // 工地营地

  // 8 条新闻（与案例错开，复用不同图）
  'news-1.webp': [22, 800, 550, 'plain'],
  'news-2.webp': [10, 800, 550, 'tech'],
  'news-3.webp': [13, 800, 550, 'tech'],
  'news-4.webp': [4, 800, 550, 'plain'],
  'news-5.webp': [7, 800, 550, 'plain'],
  'news-6.webp': [12, 800, 550, 'plain'],
  'news-7.webp': [5, 800, 550, 'plain'],
  'news-8.webp': [6, 800, 550, 'plain'],
};

/* 科技感线条叠加层（淡青色网格 + 边角框线，透明度低，不遮挡主体） */
function techOverlay(w, h) {
  const step = 72;
  let grid = '';
  for (let x = step; x < w; x += step) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#38d6ff" stroke-width="0.6" opacity="0.18"/>`;
  for (let y = step; y < h; y += step) grid += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#38d6ff" stroke-width="0.6" opacity="0.18"/>`;
  const c = 26, L = 34;
  const corners = `
    <path d="M${c} ${c+L} L${c} ${c} L${c+L} ${c}" fill="none" stroke="#38d6ff" stroke-width="1.6" opacity="0.55"/>
    <path d="M${w-c-L} ${c} L${w-c} ${c} L${w-c} ${c+L}" fill="none" stroke="#38d6ff" stroke-width="1.6" opacity="0.55"/>
    <path d="M${c} ${h-c-L} L${c} ${h-c} L${c+L} ${h-c}" fill="none" stroke="#38d6ff" stroke-width="1.6" opacity="0.55"/>
    <path d="M${w-c-L} ${h-c} L${w-c} ${h-c} L${w-c} ${h-c-L}" fill="none" stroke="#38d6ff" stroke-width="1.6" opacity="0.55"/>
    <circle cx="${w*0.5}" cy="${h*0.5}" r="${Math.min(w,h)*0.3}" fill="none" stroke="#38d6ff" stroke-width="0.8" opacity="0.12"/>`;
  return Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${grid}${corners}</svg>`);
}

async function processOne(name, [srcIdx, w, h, type]) {
  const src = S[srcIdx];
  if (!fs.existsSync(src)) throw new Error(`源图不存在: ${src}`);
  let img = sharp(src);

  if (type === 'cert') {
    // 证书：等比 contain 到白底画布，不裁剪，不调色，保证文字完整清晰
    await img.resize(w, h, { fit: 'contain', background: { r: 255, g: 255, b: 255 } })
      .jpeg({ quality: 92 }).toBuffer().then(async buf => {
        await sharp(buf).webp({ quality: 90 }).toFile(path.join(OUT, name));
      });
  } else {
    // 实景图：裁剪填充 + 轻微提亮/增饱和 + 科技线条
    const buf = await img.resize(w, h, { fit: 'cover', position: 'centre' })
      .modulate({ brightness: 1.06, saturation: 1.12 })
      .jpeg({ quality: 92 }).toBuffer();
    if (type === 'tech') {
      await sharp(buf).composite([{ input: techOverlay(w, h), top: 0, left: 0 }])
        .webp({ quality: 86 }).toFile(path.join(OUT, name));
    } else {
      await sharp(buf).webp({ quality: 86 }).toFile(path.join(OUT, name));
    }
  }
  console.log('  ✓', name, `(${w}×${h}, ${type}, 源#${srcIdx})`);
}

(async () => {
  console.log('Generating images from uploads...');
  fs.mkdirSync(OUT, { recursive: true });
  for (const [name, cfg] of Object.entries(TASKS)) await processOne(name, cfg);
  console.log(`Done. ${Object.keys(TASKS).length} images generated.`);
})().catch(e => { console.error(e); process.exit(1); });
