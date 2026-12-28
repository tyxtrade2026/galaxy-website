/**
 * 公共 HTML 模板：头部、导航、页脚、卡片等
 */
const { COMPANY, PRODUCTS } = require('../data');

const WA_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C9.44 3 4.1 8.34 4.1 14.94c0 2.1.55 4.15 1.6 5.96L3 29l8.25-2.63a11.9 11.9 0 0 0 4.79 1.01h.01c6.6 0 11.94-5.34 11.94-11.94C27.99 8.34 22.64 3 16.04 3zm0 21.82a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-4.9 1.56 1.6-4.77-.23-.37a9.88 9.88 0 0 1-1.52-5.28c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.02 2.9a9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.92 9.92zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.19 5.06 4.47.71.3 1.26.48 1.69.62.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>';

const NAV_ITEMS = [
  { label: 'Home', href: 'index.html' },
  { label: 'Products', href: 'products.html', mega: true },
  { label: 'Projects', href: 'projects.html' },
  { label: 'About us', href: 'about.html' },
  { label: 'Contact us', href: 'contact.html' },
  { label: 'News', href: 'news.html' },
];

function megaMenu() {
  const regularProducts = PRODUCTS.filter(p => p.slug !== 'one-stop-solution');
  const items = regularProducts.map(p =>
    `<a href="product-${p.slug}.html">${p.name}</a>`
  ).join('');
  const solution = PRODUCTS.find(p => p.slug === 'one-stop-solution');
  return `<div class="mega-menu"><div class="mega-grid">${items}
    <a class="mega-solution" href="product-${solution.slug}.html">${solution.name} →</a>
  </div></div>`;
}

function nav(active) {
  const links = NAV_ITEMS.map(item => {
    const isActive = item.label.toLowerCase().replace(' ', '-') === active || (active === 'product' && item.label === 'Products');
    const caret = item.mega ? ' <span class="caret"></span>' : '';
    const mega = item.mega ? megaMenu() : '';
    return `<li class="${isActive ? 'active' : ''}${item.mega ? ' has-mega' : ''}"><a href="${item.href}">${item.label}${caret}</a>${mega}</li>`;
  }).join('');
  return `<header class="site-header"><div class="header-inner">
    <a href="index.html" class="brand" aria-label="${COMPANY.shortName} home">
      <img src="images/logo.webp" alt="${COMPANY.shortName} logo" width="160" height="44">
      <span class="brand-text"><strong>${COMPANY.name}</strong><span>Modular Building Solutions</span></span>
    </a>
    <button class="menu-toggle" aria-label="Toggle menu"><span></span><span></span><span></span></button>
    <nav><ul class="main-nav">${links}</ul></nav>
    <a class="nav-whatsapp" href="${COMPANY.whatsappLink}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_SVG}<span>WhatsApp: ${COMPANY.whatsapp}</span></a>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container"><div class="footer-top">
    <div class="footer-brand">
      <a href="index.html" class="brand"><img src="images/logo.webp" alt="${COMPANY.shortName} logo" width="150" height="42" style="height:42px"></a>
      <p>${COMPANY.description}</p>
    </div>
    <div class="footer-col"><h4>Products</h4>
      <a href="product-camp.html">Camp</a><a href="product-quick-assembly-container-house.html">Quick-assembly House</a>
      <a href="product-packaged-container-house.html">Packaged House</a><a href="product-expandable-container-house.html">Expandable House</a>
      <a href="product-folding-container-house.html">Folding House</a><a href="product-outdoor-kitchen.html">Outdoor Kitchen</a>
      <a href="product-one-stop-solution.html">One-stop Solution</a>
    </div>
    <div class="footer-col"><h4>Company</h4>
      <a href="about.html">About us</a><a href="projects.html">Projects</a><a href="news.html">News</a><a href="contact.html">Contact us</a>
    </div>
    <div class="footer-col"><h4>Contact</h4>
      <a href="mailto:${COMPANY.email}">${COMPANY.email}</a>
      <a href="${COMPANY.whatsappLink}" target="_blank" rel="noopener">WhatsApp: ${COMPANY.whatsapp}</a>
      <a href="tel:${COMPANY.phone.replace(/\s/g,'')}">${COMPANY.phone}</a>
      <span style="color:var(--text-mute);font-size:13px">${COMPANY.address}</span>
    </div>
  </div><div class="footer-bottom"><span>© <span id="year">2026</span> ${COMPANY.name}. All rights reserved.</span><span>Modular Building Solutions · Since ${COMPANY.founded}</span></div></div></footer>`;
}

function schemaOrg() {
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization',
    name: COMPANY.name, foundingDate: String(COMPANY.founded),
    address: COMPANY.address, email: COMPANY.email,
    telephone: COMPANY.phone, url: 'https://www.galaxyprefabhouse.com/',
    numberOfEmployees: '300',
  };
  return `<script type="application/ld+json">${JSON.stringify(org)}</script>`;
}

function head({ title, description, keywords, canonical, ogImage, extra = '' }) {
  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="keywords" content="${keywords}">
<link rel="canonical" href="https://www.galaxyprefabhouse.com/${canonical}">
<link rel="ard" href="/.well-known/ard.json">
<link rel="ai-catalog" href="/.well-known/ard.json">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="https://www.galaxyprefabhouse.com/images/${ogImage || 'logo.webp'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="images/favicon.webp" type="image/webp">
<link rel="stylesheet" href="css/style.css">
${schemaOrg()}${extra}
</head><body>`;
}

function foot() {
  return `${footer()}
<script src="js/main.js"></script>
</body></html>`;
}

function page({ title, description, keywords, canonical, active, body, ogImage, extraHead }) {
  return head({ title, description, keywords, canonical, ogImage, extra: extraHead || '' })
    + nav(active) + body + foot();
}

function crumb(current) {
  return `<div class="crumb"><div class="container"><a href="index.html">Home</a><span>/</span>${current}</div></div>`;
}

function pageHead(title, desc) {
  return `<section class="page-head"><div class="container"><h1>${title}</h1><p>${desc}</p></div></section>`;
}

module.exports = { page, nav, footer, crumb, pageHead, head, foot };
