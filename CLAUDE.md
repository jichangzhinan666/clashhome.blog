# CLAUDE.md · Clash之家 clashhome.blog

Astro 7 静态站，简体中文，目标搜索引擎 Bing。定位：**Clash 配置与排错资料站**（排错库、配置手册、本地工具、客户端现状、机场 Clash 订阅对照）。不是下载站，不是机场排行榜。战略、审计与维护文档在 `docs/`，写作规范是 `docs/EDITORIAL_BRIEF.md`。

## 必须遵守

- **不虚构**：测速、评分、排名、用户评价、使用经历、搜索量。正文不写版本号；版本与日期只由模板从 `src/data/clients.snapshot.json` 输出。
- **配置字段**以 mihomo 官方文档（wiki.metacubex.one）为准，拿不准就不写或注明以官方文档为准。
- **品牌数据唯一来源**：`source/brands-*.md` → `npm run import` → `src/data/brands.json`（生成文件，不手改）。只用与 Clash 相关的字段；不发布优惠码、测速、营销描述；不计算“最低价”。
- **品牌页**只给有协议字段的品牌生成（`hasDetail`）。不要为了页面数量放开。
- **推广链接**只走 `src/components/AffLink.astro`，只出现在 `/airports/` 和首页底部的“推荐机场”区块（站长 2026-12-17 要求加入首页）。其他栏目的正文不放。关联品牌在 `src/lib/site.ts` 的 `AFFILIATED_SLUGS`。
- **README.md** 是 GitHub 仓库首页，面向读者：只放 Clash 内容和站长指定的少数几家推荐机场（含推广链接与推广说明，站长 2026-12-17 要求）。开发说明在 `docs/DEVELOPMENT.md`。README 的推广链接必须与 `brands.json` 一致，审计 G05 检查。
- **首页“推荐机场”**指本站推广合作的品牌，全部来自 `brands.json`，按资料编号排列；不写名次、评分、测速，区块内必须有推广说明并链接披露页。
- **内容**放在 `src/content/{errors,config,guides,clients}/*.md`，frontmatter 见写作规范第 5 节。新增页面后把 URL 补进规范第 6 节。
- **审计状态**只用 PASS / FAIL / WARNING / PENDING / N/A，没执行的检查不写 PASS。
- 部署、IndexNow 提交、修改推广链接、改已收录页面的 Title / H1 / URL：先得到站长明确同意。
- `source/`、`reports/` 不公开（已在 `.gitignore`）。

## 命令

```
npm run dev        # import → astro dev
npm run build      # import → astro build
npm run audit      # 全站审计 → reports/audit.json（有 FAIL 退出码 1）
npm run docs       # 由审计结果生成 URL_KEYWORD_MAP 与 TECHNICAL_SEO_AUDIT
npm run verify     # build + audit + docs
npm run clients    # 重新抓取 GitHub 快照
npm run indexnow   # 预览；加 -- --submit 才提交（仅部署后）
```

改动后运行 `npm run verify` 并如实报告结果。

## 结构

- `src/lib/site.ts`：站点配置、品牌与快照数据访问。`src/lib/content.ts`：Markdown 加载。`src/lib/routes.ts`：可索引 URL 清单（sitemap 以它为准）。
- `src/pages/[section]/[slug].astro`：四个内容栏目共用的文章模板。`src/pages/airports/`：对照表与品牌页。`src/pages/tools/`：两个本地工具。
- `scripts/`：`import-brands`、`fetch-clients`、`audit`、`make-docs`、`indexnow`、`make-images`。

## 环境注意

- Windows PowerShell 5.1：不要用 `Set-Content` / `Out-File` 写含中文的文件；复杂的 `node -e` 内联脚本容易解析失败，写成 `.mjs` 再运行。
- `MetaCubeX/mihomo` 的 GitHub 接口返回的简介与许可证属于默认分支上的无关项目，已在 `site.ts` 的 `REPO_NOTES` 里人工更正，重新抓取快照后不要去掉。
- Bing 联想词接口对脚本请求返回空响应，关键词采样需在浏览器中人工进行，不要用伪装请求头的方式抓取。
