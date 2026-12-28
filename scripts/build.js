/**
 * 构建脚本：读取数据 → 生成静态站点到 dist/
 * 运行：npm run build
 */
const fs = require('fs');
const path = require('path');
const {
  COMPANY, PRODUCTS, HOME_PRODUCTS, PROJECTS, NEWS,
  BASES, CERTIFICATES, SOLUTION_POINTS,
} = require('../data');
const { page, crumb, pageHead } = require('./templates');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');

/* ---------- 工具 ---------- */
// 图片缓存版本号：每次构建都生成新版本号，确保浏览器/预览面板强制重新加载图片
// （取当前时间戳后 8 位，构建一次变一次，彻底避免"替换了却还显示旧图"的缓存问题）
function imageVersion() {
  return String(Date.now()).slice(-8);
}
const IMG_V = imageVersion();

function write(rel, html) {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  // 给所有本地图片引用加版本号，避免替换图片后浏览器仍显示旧的缓存图
  html = html.replace(/(src|href)="images\/([^"]+)"/g, (m, attr, f) => `${attr}="images/${f}${f.includes('?') ? '&' : '?'}v=${IMG_V}"`);
  // URL 规范化：Cloudflare Pages 会把 /xxx.html 308 重定向到 /xxx，
  // 站内链接与 canonical 统一使用无扩展名 clean URL，避免 GSC "网页会自动重定向"
  html = html.replace(/(href="https:\/\/www\.galaxyprefabhouse\.com\/[a-z0-9-]+)\.html"/g, '$1"');
  html = html.replace(/href="([a-z0-9-]+)\.html"/g, (m, name) =>
    name === 'index' ? 'href="/"' : `href="/${name}"`);
  fs.writeFileSync(file, html, 'utf8');
}
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
function waLink(text) { return `<a href="${COMPANY.whatsappLink}" target="_blank" rel="noopener">${text}</a>`; }
function emailLink(text) { return `<a href="mailto:${COMPANY.email}">${text || COMPANY.email}</a>`; }
function newsDate(d) {
  const [y, m, day] = d.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[Number(m) - 1]} ${day}, ${y}`;
}
function fmt(n) { return String(n).padStart(2, '0'); }

// 结构化文章正文渲染：兼容纯字符串段落，同时支持 h2 / img / ul / faq 内容块
function renderBodyBlocks(blocks) {
  return blocks.map(b => {
    if (typeof b === 'string') return `<p>${b}</p>`;
    if (b.faq) return `<div class="article-faq"><h2>${b.h2 || b.faqHeading || 'Frequently Asked Questions'}</h2>${b.faq.map(f => `<details class="faq-item"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div>`;
    if (b.h2) return `<h2>${b.h2}</h2>`;
    if (b.img) return `<figure class="article-figure"><img src="images/${b.img}" alt="${b.alt || ''}" width="1600" height="1152" loading="lazy">${b.caption ? `<figcaption>${b.caption}</figcaption>` : ''}</figure>`;
    if (b.ul) return `<ul class="article-ul">${b.ul.map(x => `<li>${x}</li>`).join('')}</ul>`;
    if (b.p) return `<p>${b.p}</p>`;
    return '';
  }).join('');
}
// 收集 FAQ 块生成 FAQPage JSON-LD，提升 AEO / 语音与 AI 引擎引用率
function collectFaqs(blocks) {
  const out = [];
  blocks.forEach(b => { if (b && b.faq) b.faq.forEach(f => out.push(f)); });
  return out;
}

/* ---------- 卡片组件 ---------- */
function productCard(p) {
  return `<a class="product-card reveal" href="product-${p.slug}.html">
    <div class="thumb"><img src="images/${p.image}" alt="${p.name}" loading="lazy" width="900" height="700"><span class="tag">${p.tag}</span></div>
    <div class="body"><h3>${p.name}</h3><span class="more">View details →</span></div>
  </a>`;
}
function projectCard(p) {
  return `<a class="work-card reveal" href="project-${p.slug}.html">
    <div class="thumb"><img src="images/${p.image}" alt="${p.title}" loading="lazy" width="900" height="650"></div>
    <div class="body"><div class="meta">${p.category} · ${p.location}</div><h3>${p.title}</h3><span class="more">View project →</span></div>
  </a>`;
}
function newsCard(n) {
  return `<a class="work-card news-card reveal" href="news-${n.slug}.html">
    <div class="thumb"><img src="images/${n.image}" alt="${n.title}" loading="lazy" width="800" height="550"></div>
    <div class="body"><div class="meta">${newsDate(n.date)}</div><h3>${n.title}</h3><p>${n.excerpt}</p><span class="more">Read more →</span></div>
  </a>`;
}

/* ============================================================
   HOME
   ============================================================ */
