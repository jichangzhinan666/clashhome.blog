# 技术 SEO 审计

> 由 `scripts/make-docs.mjs` 根据 `reports/audit.json`（2026-12-17T14:42:07.007Z）自动生成。审计脚本：`scripts/audit.mjs`。
> 检查对象：`dist/` 构建产物 90 个页面（可索引 89 个）与 `src/content/` 源文件。

**汇总：PASS 52 · FAIL 0 · WARNING 0 · PENDING 5**

状态含义：PASS 已执行且通过；FAIL 已执行但有问题；WARNING 有潜在风险；PENDING 缺少资料、权限或外部数据，尚未验证。

## A. 页面基础 SEO

执行方法：脚本逐个读取 dist/ 下的 HTML，用正则抽取 title、description、canonical、H1 等并比对。

| 编号 | 检查项 | 状态 | 实际结果 |
|---|---|---|---|
| A01 | 每页有且只有一个 &lt;title> | **PASS** | 90 页均有 title |
| A02 | 可索引页面 title 互不重复 | **PASS** | 89 个 title 全部唯一 |
| A03 | title 长度（≤ 36 个汉字宽度） | **PASS** | 全部在范围内 |
| A04 | 每页有 meta description | **PASS** | 90 页均有 description |
| A05 | 可索引页面 description 互不重复 | **PASS** | 全部唯一 |
| A06 | description 长度（55–125 个汉字宽度） | **PASS** | 全部在范围内 |
| A07 | canonical 存在且等于自身绝对地址 | **PASS** | 全部正确 |
| A08 | 每页恰好一个 H1 | **PASS** | 全部恰好一个 |
| A09 | 可索引页面 H1 互不重复 | **PASS** | 全部唯一 |
| A10 | html lang="zh-CN" | **PASS** | 全部正确 |
| A11 | 标题层级不跳级（H1 后不直接出现 H3 以下） | **PASS** | 无跳级 |
| A12 | viewport 与 charset | **PASS** | 全部存在 |
| A13 | Open Graph 基本标签（title/description/url/image） | **PASS** | 全部存在 |

## B. 结构化数据

执行方法：脚本解析每页的 application/ld+json，统计类型并检查禁用标记。

| 编号 | 检查项 | 状态 | 实际结果 |
|---|---|---|---|
| B01 | JSON-LD 可解析且不含评分/评价标记 | **PASS** | 类型统计 {"AboutPage":1,"BreadcrumbList":88,"Article":33,"CollectionPage":6,"FAQPage":62,"TechArticle":41,"ItemList":5,"DefinedTermSet":1,"WebSite":1,"Organization":1,"WebApplication":2} |
| B02 | 非首页的可索引页面带 BreadcrumbList | **PASS** | 全部带面包屑标记 |

## C. 链接与推广标记

执行方法：脚本抽取每页全部 <a>，站内链接与 dist/ 文件对照，站外链接与白名单及品牌推广域名对照。

| 编号 | 检查项 | 状态 | 实际结果 |
|---|---|---|---|
| C01 | 站内链接全部指向存在的页面 | **PASS** | 检查 5062 条站内链接 |
| C02 | 站内链接统一带结尾斜杠 | **PASS** | 全部带斜杠 |
| C03 | 锚点（#id）在目标页面存在 | **PASS** | 全部存在 |
| C04 | 无孤立页面（每个可索引页面至少有 1 个来自其他页面的入链） | **PASS** | 全部有入链 |
| C05 | 每个可索引页面的入链 ≥ 3 | **PASS** | 全部 ≥ 3 |
| C06 | 推广链接全部带 rel="sponsored nofollow noopener" | **PASS** | 88 条推广链接全部合规 |
| C07 | 推广链接只出现在首页机场区块与 /airports/ 栏目 | **PASS** | 其他页面没有推广链接 |
| C08 | 站外链接只指向白名单域名（GitHub、mihomo 文档、Clash Verge Rev 文档、品牌官网） | **PASS** | 共 204 条站外链接 |
| C09 | 每个推广链接旁有“推广”字样 | **PASS** | 全部带标识 |
| C10 | 含推广链接的页面都链接到披露页 | **PASS** | 全部有披露入口 |

## D. 抓取与索引

执行方法：脚本读取 dist/sitemap.xml、robots.txt、rss.xml 与密钥文件，并与页面清单交叉核对。

