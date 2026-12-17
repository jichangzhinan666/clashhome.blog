# MAINTENANCE_PLAN · 长期维护计划

## 1. 日常命令

```
npm run dev        # 本地预览
npm run clients    # 重新抓取客户端 GitHub 快照（会改动 src/data/clients.snapshot.json）
npm run import     # 重新解析品牌资料（需要 source/ 下的原始 MD）
npm run verify     # 构建 → 审计 → 重新生成两份数据型报告
npm run indexnow   # 预览待提交 URL；加 -- --submit 才真正提交
```

改动任何内容后至少运行一次 `npm run verify`，有 FAIL 不发布。

## 2. 周期性任务

| 频率 | 任务 | 做法 | 完成标志 |
|---|---|---|---|
| 每周 | 看 Bing Webmaster Tools | 记录收录、曝光、查询词到 `BING_VALIDATION.md` | 表格多一行 |
| 每两周 | 更新客户端快照 | `npm run clients` 后看输出：有无仓库变成 404、被归档、被改名 | 快照日期更新；状态变化的客户端页正文同步修改 |
| 每月 | 核对 mihomo 官方文档的变更 | 对照 `/config/` 下各页，重点是 dns、tun、sniffer | 有变化的页面更新并改 `updated` |
| 每月 | 品牌资料复核 | 站长逐家在官网核对协议、订阅政策、设备数；更新 `source/` 后 `npm run import` | `brands.json` 的 importedAt 更新 |
| 每季度 | 内容抽查 | 抽 10 篇，按 `EDITORIAL_BRIEF.md` 的红线重读 | 抽查记录写入 `FIX_REPORT.md` |
| 按需 | 新增报错页 | Webmaster Tools 出现本站没有覆盖的报错查询时新增 | 新页面通过审计并进入 sitemap |

## 3. 新增内容的流程

1. 在 `src/content/{errors|config|guides|clients}/` 新建 Markdown，frontmatter 按 `docs/EDITORIAL_BRIEF.md` 第 5 节。
2. 把新 URL 补进 `EDITORIAL_BRIEF.md` 第 6 节的 URL 表，并在至少 3 个相关页面里加上指向它的链接。
3. `npm run verify`，确认没有 FAIL，`URL_KEYWORD_MAP.md` 中出现了新页面。
4. 部署后运行 `npm run indexnow -- --submit`。

不需要改任何代码：路由、sitemap、RSS、栏目页都从内容目录自动生成。

## 4. 修改已有页面的规则

- **没有搜索数据的页面**：可以自由修改。
- **已收录或已有曝光的页面**：修改 Title、H1、URL、canonical 之前，先在 `BING_VALIDATION.md` 记下该页当前的曝光与排名，并确认改动可以回滚。不批量改。
- **不删除已收录的页面**。内容过时时改写，或在页首加注并指向新页面。
- 每次实质性修改都更新 frontmatter 的 `updated`，这会同步到页面、sitemap 与结构化数据。

## 5. 触发即时更新的事件

| 事件 | 需要改的地方 |
|---|---|
| 某个客户端仓库归档、删除或改名 | `npm run clients`；该客户端页正文；`/guides/choose-client/`；`/guides/clash-official-website/` |
| mihomo 新增或废弃字段 | 对应的 `/config/` 页；`/tools/config-builder/` 的生成逻辑 |
| 某品牌停止运营或更换推广链接 | 更新 `source/` 后重新导入；停止运营的品牌从资料库移除 |
| 某品牌的订阅政策变化 | 更新 `source/`；灵动云的条目优先 |
| 站长与某品牌的关系变化 | `src/lib/site.ts` 的 `AFFILIATED_SLUGS` |
| 开启了托管平台的统计功能 | 修改 `/privacy/` 中“没有第三方统计脚本”的表述 |
| 拿到公开联系邮箱 | `/about/` 与 `/methodology/` |

## 6. 不要做的事

- 不为了页面数量给没有协议字段的品牌生成页面。
- 不添加测速、评分、排行榜、用户评价、优惠码。
- 不在正文写版本号或“最新”“亲测”。
- 不绕开 `AffLink.astro` 直接写推广链接。
- 不把 `source/` 提交到公开仓库。
- 不在没有执行检查的情况下把审计状态写成 PASS。