function buildHome() {
  const heroChips = PRODUCTS.map(p => `<a href="product-${p.slug}.html" class="hero-chip">${p.name}</a>`).join('');
  const body = `
  <section class="hero hero-split"><div class="container"><div class="hero-grid">
    <div class="hero-copy">
      <span class="eyebrow">Since ${COMPANY.founded} · Shandong, China</span>
      <h1>Modular Buildings,<br><em>Built to Deliver.</em></h1>
      <p class="hero-lead">Shandong Galaxy designs and manufactures container houses, space capsules, apple cabins and outdoor kitchens — delivering move-in-ready, one-stop modular building solutions from five production bases across China.</p>
      <div class="hero-stats">
        <div><strong>${COMPANY.founded}</strong><span>Founded</span></div>
        <div><strong>5</strong><span>Production Bases</span></div>
        <div><strong>${COMPANY.employees}</strong><span>Employees</span></div>
        <div><strong>10+</strong><span>Years Experience</span></div>
      </div>
      <div class="hero-products">
        <span class="hero-products-label">Our Main Products</span>
        <div class="hero-chips">${heroChips}</div>
      </div>
      <div class="hero-actions">
        <a href="products.html" class="btn btn-primary btn-arrow">Explore Products</a>
        <a href="contact.html" class="btn btn-outline">Get a Quote</a>
        <a href="about.html" class="hero-text-link">About us →</a>
      </div>
    </div>
    <div class="hero-visual">
      <img src="images/hero.webp" alt="Shandong Galaxy modular container house camp" width="1600" height="1067">
      <div class="hero-badge"><strong>One-stop</strong><span>Modular Building Solution</span></div>
    </div>
  </div></div></section>

  <!-- 1. Products -->
  <section class="section"><div class="container">
    <div class="section-head"><span class="eyebrow">Our Products</span><h2>What We Build</h2><p>From container houses and futuristic capsules to fully equipped outdoor kitchens, we offer a complete range of modular structures for living, working and hospitality.</p></div>
    <div class="product-grid">${HOME_PRODUCTS.map(productCard).join('')}</div>
    <div style="text-align:center;margin-top:38px"><a href="products.html" class="btn btn-outline btn-arrow">View All Products</a></div>
  </div></section>

  <!-- 3. Projects -->
  <section class="section section-alt"><div class="container">
    <div class="section-head"><span class="eyebrow">Selected Projects</span><h2>Projects Delivered</h2><p>Real projects, real results. Explore how our modular buildings are used across China and beyond.</p></div>
    <div class="card-grid-3">${PROJECTS.slice(0, 6).map(projectCard).join('')}</div>
    <div style="text-align:center;margin-top:38px"><a href="projects.html" class="btn btn-outline btn-arrow">View All Projects</a></div>
  </div></section>

  <!-- 4. One-stop solution -->
  <section class="section"><div class="container"><div class="solution-grid">
    <div class="solution-visual"><img src="images/solution.webp" alt="One-stop modular building solution" loading="lazy" width="1200" height="900"></div>
    <div>
      <span class="eyebrow">One-stop Solution</span>
      <h2 style="color:#fff;font-size:34px">More Than a Box — A Complete Building</h2>
      <p style="color:var(--text-mute);margin-top:16px">We deliver far more than container houses. Our one-stop modular building solution covers everything: the units, structural accessories, water and electricity, heating and interior furnishings. Once installed, your space is ready to move into or start business — no additional work required.</p>
      <div class="solution-list">${SOLUTION_POINTS.map(s => `<div class="solution-item"><h3>${s.title}</h3><p>${s.desc}</p></div>`).join('')}</div>
      <a href="product-one-stop-solution.html" class="btn btn-primary btn-arrow" style="margin-top:26px">Explore the Solution</a>
    </div>
  </div></div></section>

  <!-- 5. News -->
  <section class="section section-alt"><div class="container">
    <div class="section-head"><span class="eyebrow">Latest News</span><h2>News & Updates</h2><p>Stay up to date with our latest projects, innovations and company milestones.</p></div>
    <div class="card-grid-4">${NEWS.slice(0, 4).map(newsCard).join('')}</div>
    <div style="text-align:center;margin-top:38px"><a href="news.html" class="btn btn-outline btn-arrow">All News</a></div>
  </div></section>

  <section class="cta-band"><div class="container cta-inner">
    <div><h2>Have a Project in Mind?</h2><p>Tell us your requirements and get a quote within 24 hours.</p></div>
    <a href="contact.html" class="btn btn-light btn-arrow">Contact Us</a>
  </div></section>`;

  write('index.html', page({
    title: 'Shandong Galaxy | Modular Container Houses, Space Capsules & Outdoor Kitchens',
    description: COMPANY.description,
    keywords: 'container house, modular building, space capsule, apple cabin, outdoor kitchen, camp, prefab house, China manufacturer, Shandong Galaxy',
    canonical: '', active: 'home', body,
  }));
}