| 编号 | 检查项 | 状态 | 实际结果 |
|---|---|---|---|
| D01 | sitemap.xml 中的 URL 全部对应已构建页面 | **PASS** | 89 个 URL |
| D02 | 所有可索引页面都在 sitemap 中 | **PASS** | 无遗漏 |
| D03 | noindex 页面不在 sitemap 中 | **PASS** | 无 |
| D04 | sitemap 每条都有合法 lastmod | **PASS** | 全部合法 |
| D05 | robots.txt 存在、允许抓取并声明 sitemap | **PASS** | 正常 |
| D06 | IndexNow 密钥文件存在且内容与密钥一致 | **PASS** | /b7e41c9a05d84f3e9a6c2d18f07b53ae.txt |
| D07 | RSS 可用（rss.xml 存在且条目数 > 0） | **PASS** | rss.xml 正常 |
| D08 | 核心正文在静态 HTML 中（每个可索引页面 &lt;main> 内汉字 ≥ 300） | **PASS** | 最少 433 字 |
| D09 | 主导航为标准 &lt;a href> 链接 | **PASS** | 全部为标准链接 |

## E. 性能与资源

执行方法：脚本统计文件体积并扫描第三方资源引用。

| 编号 | 检查项 | 状态 | 实际结果 |
|---|---|---|---|
| E01 | 单页 HTML ≤ 120KB | **PASS** | 最大 43KB |
| E02 | 不加载任何第三方脚本、样式、字体、图片、iframe | **PASS** | 无第三方资源请求 |
| E03 | JS/CSS 总体积 | **PASS** | 2 个文件，共 21.2KB |
| E04 | 图片均有 alt（本站正文无位图，仅检查存在的 &lt;img>） | **PASS** | 无缺失 |
| E05 | og.png / favicon.svg / logo-512.png / apple-touch-icon.png 存在 | **PASS** | 全部存在 |

## F. 内容源文件

执行方法：脚本用 YAML 解析器读取 src/content/ 下每个 Markdown 的 frontmatter 与代码块，并做文本规则检查。

| 编号 | 检查项 | 状态 | 实际结果 |
|---|---|---|---|
| F01 | 内容 frontmatter 可解析且必填字段齐全 | **PASS** | 54 个文件 |
| F02 | seoTitle 宽度在 14–31 之间（加站名后不超长） | **PASS** | 全部在范围内 |
| F03 | related 与正文站内链接全部指向存在的页面 | **PASS** | 全部有效 |
| F04 | 正文不含 H1 | **PASS** | 无 |
| F05 | 正文不含具体版本号 | **PASS** | 无 |
| F06 | 不含禁用表述（亲测、实测有效、最好、官方推荐、终极等） | **PASS** | 无 |
| F07 | 不含第一人称测试/使用经历 | **PASS** | 无 |
| F08 | 正文汉字数在栏目范围内 | **PASS** | 全部在范围内 |
| F09 | YAML 示例代码块可被解析（标注为错误示例的除外） | **PASS** | 50 个代码块 |

## G. 品牌数据

执行方法：脚本把 brands.json 的字段与对应品牌页的渲染文本逐项比对。

| 编号 | 检查项 | 状态 | 实际结果 |
|---|---|---|---|
| G01 | 品牌页字段与导入的资料原文一致，推广链接与资料一致 | **PASS** | 34 家品牌，20 个品牌页 |
| G02 | 首页与品牌页面不出现优惠码与内部审核用语 | **PASS** | 无 |
| G03 | 首页与机场栏目不含排行榜、名次与评分 | **PASS** | 无 |
| G05 | README 的站内链接有效，推广链接与资料一致并有推广说明 | **PASS** | 57 条站内链接，5 条推广链接 |
| G04 | 品牌事实是否为当前有效 | **PENDING** | 资料原始日期 2026-12-09，本次未逐家在官网核实价格、协议与订阅政策 |

## H. 需上线后验证

执行方法：未执行：本地无法验证。

| 编号 | 检查项 | 状态 | 实际结果 |
|---|---|---|---|
| H01 | Bing 收录、曝光与排名 | **PENDING** | 站点尚未部署，无 Bing Webmaster Tools 数据 |
| H02 | 线上响应头、HTTPS、状态码与 404 行为 | **PENDING** | 需部署后在真实域名上检查 |
| H03 | IndexNow 提交 | **PENDING** | 需部署并确认密钥文件可访问后，由站长决定是否提交 |
| H04 | Core Web Vitals 实测 | **PENDING** | 需线上环境真实用户数据或 Lighthouse 实测 |

## 本次审计没有覆盖的范围

- 没有用真实浏览器跑 Lighthouse / Core Web Vitals，性能结论仅限“文件体积与第三方资源”这一层。
- 没有验证线上环境：HTTPS、响应头（`public/_headers` 只对支持该文件的托管平台生效）、状态码、404 页面的真实返回码。
- 结构化数据只做了“可解析 + 无评分标记”的检查，没有提交到 Bing 的标记验证工具。
- 审计脚本基于正则抽取，不等同于搜索引擎的渲染结果。
