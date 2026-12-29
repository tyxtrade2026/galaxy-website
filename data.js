/**
 * ============================================================
 *  Shandong Galaxy · 网站内容数据源
 *  ============================================================
 *  这是整个网站唯一的内容源文件。
 *
 *  【如何更新案例 / 新闻】
 *  1. 打开本文件，找到下方 PROJECTS / NEWS 数组
 *  2. 在数组【最前面】插入一条新数据（新内容自动排到首页和列表第一页）
 *  3. 在项目目录运行：npm run build
 *  4. 把生成的 dist 目录内容提交到 GitHub，Cloudflare 自动部署
 *
 *  图片命名规则：src/images/ 下放 WebP 文件，image 字段只写文件名。
 *  占位图可用 npm run images 重新生成（替换为你自己的 WebP 即可）。
 *  ============================================================
 */

/* ---------------- 公司基础信息 ---------------- */
const COMPANY = {
  name: 'Shandong Galaxy New Building Materials Co., Ltd',
  shortName: 'Shandong Galaxy',
  founded: 2016,
  employees: '300+',
  headquarters: 'Changle Development Zone, Weifang, Shandong, China',
  whatsapp: '+8618654722087',
  whatsappLink: 'https://wa.me/8618654722087',
  email: 'sales@galaxyprefabhouse.com',
  phone: '+86 186 5472 2087',
  address: 'Changle Development Zone, Weifang, Shandong, China',
  description: 'Shandong Galaxy New Building Materials Co., Ltd, founded in 2016, is a leading manufacturer of modular container houses, space capsules, apple cabins and outdoor kitchens, providing one-stop modular building solutions with 5 production bases across China.',
};