/* ============================================================
   PRODUCTS (listing)
   ============================================================ */
function buildProducts() {
  const kitchen = PRODUCTS.find(p => p.slug === 'outdoor-kitchen');
  const body = `${crumb('Products')}${pageHead('Our Products', 'Explore modular container houses, camps, capsules, outdoor kitchens and one-stop building solutions.')}
  <section class="series-feature"><div class="container">
    <div class="series-feature-card">
      <div class="series-feature-image"><img src="images/${kitchen.image}" alt="Outdoor Kitchen Series with integrated grill, sink, refrigerator and storage" width="1600" height="1200"></div>
      <div class="series-feature-content">
        <span class="series-badge">New Product Series</span>
        <span class="eyebrow">Outdoor Living</span>
        <h2>Outdoor Kitchen Series</h2>
        <p>Eight factory-integrated configurations for courtyards, villas, resorts and campsites — combining grilling, preparation, refrigeration and storage in one durable stainless steel unit.</p>
        <div class="series-feature-points"><span>8 models</span><span>304 steel worktop</span><span>Custom finishes</span></div>
        <a href="product-outdoor-kitchen.html" class="btn btn-light btn-arrow">Explore the Series</a>
      </div>
    </div>
  </div></section>
  <section class="section"><div class="container">
    <div class="product-grid">${PRODUCTS.map(productCard).join('')}</div>
  </div></section>
  <section class="cta-band"><div class="container cta-inner">
    <div><h2>Need a Custom Solution?</h2><p>Our engineering team can design a modular building around your exact needs.</p></div>
    <a href="contact.html" class="btn btn-light btn-arrow">Get a Quote</a>
  </div></section>`;
  write('products.html', page({
    title: 'Products | Shandong Galaxy — Container Houses, Outdoor Kitchens & More',
    description: 'Browse Shandong Galaxy products: container houses, camps, space capsules, apple cabins, the Outdoor Kitchen Series and one-stop modular building solutions.',
    keywords: 'container house products, space capsule, apple cabin, outdoor kitchen, modular camp, special container, Shandong Galaxy',
    canonical: 'products', active: 'products', body,
  }));
}

/* ============================================================
   PRODUCT DETAILS (one per product)
   ============================================================ */
function buildProductDetails() {
  PRODUCTS.forEach((p, i) => {
    const extras = p.gallery && p.gallery.length
      ? p.gallery
      : [
          require('../data').PRODUCTS[(i + 1) % PRODUCTS.length].image,
          require('../data').PRODUCTS[(i + 2) % PRODUCTS.length].image,
        ];
    const jsonLd = p.variants ? {
      '@context': 'https://schema.org', '@type': 'ProductGroup',
      name: `${p.name} Series`, description: p.summary,
      image: `https://www.galaxyprefabhouse.com/images/${p.image}`,
      brand: { '@type': 'Brand', name: COMPANY.shortName },
      variesBy: ['Model', 'Finish'],
      hasVariant: p.variants.map(v => ({
        '@type': 'Product', name: v.name, description: v.note,
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Body dimensions', value: v.dimensions },
          { '@type': 'PropertyValue', name: 'Net weight', value: v.weight },
          { '@type': 'PropertyValue', name: 'Packed size / weight', value: v.packed },
        ],
      })),
    } : {
      '@context': 'https://schema.org', '@type': 'Product',
      name: p.name, description: p.summary,
      image: `https://www.galaxyprefabhouse.com/images/${p.image}`,
      brand: { '@type': 'Brand', name: COMPANY.shortName },
    };
    const seriesSections = p.variants ? `
    <section class="section section-alt series-details" id="series-highlights"><div class="container">
      <div class="section-head"><span class="eyebrow">Why Choose This Series</span><h2>Designed for Complete Outdoor Cooking</h2><p>Every model combines durable materials, integrated utilities and a practical cooking layout, with options for different sites and operating needs.</p></div>
      <div class="highlight-grid">
        ${p.highlights.map(h => `<div class="highlight-card"><span class="highlight-number">${fmt(p.highlights.indexOf(h) + 1)}</span><h3>${h.title}</h3><p>${h.desc}</p></div>`).join('')}
      </div>
    </div></section>
    <section class="section" id="series-models"><div class="container">
      <div class="section-head"><span class="eyebrow">Models & Specifications</span><h2>Eight Configurations</h2><p>Dimensions and weights below are based on standard production configurations. Final specifications may vary slightly with customization.</p></div>
      <div class="variant-table-wrap"><table class="variant-table">
        <thead><tr><th>Model</th><th>Body Dimensions</th><th>Net Weight</th><th>Packed Size / Weight</th><th>Configuration</th></tr></thead>
        <tbody>${p.variants.map(v => `<tr><th>${v.name}</th><td>${v.dimensions}</td><td>${v.weight}</td><td>${v.packed}</td><td>${v.note}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="series-options">
        <div><span class="eyebrow">Optional Accessories</span><h3>Configure Your Kitchen</h3><p>Choose from additional cooking appliances and custom layouts to match your menu, site and service style.</p></div>
        <ul>${p.options.map(o => `<li>${o}</li>`).join('')}</ul>
      </div>
    </div></section>` : '';
    const body = `${crumb(`<a href="products.html">Products</a><span>/</span>${p.name}`)}
    <section class="section"><div class="container"><div class="detail-layout">
      <div><img class="detail-hero-img" src="images/${p.image}" alt="${p.name}" width="1600" height="1200">
        <div class="detail-gallery">
          ${extras.map((img, gi) => `<img src="images/${img}" alt="${p.name} photo ${gi + 2}" loading="lazy">`).join('')}
        </div>
      </div>
      <div class="detail-info">
        <span class="eyebrow">${p.tag}</span>
        <h1>${p.name}</h1>
        <p class="lead">${p.summary}</p>
        <p style="color:var(--text-mute);margin-top:16px">${p.detail}</p>
        <table class="spec-table"><tbody>${p.specs.map(s => `<tr><th>${s[0]}</th><td>${s[1]}</td></tr>`).join('')}</tbody></table>
        <div class="detail-actions">
          <a href="contact.html" class="btn btn-primary btn-arrow">Get a Quote</a>
          <a href="${COMPANY.whatsappLink}" target="_blank" rel="noopener" class="btn btn-outline">Chat on WhatsApp</a>
        </div>
      </div>
    </div></div></section>${seriesSections ? `\n    ${seriesSections}` : ''}
    <section class="cta-band"><div class="container cta-inner">
      <div><h2>Interested in ${p.name}?</h2><p>Contact our team for pricing, lead time and customization options.</p></div>
      <a href="contact.html" class="btn btn-light btn-arrow">Contact Us</a>
    </div></section>`;
    write(`product-${p.slug}.html`, page({
      title: `${p.name}${p.variants ? ' Series' : ''} | Shandong Galaxy`,
      description: `${p.summary} ${p.detail.slice(0, 120)}`,
      keywords: `${p.name}, ${p.tag}, outdoor kitchen, modular building, Shandong Galaxy`,
      canonical: `product-${p.slug}`, active: 'product', body, ogImage: p.image,
      extraHead: `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    }));
  });
}

