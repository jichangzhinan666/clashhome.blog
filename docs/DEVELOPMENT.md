# DEVELOPMENT · 本地开发与文档索引

> 原先写在 README 里的开发说明。README 现在是面向读者的 Clash 内容页，开发相关的内容都在这里和 `CLAUDE.md`。

## 快速开始

```
npm install
npm run dev        # 本地预览
npm run verify     # 构建 + 审计 + 生成数据型报告
```

需要 Node ≥ 22。构建产物在 `dist/`，可部署到任何静态托管（构建命令 `npm run build`，输出目录 `dist`）。

## 站点内容

| 栏目 | 路径 | 说明 |
|---|---|---|
| 排错库 | `/errors/` | 19 类报错与现象，栏目页带本地报错速查 |
| 配置手册 | `/config/` | config.yaml 逐段逐字段，12 页 |
| 指南 | `/guides/` | 概念、上手、模式与订阅，13 篇 |
| 客户端 | `/clients/` | 官方 GitHub 地址与维护现状，10 页 |
| 机场订阅 | `/airports/` | 34 家 Clash 订阅方式对照，20 个品牌页 |
| 工具 | `/tools/` | 规则命中模拟器、配置片段生成器 |

## 文档

| 文件 | 内容 |
|---|---|
| `docs/BLOG_STRATEGY.md` | 定位与发展方向 |
| `docs/KEYWORD_RESEARCH.md` | 关键词研究（含局限说明） |
| `docs/URL_KEYWORD_MAP.md` | URL 与关键词映射（自动生成） |
| `docs/DIFFERENTIATION_REPORT.md` | 与现有站点的差异 |
| `docs/CONTENT_AUDIT.md` | 内容真实性审计 |
| `docs/TECHNICAL_SEO_AUDIT.md` | 技术 SEO 审计（自动生成） |
| `docs/FIX_REPORT.md` | 已修复与待处理事项 |
| `docs/BING_VALIDATION.md` | Bing 验证状态与上线步骤 |
| `docs/MAINTENANCE_PLAN.md` | 维护计划 |
| `docs/EDITORIAL_BRIEF.md` | 写作规范 |
| `docs/research/` | 关键词与搜索结果采样原始记录 |

## README 的维护

- README 是 GitHub 仓库首页，面向读者：只放 Clash 内容和少数几家推荐机场。
- README 里的推广链接必须与 `src/data/brands.json` 的 `affUrl` 完全一致，并保留“推广链接”说明；审计 G05 会检查。
- 换推荐名单时直接改 README 的“Clash 机场推荐”一节，然后运行 `npm run verify`。

## 上线前需要站长处理

见 `docs/FIX_REPORT.md` 的“未修复 / 需要站长处理”。