/* ---------------- 产品（10 项，顺序即展示顺序） ---------------- */
const PRODUCTS = [
  {
    slug: 'camp',
    name: 'Camp',
    tag: 'Mobile Camping Solution',
    image: 'product-camp.webp',
    summary: 'Turnkey modular camps for construction sites, tourism resorts and remote workforce accommodation.',
    detail: 'Our camp solutions integrate container units, utilities and interior fit-outs into a complete, ready-to-use living community. Designed for rapid deployment, they can be installed within days and relocated as your project evolves.',
    specs: [['Structure', 'Steel frame + insulated sandwich panel'], ['Service life', '15–20 years'], ['Customization', 'Layout, color, interior available']],
  },
  {
    slug: 'quick-assembly-container-house',
    name: 'Quick-assembly Container House',
    tag: 'Fast Deployment',
    image: 'product-quick-assembly.webp',
    summary: 'Pre-fabricated container houses that assemble in hours, ideal for emergency housing and fast-track projects.',
    detail: 'Built in the factory and shipped as complete modules, our quick-assembly container houses require only lifting and connection on site. A single unit can be installed in under four hours with minimal foundation work.',
    specs: [['Assembly time', '≤ 4 hours per unit'], ['Structure', 'Galvanized steel frame'], ['Insulation', 'Rock wool / EPS optional']],
  },
  {
    slug: 'packaged-container-house',
    name: 'Packaged Container House',
    tag: 'Space-saving',
    image: 'product-packaged.webp',
    summary: 'Flat-packed container units that reduce shipping volume by up to 75% without compromising strength.',
    detail: 'The packaged container house is designed for economical long-distance transport. All components are flat-packed into a compact bundle and assembled on site with standard tools, making it perfect for overseas projects.',
    specs: [['Volume reduction', 'Up to 75%'], ['Assembly', 'Bolted connection, no welding'], ['Application', 'Dormitory, office, clinic']],
  },
  {
    slug: 'expandable-container-house',
    name: 'Expandable Container House',
    tag: 'More Space',
    image: 'product-expandable.webp',
    gallery: ['product-expandable-2.webp', 'product-expandable-3.webp'],
    summary: 'Container houses that expand on site to double the floor area, delivering spacious living and working areas.',
    detail: 'With fold-out side sections, the expandable container house transforms from a standard shipping size into a double-width living space. It offers the comfort of a permanent building with the mobility of a container.',
    specs: [['Expanded area', 'Up to 2× footprint'], ['Setup time', 'Within one day'], ['Features', 'Full bathroom & kitchen optional']],
  },
  {
    slug: 'folding-container-house',
    name: 'Folding Container House',
    tag: 'Easy Transport',
    image: 'product-folding.webp',
    gallery: ['product-folding-2.webp'],
    summary: 'Foldable container units that collapse flat for transport and open up quickly into comfortable space.',
    detail: 'Our folding container house combines portability and comfort. The entire unit folds into a slim profile for transport, then unfolds and locks into a rigid structure on site — no crane required for small projects.',
    specs: [['Folded height', '≈ 0.4 m'], ['Unfolding', 'Tool-free, 2 workers'], ['Use case', 'Temporary housing, site office']],
  },
  {
    slug: 'special-container',
    name: 'Special Container',
    tag: 'Custom Engineering',
    image: 'product-special.webp',
    summary: 'Purpose-built containers for equipment, storage, laboratories, toilets and other specialized applications.',
    detail: 'We engineer special containers to meet exact operational needs — from power stations and equipment rooms to mobile toilets and laboratories. Every unit is built to spec with the required insulation, ventilation and utilities.',
    specs: [['Types', 'Equipment / storage / toilet / lab'], ['Build', 'Fully customized to spec'], ['Standards', 'ISO / CE options available']],
  },
  {
    slug: 'space-capsule',
    name: 'Space Capsule',
    tag: 'Scenic Accommodation',
    image: 'product-space-capsule.webp',
    summary: 'Futuristic panoramic capsules designed for scenic resorts, glamping sites and unique hospitality experiences.',
    detail: 'The space capsule delivers a striking architectural statement with floor-to-ceiling panoramic glazing and a fully equipped interior. It is a ready-made accommodation unit for tourism operators who want to stand out.',
    specs: [['Structure', 'Steel + aluminum + tempered glass'], ['Interior', 'Bedroom, bathroom, smart controls'], ['Setting', 'Mountain, seaside, forest resorts']],
  },
  {
    slug: 'apple-cabin',
    name: 'Apple Cabin',
    tag: 'Modern Living',
    image: 'product-apple-cabin.webp',
    summary: 'Compact modern cabins with clean lines and panoramic windows, perfect for resorts and backyard offices.',
    detail: 'The apple cabin pairs minimalist design with practical comfort. Its rounded silhouette and large glass facade create a bright, open interior, while the compact footprint allows flexible placement in tight spaces.',
    specs: [['Design', 'Curved modern exterior'], ['Glazing', 'Panoramic front window'], ['Options', 'Solar power, smart home']],
  },
  {
    slug: 'outdoor-kitchen',
    name: 'Outdoor Kitchen',
    tag: 'Outdoor Living Series',
    image: 'product-outdoor-kitchen.webp',
    gallery: ['product-outdoor-kitchen-2.webp', 'product-outdoor-kitchen-3.webp', 'product-outdoor-kitchen-4.webp'],
    summary: 'A factory-integrated outdoor kitchen series combining grilling, food preparation, refrigeration, storage and social space in one weather-ready unit.',
    detail: 'The Outdoor Kitchen Series is designed for courtyards, villas, resorts, campsites and commercial hospitality projects. Each model is manufactured with a durable stainless steel body, integrated lighting, dedicated electrics and plumbing, and a complete cooking layout. Choose from eight configurations, including a compact original model, a wide flagship unit and a space-saving foldable version. Finishes, appliances and accessories can be customized to match your project.',
    specs: [
      ['Series', '8 configurable models'],
      ['Body', 'Stainless steel inner and outer shell'],
      ['Worktop', '304 stainless steel'],
      ['Standard functions', 'Grill, sink, refrigeration, storage, lighting'],
      ['Mobility', 'Adjustable legs + locking casters'],
      ['Customization', 'Size, finish, appliances and accessories'],
    ],
    highlights: [
      { title: 'All-in-One Cooking Station', desc: 'Grilling, washing, food preparation, refrigeration and storage are integrated into one clean, efficient layout.' },
      { title: 'Built for Outdoor Use', desc: 'Weather-resistant construction, sealed cabinet doors and outdoor-rated electrical components support year-round operation.' },
      { title: 'Factory-Integrated Systems', desc: 'Lighting, power distribution, water lines and appliances are installed and tested before delivery.' },
      { title: 'Eight Configurations', desc: 'From a 2.25 m compact unit to a 3.5 m flagship model, plus folding and open-frame options for different sites.' },
      { title: 'Ready to Move', desc: 'Adjustable support legs and locking casters make positioning and relocation straightforward.' },
      { title: 'Custom Finishes', desc: 'Choose stainless steel, mirror stainless steel or decorative metal panel finishes, with optional appliance upgrades.' },
    ],
    variants: [
      { name: 'Export Standard Model', dimensions: '2.85 × 0.73 × 2.28 m', weight: '800 kg', packed: '2.93 × 0.78 × 2.46 m / 900 kg', note: 'Full enclosed layout with upper cabinets, range hood, refrigerator and ambient lighting.' },
      { name: 'Original Model', dimensions: '2.25 × 0.73 × 2.28 m', weight: '650 kg', packed: '2.33 × 0.78 × 2.46 m / 760 kg', note: 'Compact configuration for smaller courtyards and terraces.' },
      { name: 'Flagship Model', dimensions: '3.50 × 0.73 × 2.28 m', weight: '900 kg', packed: '3.58 × 0.78 × 2.46 m / 1,030 kg', note: 'Wide cooking surface with expanded storage and preparation space.' },
      { name: 'Foldable Model', dimensions: '2.80 × 0.96 × 1.15 m', weight: '600 kg', packed: '2.93 × 1.04 × 1.24 m / 680 kg', note: 'Hydraulic folding canopy saves space when closed; motorized wine rack and display optional.' },
      { name: 'Simple Style Model', dimensions: '2.85 × 0.91 × 2.37 m', weight: '600 kg', packed: '2.93 × 1.12 × 2.47 m / 700 kg', note: 'Open-frame design with a removable top for compact packing and easy transport.' },
      { name: 'Domestic Standard Model', dimensions: '2.85 × 0.96 × 2.30 m', weight: '820 kg', packed: '2.93 × 1.04 × 2.50 m / 980 kg', note: 'Enclosed model with lifting rings, full appliance package and premium storage.' },
      { name: 'Mirror Stainless Steel Model', dimensions: '2.85 × 0.96 × 2.30 m', weight: '820 kg', packed: '2.93 × 1.04 × 2.50 m / 980 kg', note: 'Standard configuration with a reflective mirror stainless steel exterior.' },
      { name: 'Metal Carved Panel Model', dimensions: '2.85 × 0.96 × 2.30 m', weight: '820 kg', packed: '2.93 × 1.04 × 2.50 m / 980 kg', note: 'Decorative metal panel body with a Ford-blue glass top panel for a distinctive finish.' },
    ],
    options: [
      'Viewing-window barbecue grill', 'Cast-iron griddle', 'Electric pull-out basket',
      'Pizza oven and griddle', 'Six-burner barbecue grill', 'Side burner',
      'Ceramic barbecue grill', 'Motorized rotisserie', 'Custom dimensions and layouts',
    ],
  },
  {
    slug: 'one-stop-solution',
    name: 'One-stop Modular Building Solution',
    tag: 'Turnkey Service',
    image: 'solution.webp',
    summary: 'From containers and accessories to water, electricity and heating — delivered as a complete, move-in-ready building.',
    detail: 'We do more than supply container houses. Our one-stop solution covers the full scope: container units, structural accessories, water supply and drainage, electrical systems, heating and interior furnishings. The result is a complete space ready to move in or start business the moment it is installed.',
    specs: [['Scope', 'Units + accessories + MEP + interiors'], ['Outcome', 'Move-in / business-ready'], ['Service', 'Design, manufacturing, delivery, install']],
  },
];