/* ============================================================
   PROJECTS (paginated, 9 per page, newest first)
   ============================================================ */
function buildProjects() {
  const PER = 9;
  const pages = Math.ceil(PROJECTS.length / PER);
  for (let pg = 1; pg <= pages; pg++) {
    const start = (pg - 1) * PER;
    const items = PROJECTS.slice(start, start + PER);
    let pag = '<div class="pagination">';
    for (let i = 1; i <= pages; i++) {
      const href = i === 1 ? 'projects.html' : `projects-${i}.html`;
      pag += i === pg ? `<span class="current">${i}</span>` : `<a href="${href}">${i}</a>`;
    }
    pag += '</div>';
    const body = `${crumb('Projects')}${pageHead('Our Projects', 'A selection of modular building projects delivered by Shandong Galaxy across China.')}
    <section class="section"><div class="container">
      <div class="card-grid-3">${items.map(projectCard).join('')}</div>
      ${pag}
    </div></section>
    <section class="cta-band"><div class="container cta-inner">
      <div><h2>Start Your Project</h2><p>From design to installation, we deliver complete modular building solutions.</p></div>
      <a href="contact.html" class="btn btn-light btn-arrow">Contact Us</a>
    </div></section>`;
    const rel = pg === 1 ? 'projects.html' : `projects-${pg}.html`;
    write(rel, page({
      title: `Projects - Page ${pg} | Shandong Galaxy`,
      description: `Explore modular container house and capsule projects by Shandong Galaxy. Page ${pg} of ${pages}.`,
      keywords: 'modular building projects, container house projects, space capsule resort, Shandong Galaxy',
      canonical: cleanUrl(rel), active: 'projects', body,
    }));
  }
}

/* ============================================================
   NEWS (paginated, 8 per page, newest first)
   ============================================================ */
function buildNews() {
  const PER = 8;
  const pages = Math.ceil(NEWS.length / PER);
  for (let pg = 1; pg <= pages; pg++) {
    const start = (pg - 1) * PER;
    const items = NEWS.slice(start, start + PER);
    let pag = '<div class="pagination">';
    for (let i = 1; i <= pages; i++) {
      const href = i === 1 ? 'news.html' : `news-${i}.html`;
      pag += i === pg ? `<span class="current">${i}</span>` : `<a href="${href}">${i}</a>`;
    }
    pag += '</div>';
    const body = `${crumb('News')}${pageHead('News & Updates', 'Latest news, project updates and company milestones from Shandong Galaxy.')}
    <section class="section"><div class="container">
      <div class="card-grid-4">${items.map(newsCard).join('')}</div>
      ${pag}
    </div></section>`;
    const rel = pg === 1 ? 'news.html' : `news-${pg}.html`;
    write(rel, page({
      title: `News - Page ${pg} | Shandong Galaxy`,
      description: `Latest news and updates from Shandong Galaxy, modular building manufacturer. Page ${pg} of ${pages}.`,
      keywords: 'modular building news, container house industry news, Shandong Galaxy news',
      canonical: cleanUrl(rel), active: 'news', body,
    }));
  }
}

