# Shandong Galaxy · B2B 官网

纯英文静态网站，Node.js 构建 + GitHub 托管 + Cloudflare Pages 自动部署。

---

## 一、项目结构

```
galaxy-website/
├── data.js                 ← 【最常改】全站内容都在这里
├── scripts/
│   ├── build.js            ← 构建脚本（生成静态页）
│   ├── templates.js        ← 公共导航/页脚/SEO 模板
│   └── generate-images.js  ← 生成占位图
├── src/
│   ├── css/style.css       ← 样式（深色亮蓝主题）
│   ├── js/main.js          ← 交互脚本
│   └── images/             ← 图片（WebP 格式）
├── dist/                   ← 构建输出（部署这个目录）
├── .github/workflows/      ← 自动部署配置
└── wrangler.toml           ← Cloudflare 配置
```

---

## 二、日常更新（重点）

### 1. 添加新案例 / 新新闻（你后续主要做这个）

打开 `data.js`：

- **加案例**：找到 `PROJECTS` 数组，把新案例写在**数组最前面**（这样自动排到首页和案例列表第一页，并自动生成详情页）：
```js
const PROJECTS = [
  {                                          // ← 新增的放这里
    slug: 'my-new-project',                  // 详情页文件名 project-my-new-project.html（英文小写+连字符，勿重复）
    title: 'New Project Title',
    location: 'City, Country', image: 'project-13.webp', category: 'Camp',
    body: ['第一段正文…', '第二段正文…'],      // 详情页正文
    facts: [['Solution','Camp'], ['Application','Accommodation']],  // 详情页项目信息表
  },
  { title: 'Large Oilfield Worker Camp...', ... },
];
```
> 案例列表每页 9 个，超过 9 个会自动生成第 2 页、第 3 页……无需手动分页。每个案例都会自动生成可点击的详情页 `project-<slug>.html`。

- **加新闻**：找到 `NEWS` 数组，同样把新新闻放最前面（自动生成详情页）：
```js
const NEWS = [
  {                                          // ← 新增的放这里
    slug: 'my-new-news', title: 'Newest News Title',
    date: '2026-11-25', image: 'news-9.webp', excerpt: 'Short summary.',
    body: ['第一段正文…', '第二段正文…'],
  },
  ...
];
```
> 每条新闻自动生成详情页 `news-<slug>.html`。如果只想快速上一条、暂不写正文，可省略 `body` 字段（页面会显示空白正文），建议还是填上。

### 2. 替换图片

- 图片统一放 `src/images/`，**必须是 WebP 格式**。
- 文件名要和 `data.js` 里 `image` 字段一致。
- 直接用你的真实照片覆盖同名文件即可（如 `product-camp.webp`、`project-1.webp`）。
- 没有 WebP 的话，可以用 sharp 转换：`npx sharp-cli -i photo.jpg -o photo.webp webp`（或让我帮你转）。

### 3. 改公司信息 / 邮箱 / WhatsApp

都在 `data.js` 顶部的 `COMPANY` 对象里，改一处全站生效。

---

## 三、构建与本地预览

```bash
npm install          # 首次安装依赖
npm run build        # 生成 dist/ 静态文件（42 张图片已全部为真实图）
node scripts/serve.js 3000   # 本地预览 http://localhost:3000（推荐，禁缓存、并发稳定）
```

> 备用：`npm run preview`（用 npx serve，首次会下载依赖）。推荐用上面的 `serve.js`，无额外依赖。

每次改完 `data.js` 或图片，都要重新 `npm run build`。

> 🖼️ **图片来源**：42 张图片已全部替换为真实图，生成脚本 `scripts/generate-from-uploads.js`（可重跑）。若需重做：`node scripts/generate-from-uploads.js && npm run build`。

> 💡 **图片缓存说明**：构建脚本会自动给所有图片引用加上版本号（`?v=...`，取图片最后修改时间）。所以替换图片后只要重新构建，浏览器就会强制加载新图，无需手动清缓存。若本地预览仍显示旧图，按 `Ctrl + F5` 强制刷新一次即可。

---

## 四、部署到 Cloudflare Pages（一次性配置）

**方式 A：Cloudflare Dashboard 连接 GitHub（推荐，最简单）**
1. 把项目 push 到 GitHub 仓库
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
3. 选择仓库，构建配置：
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `20`
4. 保存后每次 push 到 main 分支自动部署

**方式 B：GitHub Actions（本仓库已配置好）**
1. GitHub 仓库 → Settings → Secrets and variables → Actions，添加：
   - `CLOUDFLARE_API_TOKEN`（Cloudflare API Token，需 Pages:Edit 权限）
   - `CLOUDFLARE_ACCOUNT_ID`（Cloudflare 账户 ID）
2. 之后 push 到 main 会自动触发部署

---

## 五、上线前必做的替换

| 项目 | 当前状态 | 操作 |
|---|---|---|
| 域名 | `galaxyprefabhouse.com`（已写入，暂未购买） | 购买域名后在 Cloudflare 绑定，网站代码无需改动 |
| 企业邮箱 | `sales@galaxyprefabhouse.com`（已写入，暂未开通） | 开通邮箱后即可正常收信，网站代码无需改动 |
| 占位图片 | 白底蓝色占位图（WebP） | 用真实产品/工厂/案例/新闻/证书照片覆盖同名 WebP |
| 询盘表单 | ✅ 已接入 mailto 直邮（提交后打开访客邮件客户端，预填内容发到企业邮箱） | 如需网页直传体验，可升级 Formspree / Web3Forms |

---

## 六、SEO / AEO / GEO 已内置

- 每页独立 title / description / keywords / canonical
- Open Graph / Twitter Card
- Organization 结构化数据（JSON-LD），产品页含 Product 结构化数据
- sitemap.xml + robots.txt（构建时自动生成）
- 语义化 HTML、图片 alt、lazy loading、WebP 格式
- 全站内链、面包屑、WhatsApp/邮箱/电话均为可点击跳转链接