/* 首页展示全部实体产品（不含一站式服务），让新产品系列直接露出 */
const HOME_PRODUCTS = PRODUCTS.filter(p => p.slug !== 'one-stop-solution');

/* ---------------- 客户案例（最新放在数组最前面） ----------------
   字段说明：
   - slug: 详情页文件名（project-<slug>.html），新案例请勿重复
   - body: 详情页正文段落数组
   - facts: 详情页项目信息表 [标签, 值]
*/
const PROJECTS = [
  {
    slug: 'middle-east-oilfield-camp',
    title: 'Large Oilfield Worker Camp Delivered to the Middle East',
    location: 'Middle East', image: 'project-1.webp', category: 'Camp Project',
    body: [
      'Shandong Galaxy designed and manufactured a large-scale workforce camp for an oilfield development project in the Middle East. The camp combines dormitory units, dining facilities, administration offices and utility blocks into one integrated, rapidly deployable settlement.',
      'All units were prefabricated in our production bases, shipped in compact packages and assembled on site in a fraction of the time required for conventional construction. Insulated panels and reinforced structures were specified to withstand high temperatures and desert conditions.',
      'The complete solution — from structural units to water, electricity and interior furnishings — was delivered as a single package, allowing the client to move in and start operations immediately.'
    ],
    facts: [['Solution', 'Integrated workforce camp'], ['Application', 'Oilfield accommodation'], ['Key Feature', 'Desert-climate insulation'], ['Delivery', 'Design to installation']]
  },
  {
    slug: 'modular-student-accommodation',
    title: 'Modular Student Accommodation Project',
    location: 'Southeast Asia', image: 'project-2.webp', category: 'Education',
    body: [
      'A fast-track student housing project in Southeast Asia was completed using Shandong Galaxy modular container units. The development provides safe, comfortable and affordable accommodation for students in a compact campus setting.',
      'Each unit is fully fitted with sleeping areas, study space, storage and private sanitation. Units were stacked and linked to create multi-storey blocks, with shared corridors and communal facilities planned for safety and easy supervision.',
      'Because the structures were manufactured off site, disruption to the surrounding campus was minimised and the accommodation was handed over in line with the academic schedule.'
    ],
    facts: [['Solution', 'Multi-storey student housing'], ['Application', 'Education campus'], ['Key Feature', 'Fully fitted units'], ['Delivery', 'Off-site prefabrication']]
  },
  {
    slug: 'container-commercial-street',
    title: 'Container Commercial Street for Tourist Attraction',
    location: 'Yunnan, China', image: 'project-3.webp', category: 'Commercial',
    body: [
      'A tourist destination in Yunnan wanted a distinctive retail area that could be built quickly without heavy construction. Shandong Galaxy supplied a row of modular container units configured as shops, cafés and service kiosks.',
      'The units were finished with a warm façade treatment and large opening windows to blend with the scenic surroundings while creating inviting storefronts. Electrical, water and drainage systems were integrated into every unit before shipping.',
      'The completed commercial street gives visitors a memorable shopping and dining experience, and the modular format lets the operator reconfigure or expand the layout as the attraction grows.'
    ],
    facts: [['Solution', 'Modular retail street'], ['Application', 'Tourism & hospitality'], ['Key Feature', 'Custom façade design'], ['Delivery', 'Turnkey fit-out']]
  },
  {
    slug: 'mongolia-150-unit-camp',
    title: '150-Unit Container House Camp Nears Completion',
    location: 'Mongolia', image: 'project-4.webp', category: 'Camp Project',
    body: [
      'A 150-unit container house camp in Mongolia demonstrates the scalability of the Shandong Galaxy modular system. The project provides complete living accommodation for a workforce operating in a remote, cold-region location.',
      'Every unit was produced to a standardized specification with enhanced thermal insulation, reliable heating and durable finishes suited to harsh winters. Units were transported to site and installed in phases to match the client’s schedule.',
      'The camp includes accommodation blocks, common facilities and supporting infrastructure, all delivered through a single coordinated supply chain.'
    ],
    facts: [['Solution', '150-unit accommodation camp'], ['Application', 'Remote workforce'], ['Key Feature', 'Cold-region insulation'], ['Delivery', 'Phased installation']]
  },
  {
    slug: 'mining-modular-housing',
    title: 'Modular Housing for Mining Operations',
    location: 'Papua New Guinea', image: 'project-5.webp', category: 'Accommodation',
    body: [
      'A mining operator in Papua New Guinea required durable accommodation that could be shipped to a remote site and assembled with minimal local infrastructure. Shandong Galaxy provided a complete modular housing package.',
      'The units are robust, weather-resistant and easy to maintain, with integrated water, power and sanitation systems. Their compact shipping format made transport to the isolated location practical and cost-effective.',
      'The finished housing gives site personnel safe, comfortable living quarters, supporting the client’s operations in a challenging environment.'
    ],
    facts: [['Solution', 'Remote mining housing'], ['Application', 'Mining workforce'], ['Key Feature', 'Weather-resistant build'], ['Delivery', 'Compact shipping']]
  },
  {
    slug: 'seaside-space-capsule-resort',
    title: 'Seaside Space Capsule Glamping Resort',
    location: 'Weihai, Shandong', image: 'project-6.webp', category: 'Space Capsule',
    body: [
      'A seaside resort in Weihai selected Shandong Galaxy space capsules to create a distinctive glamping experience. The futuristic units are positioned to offer guests panoramic views of the coastline.',
      'Each capsule is delivered fully finished, with a comfortable interior, large viewing windows, climate control and private amenities. The units sit lightly on the landscape, reducing site work and preserving the natural setting.',
      'The resort has become a popular destination, showing how modular capsules can create high-impact hospitality spaces with a short construction cycle.'
    ],
    facts: [['Solution', 'Space capsule glamping'], ['Application', 'Coastal resort'], ['Key Feature', 'Panoramic viewing windows'], ['Delivery', 'Fully finished units']]
  },
  {
    slug: 'emergency-relief-housing',
    title: 'Emergency Prefabricated Housing Relief Project',
    location: 'Central Asia', image: 'project-7.webp', category: 'Relief Housing',
    body: [
      'Following a regional emergency in Central Asia, Shandong Galaxy supplied prefabricated housing units to provide rapid shelter for affected families. Speed of delivery and ease of assembly were the top priorities.',
      'The units were manufactured in advance, transported to the site and set up quickly with basic tools. Insulated, weather-tight and Safe interiors offered a dignified temporary living environment while longer-term reconstruction was planned.',
      'The project highlights the role of modular construction in humanitarian response, where time and reliability are critical.'
    ],
    facts: [['Solution', 'Rapid relief shelter'], ['Application', 'Emergency housing'], ['Key Feature', 'Fast on-site assembly'], ['Delivery', 'Pre-manufactured units']]
  },
  {
    slug: 'university-apartment-block',
    title: 'Container House University Apartment Block',
    location: 'Kunming, China', image: 'project-8.webp', category: 'Education',
    body: [
      'A university in Kunming expanded its student capacity with a modular apartment block built from Shandong Galaxy container units. The project delivered comfortable, modern accommodation on a tight timeline.',
      'Units were arranged around shared circulation spaces and fitted with sleeping areas, study desks and private bathrooms. Landscaping and communal areas were integrated to create a pleasant residential environment.',
      'The modular approach allowed the university to add accommodation without the long disruption of conventional construction.'
    ],
    facts: [['Solution', 'Student apartment block'], ['Application', 'University campus'], ['Key Feature', 'Stackable modular design'], ['Delivery', 'Fast-track build']]
  },
  {
    slug: 'apple-cabin-mountain-retreat',
    title: 'Apple Cabin Mountain Retreat',
    location: 'Yili, Xinjiang', image: 'project-9.webp', category: 'Apple Cabin',
    body: [
      'A mountain retreat in Yili used Shandong Galaxy apple cabins to offer visitors a modern, nature-focused place to stay. The clean, rounded design contrasts beautifully with the surrounding landscape.',
      'Each cabin is delivered complete with a comfortable interior, large windows framing the views, and all necessary utilities. The lightweight structure minimises ground disturbance, making it suitable for sensitive natural settings.',
      'The retreat demonstrates how modular cabins can support rural tourism with a limited construction footprint and a fast return on investment.'
    ],
    facts: [['Solution', 'Apple cabin retreat'], ['Application', 'Mountain tourism'], ['Key Feature', 'Low site-impact design'], ['Delivery', 'Move-in ready']]
  },
  {
    slug: 'modular-service-station',
    title: 'Modular Service Station and Retail Kiosks',
    location: 'Guangdong, China', image: 'project-10.webp', category: 'Commercial',
    body: [
      'A commercial development in Guangdong used modular units to create a service station and a cluster of retail kiosks. The flexible format allowed the operator to launch quickly and adapt the space over time.',
      'Each unit was customised with branding, service counters, storage and integrated utilities. The modules can be relocated or reconfigured as demand changes, giving the operator long-term flexibility.',
      'The project shows how modular buildings work not only for accommodation but also for a wide range of commercial applications.'
    ],
    facts: [['Solution', 'Service station & kiosks'], ['Application', 'Commercial retail'], ['Key Feature', 'Reconfigurable layout'], ['Delivery', 'Customised fit-out']]
  },
  {
    slug: 'steel-structure-warehouse-togo',
    title: 'Steel Structure Warehouse and Workshop',
    location: 'Togo, West Africa', image: 'project-11.webp', category: 'Industrial',
    body: [
      'An industrial client in Togo commissioned a steel structure warehouse and workshop from Shandong Galaxy. The facility needed to be spacious, durable and quick to erect in a developing market.',
      'The structure uses prefabricated steel components that are shipped flat-packed and assembled on site with standard equipment. The design allows for future expansion and accommodates heavy-duty use.',
      'The completed facility gives the client modern production and storage capacity, delivered through an efficient, well-coordinated supply chain.'
    ],
    facts: [['Solution', 'Steel structure facility'], ['Application', 'Warehouse & workshop'], ['Key Feature', 'Expandable structure'], ['Delivery', 'Flat-pack components']]
  },
  {
    slug: 'construction-site-camp',
    title: 'Construction Site Office and Dormitory Camp',
    location: 'Hengshui, Hebei', image: 'project-12.webp', category: 'Camp Project',
    body: [
      'A construction contractor in Hengshui required a combined office and dormitory camp for a large infrastructure project. Shandong Galaxy supplied a complete modular settlement that could be set up quickly and relocated when the project moved.',
      'The camp includes site offices, meeting rooms, dormitories, dining facilities and sanitation blocks. Units are connected with walkways and wired for power, data and water from day one.',
      'Because the buildings are relocatable, the client can reuse them on future projects — turning a temporary facility into a long-term asset.'
    ],
    facts: [['Solution', 'Office & dormitory camp'], ['Application', 'Construction site'], ['Key Feature', 'Relocatable units'], ['Delivery', 'Complete settlement']]
  },
];