/* ============================================================
   PROJECT DETAILS (one per project)
   ============================================================ */
function buildProjectDetails() {
  PROJECTS.forEach((p, i) => {
    const prev = PROJECTS[i - 1], next = PROJECTS[i + 1];
    const body = `${crumb(`<a href="projects.html">Projects</a><span>/</span>${p.title}`)}
    <article class="section"><div class="container article-layout">
      <div class="article-main">
        <span class="eyebrow">${p.category}</span>
        <h1>${p.title}</h1>
        <div class="article-meta">${p.location}</div>
        <img class="article-hero" src="images/${p.image}" alt="${p.title}" width="900" height="650">
        <div class="article-body">${p.body.map(t => `<p>${t}</p>`).join('')}</div>
        <div class="article-nav">
          ${prev ? `<a href="project-${prev.slug}.html">← Previous Project</a>` : '<span></span>'}
          <a href="projects.html">All Projects</a>
          ${next ? `<a href="project-${next.slug}.html">Next Project →</a>` : '<span></span>'}
        </div>
      </div>
      <aside class="article-aside">
        <div class="aside-card">
          <h3>Project Overview</h3>
          <table class="spec-table"><tbody>${p.facts.map(f => `<tr><th>${f[0]}</th><td>${f[1]}</td></tr>`).join('')}</tbody></table>
          <a href="contact.html" class="btn btn-primary btn-arrow" style="width:100%;margin-top:18px">Start a Similar Project</a>
          <a href="${COMPANY.whatsappLink}" target="_blank" rel="noopener" class="btn btn-outline" style="width:100%;margin-top:10px">Chat on WhatsApp</a>
        </div>
        <div class="aside-card aside-related">
          <h3>More Projects</h3>
          ${PROJECTS.filter(x => x.slug !== p.slug).slice(0, 4).map(x => `<a class="aside-link" href="project-${x.slug}.html">${x.title}</a>`).join('')}
        </div>
      </aside>
    </div></article>
    <section class="cta-band"><div class="container cta-inner">
      <div><h2>Have a Similar Project?</h2><p>Tell us your requirements and get a quote within 24 hours.</p></div>
      <a href="contact.html" class="btn btn-light btn-arrow">Contact Us</a>
    </div></section>`;
    write(`project-${p.slug}.html`, page({
      title: `${p.title} | Shandong Galaxy`,
      description: p.body[0],
      keywords: `${p.category}, ${p.location}, modular building project, container house, Shandong Galaxy`,
      canonical: `project-${p.slug}`, active: 'projects', body,
      extraHead: `<script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Article',
        headline: p.title, image: `https://www.galaxyprefabhouse.com/images/${p.image}`,
        publisher: { '@type': 'Organization', name: COMPANY.shortName },
      })}</script>`,
    }));
  });
}

/* ============================================================
   NEWS DETAILS (one per article)
   ============================================================ */
function buildNewsDetails() {
  NEWS.forEach((n, i) => {
    const prev = NEWS[i - 1], next = NEWS[i + 1];
    const faqs = collectFaqs(n.body);
    const breadcrumbLabel = n.category || 'News & Updates';
    const body = `${crumb(`<a href="news.html">News</a><span>/</span>${n.title}`)}
    <article class="section"><div class="container article-layout">
      <div class="article-main">
        <span class="eyebrow">${breadcrumbLabel}</span>
        <h1>${n.title}</h1>
        <div class="article-meta">${newsDate(n.date)}${n.readTime ? ` · ${n.readTime} read` : ''}</div>
        <img class="article-hero" src="images/${n.image}" alt="${n.heroAlt || n.title}" width="1600" height="1152">
        <div class="article-body">${renderBodyBlocks(n.body)}</div>
        <div class="article-nav">
          ${prev ? `<a href="news-${prev.slug}.html">← Previous Article</a>` : '<span></span>'}
          <a href="news.html">All News</a>
          ${next ? `<a href="news-${next.slug}.html">Next Article →</a>` : '<span></span>'}
        </div>
      </div>
      <aside class="article-aside">
        <div class="aside-card aside-cta">
          <h3>Planning a Project?</h3>
          <p style="font-size:14px;color:var(--ink-2);margin-bottom:16px">Tell us your site and requirements. Our engineers reply within 24 hours.</p>
          <a href="contact.html" class="btn btn-primary btn-arrow" style="width:100%">Get a Free Quote</a>
          <a href="${COMPANY.whatsappLink}" target="_blank" rel="noopener" class="btn btn-outline" style="width:100%;margin-top:10px">Chat on WhatsApp</a>
        </div>
        <div class="aside-card">
          <h3>Related Products</h3>
          ${PRODUCTS.slice(0, 4).map(x => `<a class="aside-link" href="product-${x.slug}.html">${x.name}</a>`).join('')}
        </div>
        <div class="aside-card aside-related">
          <h3>Latest News</h3>
          ${NEWS.filter(x => x.slug !== n.slug).slice(0, 4).map(x => `<a class="aside-link" href="news-${x.slug}.html">${x.title}</a>`).join('')}
        </div>
      </aside>
    </div></article>`;
    const articleSchema = {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: n.title, description: n.excerpt, datePublished: n.date,
      dateModified: n.date, mainEntityOfPage: `https://www.galaxyprefabhouse.com/news-${n.slug}`,
      image: `https://www.galaxyprefabhouse.com/images/${n.image}`,
      author: { '@type': 'Organization', name: COMPANY.name, url: 'https://www.galaxyprefabhouse.com/' },
      publisher: { '@type': 'Organization', name: COMPANY.shortName, logo: { '@type': 'ImageObject', url: 'https://www.galaxyprefabhouse.com/images/logo.webp' } },
      keywords: n.keywords || 'modular building, container house, Shandong Galaxy',
    };
    const faqSchema = faqs.length ? {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question', name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    } : null;
    const extraHead = `<script type="application/ld+json">${JSON.stringify(articleSchema)}</script>`
      + (faqSchema ? `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>` : '');
    write(`news-${n.slug}.html`, page({
      title: `${n.title} | Shandong Galaxy`,
      description: n.excerpt,
      keywords: n.keywords || 'modular building news, container house industry, Shandong Galaxy',
      canonical: `news-${n.slug}`, active: 'news', body, extraHead,
    }));
  });
}

