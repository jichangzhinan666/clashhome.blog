# BING_VALIDATION · Bing 实际验证状态

> 截至 2026-12-16：**站点尚未部署，没有任何 Bing 侧的真实数据。**本文件如实记录每一项的状态，并列出上线后的操作步骤。

## 1. 当前状态

| # | 项目 | 状态 | 说明 |
|---|---|---|---|
| 1 | 站点部署到 clashhome.blog | PENDING | 本次只完成本地构建（`dist/`），未做任何部署 |
| 2 | Bing Webmaster Tools 添加并验证站点 | PENDING | 需要站长账号。验证码填入 `src/lib/site.ts` 的 `bingVerification` 后重新构建，即输出 `msvalidate.01` 标签 |
| 3 | 提交 sitemap | PENDING | 地址将是 `https://clashhome.blog/sitemap.xml`（本地已生成，89 个 URL） |
| 4 | IndexNow 提交 | PENDING | 密钥文件已随站点生成；`npm run indexnow` 目前只做预览 |
| 5 | 收录数量 | PENDING | 无数据 |
| 6 | 曝光、点击、查询词 | PENDING | 无数据 |
| 7 | 核心词排名 | PENDING | 无数据。本项目不承诺收录、首页或前三 |
| 8 | Bing 国内版结果复查 | PENDING | 本次采样环境被跳转到国际版 |
| 9 | 本地技术检查 | PASS | 见 `docs/TECHNICAL_SEO_AUDIT.md` |

## 2. 上线后的操作顺序

1. **部署**：构建命令 `npm run build`，输出目录 `dist`，Node ≥ 22。任何静态托管均可；`public/_headers` 只在支持该文件的平台（如 Cloudflare Pages、Netlify）生效。`source/` 不会上传，托管平台构建时沿用已提交的 `src/data/brands.json`。
2. **上线自查**（逐条在真实域名上确认）：
   - `https://clashhome.blog/` 返回 200，`http://` 与 `www.` 跳转到规范地址；
   - 不存在的地址返回 **404 状态码**并显示 404 页面（不是 200）；
   - `/robots.txt`、`/sitemap.xml`、`/rss.xml`、`/b7e41c9a05d84f3e9a6c2d18f07b53ae.txt` 可访问；
   - 任取 3 个内页，查看源代码中 canonical 指向自身。
3. **Bing Webmaster Tools**：添加站点 → 选 meta 标签验证 → 把验证码填入 `bingVerification` → 重新构建部署 → 点验证。
4. **提交 sitemap**：在 Webmaster Tools 的 Sitemaps 中提交 `https://clashhome.blog/sitemap.xml`。
5. **IndexNow**：确认第 2 步的密钥文件可访问后，运行 `npm run indexnow -- --submit`。脚本会先校验线上密钥文件，校验不过不会提交。
6. **URL 检查**：用 Webmaster Tools 的 URL Inspection 抽查首页、`/errors/`、`/config/dns/`、`/airports/` 各一次，确认 Bing 抓到的是完整正文。

## 3. 上线后记录在这里的数据

每次检查后追加一行，不要覆盖历史。

| 日期 | 已收录页数 | 曝光 | 点击 | “clash之家”排名 | 曝光最多的 5 个查询词 | 备注 |
|---|---|---|---|---|---|---|
| （未上线） | — | — | — | — | — | — |

## 4. 判断是否需要调整的依据

- 收录数长期明显少于 89：先查抓取错误和被排除的原因，不要靠重复提交解决。
- 有曝光无点击的查询词：检查该页 Title 与描述是否回答了这个词。
- 出现本站没有对应页面的查询词：补写页面，而不是往现有页面塞关键词。
- 已获得曝光或排名的页面：修改 Title、H1、URL、canonical 之前先记录现有数据并保留可回滚的版本。