/* ---------------- 新闻（最新放在数组最前面） ----------------
   字段说明：slug = 详情页文件名（news-<slug>.html）；body = 正文段落数组
*/
const NEWS = [
  {
    slug: 'apple-cabin-vs-space-capsule',
    title: 'Apple Cabin vs Space Capsule: Which Modular Pod Fits Your Project?',
    date: '2026-12-14',
    image: 'article-apple-cabin.webp',
    heroAlt: 'Modern white apple cabin with rounded edges and a large glass front',
    category: "Buyer's Guide",
    readTime: '8 min',
    excerpt: 'A practical side-by-side guide to apple cabins and space capsules — design, space, applications, delivery and cost — to help you choose the right modular pod and request an accurate quote.',
    keywords: 'apple cabin, space capsule, modular pod, capsule house, glamping unit, prefab cabin, Shandong Galaxy',
    body: [
      {
        p: 'Choosing between an apple cabin and a space capsule comes down to three questions: how much space you need, where the unit will sit, and the experience you want to create. Apple cabins are compact, softly rounded cabins built for comfort and fast placement. Space capsules are sleeker, wider and designed to feel like a destination. Both are factory-built, arrive largely finished and can be on site in a fraction of the time of conventional construction. This guide compares them point by point — and shows how to get a precise quote.'
      },
      { h2: 'What Is an Apple Cabin?' },
      {
        p: 'An apple cabin is a prefabricated living unit recognised by its smooth, rounded corners and its distinctive apple-like silhouette. Usually between 18 and 30 square metres, it is built around a light steel frame with insulated wall panels, a moulded shell and large glazed openings. The shape is not just aesthetic: the rounded geometry reduces wind resistance, eliminates sharp corners and gives the interior a softer, more spacious feel.'
      },
      {
        p: 'Inside, an apple cabin is typically a compact studio or one-bedroom layout. A sleeping area, kitchenette, bathroom and sitting zone are standard, with the panoramic front glazing as the focal point. Because the unit is built off site, wiring, plumbing, insulation and finishes are completed in the factory. What arrives on your land is a near-finished room, not a construction project.'
      },
      {
        p: 'Buyers most often use apple cabins as backyard guest rooms, home offices, short-term rental units and roadside hospitality pods. Their smaller footprint makes them easier to transport and easier to permit, and they work on tight sites where a larger structure would not fit.'
      },
      { h2: 'What Is a Space Capsule?' },
      {
        p: 'A space capsule takes its design language from aerospace and modern tourism. It is generally larger and wider than an apple cabin, with an elegant curved body, expansive floor-to-ceiling glass and an optional viewing deck or terrace. Where an apple cabin reads as a cosy room, a space capsule is deliberately designed as an experience — a place guests photograph, share and remember.'
      },
      {
        p: 'The interior of a space capsule is optimised for comfort and views. Typical layouts include a queen bed facing a panoramic window, a lounge, a private bathroom and smart controls for lighting and climate. Many operators add an outdoor platform so guests can take in the landscape. This makes the capsule popular in scenic destinations such as mountains, lakesides, forests and coastal resorts.'
      },
      {
        img: 'article-space-capsule.webp',
        alt: 'Futuristic white space capsule with panoramic glass walls beside a tropical pool',
        caption: 'A space capsule resort unit with panoramic glazing and a private viewing deck.'
      },
      {
        p: 'Because of its size, a space capsule usually requires a wider access route and a crane or forklift for placement. That is a practical consideration, but one that is easily managed when the site is assessed before production — which is exactly what our engineering team does for every inquiry.'
      },
      { h2: 'Apple Cabin vs Space Capsule: A Side-by-Side Comparison' },
      {
        p: 'The two products are built on the same principles of modular manufacturing, but they serve slightly different goals. The comparison below reflects typical configurations; both can be customised.'
      },
      {
        ul: [
          'Footprint and space: apple cabins are usually 18–30 m² and feel intimate and efficient; space capsules are typically 28–45 m² with a more open, lounge-like interior.',
          'Design character: apple cabins are soft, minimal and homely; space capsules are bold, futuristic and photographic.',
          'Glazing and views: both use large windows, but capsules usually offer wider panoramic facades and often a viewing deck.',
          'Best locations: apple cabins suit gardens, offices, small rental plots and compact hospitality sites; capsules suit resorts, scenic viewpoints and premium glamping.',
          'Transport and installation: apple cabins are lighter and fit tighter access; capsules need broader access and lifting equipment.',
          'Investment level: apple cabins are generally the more budget-friendly entry point; capsules command a higher price and often a higher nightly rate.'
        ]
      },
      {
        p: 'Neither option is universally better. The right choice depends on your land, budget and the experience you want to create. A well-chosen unit fits the site rather than fighting it.'
      },
      { h2: 'Applications: Where Each Pod Works Best' },
      {
        p: 'For private buyers, an apple cabin adds living space without a full build — a guest house, studio, home office or parent suite. Hospitality operators use them to add rooms quickly and spread units across a plot with minimal disruption. Because each unit is self-contained, one cabin can be added at a time as demand grows.'
      },
      {
        p: 'Space capsules excel where the setting is part of the product. Resorts use them as signature accommodation, campgrounds to upgrade from tents, and developers to create a distinctive image. The panoramic glass and deck turn the landscape into the main interior feature, which is why capsules often achieve higher occupancy and premium pricing.'
      },
      {
        p: 'Both units also serve specialist needs: remote workforce housing, research stations, disaster relief and modular retail or office pods. Describe the use case and a manufacturer can usually adapt the base design.'
      },
      { h2: 'Quality, Customization and Delivery' },
      {
        p: 'A modular pod is only as good as the structure and finishes inside it. Ask about the steel frame, the insulation, the glazing specification and the waterproofing details — these determine how the unit performs in heat, cold, rain and wind. At Shandong Galaxy, each pod is built around a galvanised steel frame with insulated sandwich panels, double-glazed windows and properly sealed joints, and the same quality system covers our <a href="product-apple-cabin.html">apple cabins</a> and <a href="product-space-capsule.html">space capsules</a>.'
      },
      {
        p: 'Customization usually covers layout, colour, interior finishes, glazing, furniture and branding. Because production happens in the factory, changes are made to the drawings before cutting begins — far cheaper and more reliable than changing a conventional build midway. Lead time depends on quantity and specification, but standard units are typically produced in weeks rather than months.'
      },
      {
        p: 'Delivery is the other major advantage. Units are transported by truck and lifted into position, after which utilities are connected. Compared with site-built construction, this removes most weather risk, reduces on-site labour and keeps disruption to a minimum. A clear site plan and access check before shipping prevent almost all placement problems.'
      },
      { h2: 'How to Choose the Right Unit' },
      {
        p: 'Start with the site. Measure the access road, turning space and allowable footprint, then check local setback and permit rules. Next, decide who will use the unit and for how long — a guest room, a nightly rental or a long-stay residence each favour a different layout. Finally, set a realistic budget covering transport, foundation, lifting and utility connection, not just the unit.'
      },
      {
        p: 'If your site is compact and your priority is a comfortable, cost-effective room, an apple cabin is usually the smarter starting point. If your site has a view worth showcasing and you are building a hospitality product, a space capsule will more than repay the difference through guest appeal. Many buyers eventually use both — capsules as the premium units and apple cabins as the supporting accommodation.'
      },
      {
        p: 'The most reliable way to decide is to turn your own numbers into a quote. A manufacturer who asks about your site, climate, quantity and intended use is giving you a far more useful answer than a generic price list.'
      },
      { h2: 'Why Work Directly With the Manufacturer' },
      {
        p: 'Trading companies add cost and distance between you and the factory. Working directly means you deal with the people who design and build the unit, can request drawing changes and see quality checks before shipment. Shandong Galaxy was founded in 2016, employs over 300 people and runs five production bases across China, so both lines are backed by real capacity.'
      },
      {
        p: 'That relationship also matters after delivery. Spare parts, replacement panels and technical guidance come from the team that built your pod, keeping a property running for years. Whether you need one cabin or a full resort layout, the process starts with a conversation.'
      },
      {
        h2: 'Frequently Asked Questions',
        faqHeading: 'Frequently Asked Questions',
        faq: [
          {
            q: 'What is the difference between an apple cabin and a space capsule?',
            a: 'An apple cabin is a compact, rounded modular cabin focused on comfort and efficient use of space, typically 18–30 m². A space capsule is larger and wider, with panoramic glazing and often a viewing deck, designed as a hospitality experience. Both are factory-built and delivered near-finished.'
          },
          {
            q: 'How long does delivery and installation take?',
            a: 'Standard units are produced within a few weeks, depending on quantity and customization. Shipping time depends on your location. On site, installation usually means placing the unit on a prepared base and connecting utilities — often completed in one to two days.'
          },
          {
            q: 'Can I customize the layout and interior?',
            a: 'Yes. Layout, colour, interior finishes, glazing, furniture and branding can all be adjusted. Because units are built to drawing in the factory, changes should be confirmed before production begins to keep cost and timing predictable.'
          },
          {
            q: 'Are these units suitable for cold or hot climates?',
            a: 'Yes. Insulation, glazing, heating and ventilation are specified for your climate. Tell us your location and we will recommend the right specification.'
          },
          {
            q: 'Do I need a building permit?',
            a: 'Rules vary by country and municipality. Many areas treat these as movable structures, but you should confirm local requirements. We can provide drawings to support your application.'
          },
          {
            q: 'How do I get a price for my project?',
            a: 'Send your quantity, intended use, site location and any layout preferences. Our team will confirm the specification and return a detailed quote, usually within 24 hours.'
          }
        ]
      },
      {
        p: 'Still weighing an apple cabin against a space capsule — or planning a mixed development? Tell us about your site, your timeline and your budget. Our engineers will recommend the right unit, prepare drawings and send a clear quote within 24 hours. <a href="contact.html">Contact Shandong Galaxy</a> today, or message our team on WhatsApp to start the conversation.'
      }
    ]
  },
  {
    slug: 'container-buildings-disaster-recovery',
    title: 'How Container Buildings Support Rapid Recovery After Disasters', date: '2026-11-27', image: 'news-1.webp',
    excerpt: 'Modular container buildings are increasingly used in post-disaster school and healthcare recovery programs.',
    body: [
      'In the aftermath of a disaster, the speed at which safe, functional space can be made available often determines how quickly a community recovers. Modular container buildings are increasingly becoming the structure of choice for emergency schools, clinics and temporary housing.',
      'Because the units are manufactured off site, they can be produced while the site is being prepared and then transported and assembled in a matter of days. This dramatically shortens the period between need and occupation compared with conventional construction.',
      'Modern modular units are far more than basic shelters. With proper insulation, reliable utilities and thoughtful interior planning, they provide comfortable, dignified environments suitable for education, healthcare and residential use.',
      'Shandong Galaxy continues to refine its rapid-deployment building systems, working with partners to deliver practical spaces when they are needed most.'
    ]
  },
  {
    slug: 'building-for-extreme-climates',
    title: 'Building for Extreme Climates: Modular Structures Adapt to Harsh Environments', date: '2026-11-25', image: 'news-2.webp',
    excerpt: 'From desert camps to cold-region housing, modular buildings are engineered for challenging climates.',
    body: [
      'One of the strongest arguments for modular construction is adaptability. The same basic building system can be engineered to perform in a scorching desert or a freezing northern region, simply by adjusting insulation, ventilation and materials.',
      'In hot climates, reflective finishes, enhanced insulation and efficient air conditioning keep interiors comfortable while reducing energy demand. In cold regions, thicker insulated panels, sealed joints and reliable heating systems protect occupants and reduce heat loss.',
      'Structural reinforcements allow units to withstand high winds and heavy snow loads, making modular buildings suitable for remote and exposed locations where conventional construction is difficult.',
      'Shandong Galaxy has delivered projects across a wide range of climates, and its engineering team tailors each solution to the specific environmental conditions of the site.'
    ]
  },
  {
    slug: 'one-stop-integrated-solutions',
    title: 'One-Stop Integrated Building Solutions for Complex Projects', date: '2026-11-18', image: 'news-3.webp',
    excerpt: 'Why more project owners choose a single partner for design, manufacturing, delivery and installation.',
    body: [
      'Complex building projects often involve many suppliers — one for the structure, another for electrical work, another for interiors. Coordinating them is time-consuming and a common source of delay and cost overrun.',
      'A one-stop integrated solution removes much of this friction. By working with a single partner for design, manufacturing, delivery and installation, project owners get a single point of responsibility and a far more predictable outcome.',
      'For modular buildings, this approach is especially effective. Units, structural accessories, water, electricity, heating and interiors can all be specified and fitted in one coordinated program, so the delivered space is ready to use immediately.',
      'Shandong Galaxy provides exactly this integrated service, helping clients move from concept to a move-in-ready building with fewer handoffs and a clearer timeline.'
    ]
  },
  {
    slug: 'container-house-procurement-guide',
    title: 'Container House Procurement Guide for International Buyers', date: '2026-11-10', image: 'news-4.webp',
    excerpt: 'Key factors to evaluate when selecting a reliable Chinese container house supplier.',
    body: [
      'Sourcing container houses from overseas can deliver excellent value, but it pays to evaluate suppliers carefully. A few key checks can make the difference between a smooth project and a costly problem.',
      'First, look at manufacturing capability. A supplier with its own production bases and a substantial workforce can control quality and deliver on schedule, rather than relying on subcontractors.',
      'Second, review certifications and quality systems. Internationally recognised management systems are a strong indicator that a supplier follows consistent, audited processes.',
      'Third, ask about project experience and after-sales support. A supplier that has delivered comparable projects can offer practical advice and stand behind its products after delivery.',
      'Shandong Galaxy welcomes buyers to discuss requirements directly and is happy to share details of its facilities, certifications and completed projects.'
    ]
  },
  {
    slug: 'industry-expo-showcase',
    title: 'Shandong Galaxy Showcases One-stop Solutions at Industry Expo', date: '2026-10-30', image: 'news-5.webp',
    excerpt: 'Visitors explored our container houses, space capsules and modular systems at the exhibition.',
    body: [
      'Shandong Galaxy recently presented its product range and one-stop building solutions at a leading industry exhibition. The booth featured container houses, space capsules, apple cabins and examples of the company’s modular systems.',
      'Visitors from across the construction, tourism and hospitality sectors stopped by to see the products up close and discuss customisation options with the team. The event provided a valuable opportunity to exchange ideas with partners and clients.',
      'Live displays and detailed material samples helped illustrate how modular buildings can be adapted for different applications, from workforce camps to scenic resorts.',
      'The company looks forward to continuing these conversations and turning new connections into successful projects.'
    ]
  },
  {
    slug: 'space-capsule-production-line',
    title: 'New Space Capsule Production Line Put into Operation', date: '2026-10-22', image: 'news-6.webp',
    excerpt: 'Enhanced manufacturing capacity shortens delivery time for scenic accommodation clients.',
    body: [
      'To meet growing demand for distinctive scenic accommodation, Shandong Galaxy has brought a new space capsule production line into operation. The addition increases output capacity and shortens delivery times for clients.',
      'The new line incorporates improved processes for panel fabrication, assembly and interior fitting, supporting both quality and efficiency. It allows the company to handle larger orders and a wider range of custom designs.',
      'Space capsules have become a popular choice for resorts and tourism projects seeking a memorable guest experience with a short construction cycle.',
      'The expanded capacity reinforces Shandong Galaxy’s commitment to reliable delivery and responsive service for partners worldwide.'
    ]
  },
  {
    slug: 'selecting-prefab-suppliers',
    title: 'Practical Tips for Selecting Trustworthy Prefab House Suppliers', date: '2026-10-12', image: 'news-7.webp',
    excerpt: 'A buyer-oriented checklist covering quality control, certifications and project experience.',
    body: [
      'Choosing the right prefab house supplier is the most important decision in any modular building project. A trustworthy partner reduces risk at every stage, from design to installation.',
      'Start with quality control. Ask how units are manufactured, what materials are used and what inspections take place before shipment. Consistent processes are the foundation of a reliable product.',
      'Next, check certifications. Recognised quality, environmental and safety management systems show that a supplier operates to audited standards rather than informal practice.',
      'Finally, review completed projects and seek references. Real project experience is the clearest evidence that a supplier can deliver on its promises.',
      'This buyer-oriented checklist is a useful starting point for anyone evaluating potential partners.'
    ]
  },
  {
    slug: 'foshan-base-expansion',
    title: 'Foshan Base Expansion Boosts Southern China Delivery', date: '2026-09-25', image: 'news-8.webp',
    excerpt: 'The expanded production base improves service speed for customers in South China.',
    body: [
      'Shandong Galaxy has completed an expansion of its production base in Foshan, Guangdong. The upgraded facility increases manufacturing capacity and improves service speed for customers in southern China.',
      'The expansion adds production space, updated equipment and streamlined logistics, allowing the base to handle larger orders and respond more quickly to local demand.',
      'Foshan is one of five strategically located production bases operated by the company, covering key regions across China and supporting fast, responsive delivery nationwide.',
      'The investment reflects Shandong Galaxy’s ongoing commitment to capacity, quality and customer service.'
    ]
  },
];