/* ============================================================
   ABOUT
   ============================================================ */
function buildAbout() {
  const body = `${crumb('About us')}${pageHead('About Us', 'Learn about Shandong Galaxy — our story, five production bases and quality certifications.')}
  <section class="section"><div class="container"><div class="about-intro">
    <img src="images/factory.webp" alt="Shandong Galaxy factory" width="1400" height="900">
    <div>
      <span class="eyebrow">Our Story</span>
      <h2>Building Modular Futures Since ${COMPANY.founded}</h2>
      <p>${COMPANY.name} was founded in ${COMPANY.founded} and is headquartered in ${COMPANY.headquarters}. Over the past decade, we have grown from a single workshop into a group with ${COMPANY.employees} employees and five production bases across China.</p>
      <p>We specialize in the design, manufacturing and installation of modular container houses, camps, space capsules, apple cabins and special containers. Our one-stop solution covers everything from structural units to water, electricity, heating and interiors — delivering spaces that are ready to live or work in immediately.</p>
      <p>Today, our products serve construction sites, tourism resorts, emergency facilities and commercial projects. We are committed to quality, innovation and on-time delivery for every client, large or small.</p>
    </div>
  </div></div></section>

  <section class="stats-band"><div class="container"><div class="stats-grid">
    <div class="stat"><strong>${COMPANY.founded}</strong><span>Founded</span></div>
    <div class="stat"><strong>5</strong><span>Production Bases</span></div>
    <div class="stat"><strong>${COMPANY.employees}</strong><span>Employees</span></div>
    <div class="stat"><strong>3</strong><span>Management Systems</span></div>
  </div></div></section>

  <section class="section"><div class="container">
    <div class="section-head"><span class="eyebrow">Our Footprint</span><h2>Five Production Bases</h2><p>Strategically located across China to ensure fast delivery and responsive service for every region.</p></div>
    <div class="base-grid">${BASES.map(b => `<div class="base-card reveal"><img src="images/${b.image}" alt="${b.city} production base" loading="lazy" width="900" height="600"><div class="body"><div class="role">${b.role}</div><h3>${b.city}</h3><p>${b.desc}</p></div></div>`).join('')}</div>
  </div></section>

  <section class="section section-alt"><div class="container">
    <div class="section-head center"><span class="eyebrow">Quality Assurance</span><h2>Three Management Systems & Certificates</h2><p>Our operations meet international standards for quality, environment and occupational health & safety.</p></div>
    <div class="cert-grid">${CERTIFICATES.map(c => `<div class="cert-card reveal"><img src="images/${c.image}" alt="${c.code} certificate" loading="lazy" width="700" height="900"><p>${c.code}</p><span>${c.name}</span></div>`).join('')}</div>
  </div></section>

  <section class="cta-band"><div class="container cta-inner">
    <div><h2>Work With Us</h2><p>Partner with a manufacturer that has the capacity and experience to deliver.</p></div>
    <a href="contact.html" class="btn btn-light btn-arrow">Contact Us</a>
  </div></section>`;
  write('about.html', page({
    title: 'About Us | Shandong Galaxy — 5 Production Bases Since 2016',
    description: COMPANY.description,
    keywords: 'Shandong Galaxy, modular building manufacturer, production bases, ISO 9001, ISO 14001, ISO 45001',
    canonical: 'about', active: 'about', body,
  }));
}

