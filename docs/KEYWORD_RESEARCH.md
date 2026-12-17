# KEYWORD_RESEARCH · 关键词研究报告

> 研究日期 2026-12-16。原始记录见 `docs/research/bing-2026-12-16.md`。

## 1. 数据来源与局限

| 项目 | 情况 |
|---|---|
| Bing 联想词 | 已采集，39 组种子词（原始记录见上） |
| Bing 搜索结果页前 10 | 已采集 10 个查询 |
| 搜索量、竞争度、点击率 | **没有**。未取得 Bing Keyword Research 或 Webmaster Tools 数据 |
| Bing 国内版真实结果 | **未能确认**。采集环境访问 cn.bing.com 被跳转到 www.bing.com，拿到的是 zh-CN 市场的国际版结果 |

结论：下文所有关键词的状态都是**待验证**。分级只表示“出现在联想词里且与本站定位相符”，不代表搜索量高低。任何“高搜索量”“低竞争”的说法在本项目里都没有依据。

## 2. 核心关键词

| 关键词 | 意图 | 承担页面 | 采样观察 | 状态 |
|---|---|---|---|---|
| clash之家 | 品牌 / 导航 | `/` | 联想词中存在；结果第 2 位是同名站 clash-hub.com，其余为下载站 | 待验证 |
| clash配置文件 | 信息 | `/config/` 与 `/config/structure/` | 前十为 GitHub 仓库与多个教程站，较分散 | 待验证 |
| clash 报错类（无法切换到此配置文件、订阅导入失败、节点全部超时） | 排查 | `/errors/` 下各页 | 前十分散，含 CSDN、issue、单篇博客 | 待验证 |
| clash机场 / clash订阅机场 | 商业调查 | `/airports/` | 前十为机场推荐站与 GitHub 列表，竞争明显 | 待验证 |

“clash”“clash下载”“clash官网”三个头部词**不作为目标**：结果被下载站占满，本站不提供下载，意图不匹配。本站只用 `/guides/clash-official-website/` 与 `/clients/` 回答“官网是哪个”这个澄清型问题。

## 3. 辅助关键词（按主题簇）

| 主题簇 | 代表查询（均来自联想词） | 承担页面 |
|---|---|---|
| 订阅故障 | clash订阅导入失败、clash更新订阅失败、clash订阅失败403、订阅导入失败尝试用clash代理导入 | `/errors/subscription-import-failed/`、`/errors/subscription-update-failed/` |
| 配置文件报错 | clash无法切换到此配置文件、clash yaml unmarshal errors、…proxy 0、clash代理组空白 | `/errors/cannot-switch-profile/` 等 4 页 |
| 节点与连接 | clash节点全部超时、clash延迟测试全部超时、clash连不上网、clash连不上chatgpt | `/errors/all-nodes-timeout/` 等 4 页 |
| 系统代理与 TUN | clash系统代理点不了、clash tun模式 无法上网、clash无法安装服务模式 | `/errors/` 4 页 + `/guides/tun-mode/` + `/config/tun/` |
| DNS | clash dns覆写要开吗、clash dns配置、clash dns resolve failed | `/guides/dns-override/`、`/config/dns/`、`/errors/dns-resolve-failed/` |
| 端口与局域网 | clash端口被占用、clash端口为0、clash局域网共享代理、clash 局域网 共享 switch | `/errors/` 3 页 + `/guides/lan-sharing/` |
| 规则与代理组 | clash规则配置、clash规则和全局的区别、clash 代理组是什么意思、clash规则集 | `/config/rules/`、`/config/proxy-groups/`、`/config/rule-providers/`、`/guides/rule-global-direct/` |
| 覆写 | clash 全局扩展覆写配置、clash更新订阅时保留自己的规则、clash verge 设置指定域名不走代理 | `/config/override/`、`/guides/keep-custom-rules/` |
| 客户端 | clash verge rev使用教程、clash party、flclash怎么用、clash mi使用教程、mihomo是什么、openclash 配置 | `/clients/` 各页 |
| 选择与对比 | clash哪个版本好用、v2rayn和clash verge哪个好用、clash nyanpasu和 clash verge差别 | `/guides/choose-client/`、`/guides/clash-vs-v2rayn/`、`/clients/clash-nyanpasu/` |
| 入门 | clash是什么软件、clash怎么用、clash官网是哪个 | `/guides/` 3 页 |
| 订阅来源 | clash 订阅转换、clash免费订阅、clash配置文件免费节点 | `/guides/subscription-convert/`、`/guides/free-subscription-risk/` |
| 工具 | clash配置文件生成、clash配置文件生成器、clash yaml 模板 | `/tools/config-builder/`、`/config/template/` |

完整的“URL ↔ 关键词”对应见 `docs/URL_KEYWORD_MAP.md`（自动生成）。

## 4. 明确放弃的关键词

| 关键词 | 放弃原因 |
|---|---|
| clash下载、clash下载官网、各平台下载 | 本站不提供安装包；意图是拿文件，本站满足不了 |
| clash for windows 下载 / 汉化 | 项目已停更且仓库不存在；站长的 clash-guide.blog 已覆盖其历史 |
| clash免费节点、clash节点每日更新 | 本站不提供节点；只写一篇风险说明承接“能不能用”的疑问 |
| clash机场推荐 / 排行 | 本站不排名；`/airports/` 的 Title 不使用“推荐”“排行” |
| clash小猫咪、Nextin、Apple ID | 站长的 clashxiaomaomi.blog 已覆盖 |
| clash连不上校园网 | 涉及绕过特定网络的管理策略，不写 |

## 5. 没有按字面判断价值的例子

- “clash无法切换到此配置文件 proxy 0”：字面像一个很窄的词，但它对应的是“内核不支持订阅里的协议”这一整类问题，所以单独成页（`/errors/unsupport-proxy-type/`），并在机场栏目里用“内核要求”一列与之呼应。
- “clash官网”：字面是导航词，实际没有可导航的目标。处理方式是回答“为什么没有”并给出逐项核对的地址，而不是做一个“官网入口”页。
- “clash 全局扩展覆写配置”：这是某个客户端界面上的原文，搜索者要的是“这个框里该写什么”。对应页面按各客户端文档写明了合并语法的差异。

## 6. 上线后要做的验证

1. 在 Bing Webmaster Tools 查看实际带来曝光的查询词，与本表对比，修正映射。
2. 如能使用 Bing Keyword Research，补上搜索量，再决定哪些簇值得扩写。
3. 在中国大陆网络环境下人工复查核心词的 Bing 国内版结果，确认与本次采样的差异。