/* ---------------- 五大生产基地 ---------------- */
const BASES = [
  { city: 'Weifang, Shandong', role: 'Headquarters & Main Production Base', image: 'base-weifang.webp', desc: 'Group headquarters and the largest manufacturing facility, covering container houses and full modular systems.' },
  { city: 'Foshan, Guangdong', role: 'South China Base', image: 'base-foshan.webp', desc: 'Serving South China and export markets with fast response and flexible customization.' },
  { city: 'Suzhou, Jiangsu', role: 'East China Base', image: 'base-suzhou.webp', desc: 'Advanced panel production and precision manufacturing for high-end modular projects.' },
  { city: 'Yili, Xinjiang', role: 'Northwest Base', image: 'base-yili.webp', desc: 'Supporting large-scale camp and tourism projects across Northwestern China.' },
  { city: 'Hengshui, Hebei', role: 'North China Base', image: 'base-hengshui.webp', desc: 'Strategic base for North China workforce accommodation and special container production.' },
];

/* ---------------- 三体系认证 ---------------- */
const CERTIFICATES = [
  { code: 'ISO 9001', name: 'Quality Management System', image: 'cert-iso9001.webp' },
  { code: 'ISO 14001', name: 'Environmental Management System', image: 'cert-iso14001.webp' },
  { code: 'ISO 45001', name: 'Occupational Health & Safety', image: 'cert-iso45001.webp' },
];

/* ---------------- 一站式解决方案要点 ---------------- */
const SOLUTION_POINTS = [
  { icon: 'cube', title: 'Container Units', desc: 'A full range of container houses and special modules as the building blocks.' },
  { icon: 'tool', title: 'Structural Accessories', desc: 'Connectors, frames, stairs, railings and all supporting components.' },
  { icon: 'drop', title: 'Water & Drainage', desc: 'Complete water supply, drainage and sanitary systems installed.' },
  { icon: 'bolt', title: 'Electrical Systems', desc: 'Wiring, lighting, sockets and smart controls, safely integrated.' },
  { icon: 'heat', title: 'Heating & Insulation', desc: 'Climate control and insulation for year-round comfort.' },
  { icon: 'key', title: 'Move-in Ready', desc: 'Delivered fully finished — move in or start business immediately.' },
];

module.exports = {
  COMPANY, PRODUCTS, HOME_PRODUCTS, PROJECTS, NEWS,
  BASES, CERTIFICATES, SOLUTION_POINTS,
};