/* ============================================================
   CONTACT
   ============================================================ */
function buildContact() {
  const body = `${crumb('Contact us')}${pageHead('Contact Us', 'Get in touch for quotes, customization and project support. We reply within 24 hours.')}
  <section class="section"><div class="container"><div class="contact-layout">
    <div class="contact-info">
      <h2 style="color:#fff">Let's Build Together</h2>
      <p>We welcome inquiries from distributors, contractors and project owners worldwide. Reach out through any of the channels below.</p>
      <dl class="contact-list">
        <div><dt>Company</dt><dd>${COMPANY.name}</dd></div>
        <div><dt>Email</dt><dd>${emailLink()}</dd></div>
        <div><dt>WhatsApp</dt><dd>${waLink(COMPANY.whatsapp)}</dd></div>
        <div><dt>Phone</dt><dd><a href="tel:${COMPANY.phone.replace(/\s/g,'')}">${COMPANY.phone}</a></dd></div>
        <div><dt>Headquarters</dt><dd>${COMPANY.address}</dd></div>
        <div><dt>Production Bases</dt><dd>Weifang · Foshan · Suzhou · Yili · Hengshui</dd></div>
      </dl>
      <p style="margin-top:24px;color:var(--text-mute)">Prefer chat? ${waLink('Message us on WhatsApp →')}</p>
    </div>
    <div class="form-card">
      <h2>Send an Inquiry</h2><p class="sub">Fill in the form and our team will get back to you shortly.</p>
      <form class="inquiry-form" data-email="${COMPANY.email}">
        <div class="form-grid">
          <div class="field"><label>Your Name <span>*</span></label><input type="text" name="name" placeholder="Full name" required></div>
          <div class="field"><label>Company</label><input type="text" name="company" placeholder="Company name"></div>
          <div class="field"><label>Email <span>*</span></label><input type="email" name="email" placeholder="name@company.com" required></div>
          <div class="field"><label>WhatsApp / Phone</label><input type="tel" name="phone" placeholder="Include country code"></div>
          <div class="field"><label>Product of Interest</label><select name="product"><option value="">Select a product</option>${PRODUCTS.map(p => `<option>${p.name}</option>`).join('')}</select></div>
          <div class="field"><label>Quantity</label><input type="text" name="qty" placeholder="e.g. 20 units"></div>
          <div class="field full"><label>Message <span>*</span></label><textarea name="message" placeholder="Tell us about your project, specifications and timeline…" required></textarea></div>
          <div class="field full"><button type="submit" class="btn btn-primary btn-arrow">Send Inquiry</button></div>
        </div>
        <div class="form-success"></div>
      </form>
    </div>
  </div></div></section>`;
  write('contact.html', page({
    title: 'Contact Us | Shandong Galaxy — Get a Quote for Modular Buildings',
    description: `Contact Shandong Galaxy for container houses, space capsules and one-stop modular building solutions. WhatsApp ${COMPANY.whatsapp}, email ${COMPANY.email}.`,
    keywords: 'contact Shandong Galaxy, container house quote, WhatsApp modular building, modular house supplier',
    canonical: 'contact', active: 'contact', body,
  }));
}

/* ============================================================
   SITEMAP / ROBOTS / FAVICON
   ============================================================ */
// 站内 URL 统一为无扩展名 clean URL（与 Cloudflare Pages 规范化结果一致）
const cleanUrl = file => file === 'index.html' ? '' : file.replace(/\.html$/, '');

function buildSEO() {
  const files = ['index.html', 'products.html', 'projects.html', 'about.html', 'contact.html', 'news.html'];
  PRODUCTS.forEach(p => files.push(`product-${p.slug}.html`));
  PROJECTS.forEach(p => files.push(`project-${p.slug}.html`));
  NEWS.forEach(n => files.push(`news-${n.slug}.html`));
  for (let i = 2; i <= Math.ceil(PROJECTS.length / 9); i++) files.push(`projects-${i}.html`);
  for (let i = 2; i <= Math.ceil(NEWS.length / 8); i++) files.push(`news-${i}.html`);
  const base = 'https://www.galaxyprefabhouse.com/';
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${files.map(f => `  <url><loc>${base}${cleanUrl(f)}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${f === 'index.html' ? '1.0' : '0.7'}</priority></url>`).join('\n')}
</urlset>`;
  write('sitemap.xml', sitemap);
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`);
}

/* ============================================================
   AGENT DISCOVERABILITY: llms.txt + ARD manifest
   ============================================================ */
function buildAgentFiles() {
  const base = 'https://www.galaxyprefabhouse.com';
  // llms.txt：Lighthouse 要求 H1 + Markdown 链接 + 超过 50 字符
  const productLines = PRODUCTS.map(p => `- [${p.name}](${base}/product-${p.slug}): ${p.summary}`).join('\n');
  const llms = `# ${COMPANY.name}

> ${COMPANY.description}

Founded in ${COMPANY.founded}, headquartered in ${COMPANY.headquarters}. ${COMPANY.employees} employees, five production bases across China. We design, manufacture and install container houses, space capsules, apple cabins, outdoor kitchens and one-stop modular building solutions.

## Products
${productLines}

## Key Pages
- [Home](${base}/)
- [All Products](${base}/products)
- [Projects](${base}/projects)
- [About Us](${base}/about)
- [Contact Us](${base}/contact)
- [News](${base}/news)

## Contact
- Email: ${COMPANY.email}
- WhatsApp: ${COMPANY.whatsapp}
- Website: ${base}/
`;
  write('llms.txt', llms);

  // ARD v0.91 manifest：同时发布到 ard.json（新路径）与 ai-catalog.json（Lighthouse 13.5 兼容路径）
  const ard = {
    entries: [
      {
        identifier: 'urn:air:galaxyprefabhouse.com:doc:llms-txt',
        displayName: 'Shandong Galaxy Company & Product Information',
        type: 'text/markdown',
        url: `${base}/llms.txt`,
        description: 'Machine-readable Markdown summary of company profile, product catalog and contact information.',
        capabilities: ['TechnicalDocumentation'],
        representativeQueries: [
          'what modular container products does Shandong Galaxy offer',
          'how to contact Shandong Galaxy for a container house quote'
        ]
      },
      {
        identifier: 'urn:air:galaxyprefabhouse.com:doc:products',
        displayName: 'Shandong Galaxy Product Catalog',
        type: 'text/html',
        url: `${base}/products`,
        description: 'Full catalog of modular container houses, camps, space capsules, apple cabins and the Outdoor Kitchen Series.',
        capabilities: ['ProductCatalog'],
        representativeQueries: [
          'browse container house and space capsule products',
          'find expandable and folding container house specifications'
        ]
      },
      {
        identifier: 'urn:air:galaxyprefabhouse.com:tool:contact',
        displayName: 'Shandong Galaxy Inquiry Form',
        type: 'text/html',
        url: `${base}/contact`,
        description: 'Web form to request a quote for modular buildings and one-stop building solutions.',
        capabilities: ['InquiryForm', 'QuoteRequest'],
        representativeQueries: [
          'request a quote for a modular container house',
          'send an inquiry to Shandong Galaxy sales team'
        ]
      }
    ]
  };
  const json = JSON.stringify(ard, null, 2);
  for (const name of ['ard.json', 'ai-catalog.json']) {
    fs.mkdirSync(path.join(DIST, '.well-known'), { recursive: true });
    fs.writeFileSync(path.join(DIST, '.well-known', name), json, 'utf8');
  }
}

/* ---------- 主流程 ---------- */
console.log('Building site...');
// 尝试清空 dist；若目录被预览服务占用则改为覆盖写入（保证本地开发时构建不中断）
try {
  fs.rmSync(DIST, { recursive: true, force: true });
} catch (e) {
  console.log('  (dist 被占用，改为覆盖写入)');
}
fs.mkdirSync(DIST, { recursive: true });
copyDir(path.join(SRC, 'css'), path.join(DIST, 'css'));
copyDir(path.join(SRC, 'js'), path.join(DIST, 'js'));
copyDir(path.join(SRC, 'images'), path.join(DIST, 'images'));
// CSS 里的背景图也加版本号，避免 who-section 背景被缓存成旧图
for (const f of fs.readdirSync(path.join(DIST, 'css'))) {
  if (!f.endsWith('.css')) continue;
  const p = path.join(DIST, 'css', f);
  let css = fs.readFileSync(p, 'utf8');
  css = css.replace(/url\('\.\.\/images\/([^'"]+)'\)/g, (m, img) => `url('../images/${img}${img.includes('?') ? '&' : '?'}v=${IMG_V}')`);
  fs.writeFileSync(p, css, 'utf8');
}

buildHome();
buildProducts();
buildProductDetails();
buildProjects();
buildProjectDetails();
buildNews();
buildNewsDetails();
buildAbout();
buildContact();
buildSEO();
buildAgentFiles();

const count = fs.readdirSync(DIST).filter(f => f.endsWith('.html')).length;
console.log(`Done. ${count} HTML pages generated in dist/`);
