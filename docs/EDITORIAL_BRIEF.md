# Clash之家 · 编辑与写作规范（内部）

> 适用于 `src/content/` 下全部 Markdown。写作者（人或 AI）动笔前必须读完。

## 1. 本站是什么

- 站名 **Clash之家**，域名 `clashhome.blog`，简体中文，目标搜索引擎 Bing 国内版。
- 定位：**Clash 配置与排错资料站**——字段级配置手册、按报错原文查原因的排错库、规则命中等小工具、各客户端官方地址与维护现状。
- 本站是独立第三方资料站：**不是任何 Clash 客户端的官网，不提供安装包下载或镜像**，只指向项目方 GitHub。
- 作者署名：孟子南（网络连接技术研究爱好者）。站内有推广链接（机场品牌），统一由模板组件处理，**正文里不要写任何推广链接、优惠码、品牌推荐语**。

## 2. 真实性红线（违反即返工）

1. 不虚构：测速、在线率、评分、排名、"实测"、用户评价、使用经历、截图描述、搜索量数字。
2. 不写"我测试了""亲测""实测有效"之类无法举证的第一人称经历。可以写"常见原因是…""可以这样验证…"。
3. **正文不写具体版本号和发布日期**（如 v2.x.x）。版本与日期由页面模板从 GitHub 快照自动显示。
4. 客户端界面文字会随版本变化：描述菜单路径时用"订阅（Profiles）页""设置里的 TUN/虚拟网卡模式开关"这类稳妥说法，并在首次出现处注明"不同版本的文字可能略有差异"。拿不准的按钮名不要编。
5. 配置字段以 mihomo（Clash Meta）内核官方文档 `https://wiki.metacubex.one/config/` 为准。能联网就核对；核对不了且拿不准的字段，不写，或明确标注"以官方文档为准"。
6. 不说"官方推荐""官方认证""最好""第一""永久有效""100% 解决"。
7. 涉及法律：只在合适位置一句话提示"请遵守所在地法律法规与所在网络的使用规定"，不展开教唆内容。
8. 已核实的生态事实（GitHub API，2026-12-16）：
   - `Dreamacro/clash`（原版内核）、`Fndroid/clash_for_windows_pkg`（Clash for Windows）、`Kr328/ClashForAndroid`、`yichengchen/clashX` 四个仓库地址当前返回 404（不存在或已删除）。
   - `zzzgydi/clash-verge`（旧版 Clash Verge）已归档，停在 2023 年。
   - 仍在更新：`MetaCubeX/mihomo`（内核）、`clash-verge-rev/clash-verge-rev`、`mihomo-party-org/clash-party`（原 Mihomo Party，现名 Clash Party）、`chen08209/FlClash`（现跳转到 `concord-net/FlClash`）、`MetaCubeX/ClashMetaForAndroid`、`libnyanpasu/clash-nyanpasu`、`MetaCubeX/ClashX.Meta`、`KaringX/clashmi`（Clash Mi）、`vernesong/OpenClash`、`MetaCubeX/metacubexd`（面板）。
   - `tindy2013/subconverter` 未归档，但最近一次正式发布在 2024 年；`Zephyruso/zashboard`、`blackmatrix7/ios_rule_script` 已归档；`haishanh/yacd` 最近一次发布在 2022 年。
   - Stash、Shadowrocket 是 App Store 上的闭源付费应用，不在 GitHub 快照范围内，只能作一般性描述。

## 3. 文风

- 像一位耐心的工程师在给朋友写说明：先给结论，再给判断方法，再给步骤。短段落，少形容词。
- 每篇开头第一段直接回答标题的问题（50–120 字），不要"随着互联网的发展"式铺垫。
- 排错类按"现象 → 最可能的原因（按概率排序）→ 逐步排查 → 还不行怎么办"组织，每一步都说明"看到什么算正常/不正常"。
- 关键词自然出现即可，禁止堆砌；标题不加年份噱头，不写"最新""终极""史上最全"。
- 术语首次出现给一句解释。中英文之间留空格，字段名、报错原文用行内代码。
- 不用表情符号。不写"总结""结语"式空话小节。

## 4. Markdown 约定

- 正文**不写 H1**（模板输出），从一段导语开始，然后用 `##` / `###`。
- 配置示例用 ```yaml 代码块，必须是能被 YAML 解析的合法片段，缩进 2 空格，敏感值用 `example.com`、`your-password` 占位。
- 表格可用，列数 ≤ 4（移动端可读）。
- 站内链接只能用第 6 节 URL 表里的地址，写成绝对路径并带结尾斜杠，如 `[TUN 字段](/config/tun/)`。每篇正文里自然地放 3–6 个站内链接。
- 站外链接只允许：项目方 GitHub 仓库、`https://wiki.metacubex.one/`、`https://www.clashverge.dev/`。不链接任何下载站、镜像站、订阅转换站、机场。
- 不要放图片。

## 5. Frontmatter（YAML，所有字符串一律用双引号）

```yaml
---
title: "页面 H1，口语化、含主关键词"
seoTitle: "<title> 用，24–34 个汉字，含主关键词，不带站名"
description: "meta description，70–110 个汉字，说清楚这页解决什么问题"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["2–5 个目标查询词，优先取自第 7 节的 Bing 联想词"]
summary: "一句话结论，≤ 70 字，显示在页首的“先说结论”框里"
faq:
  - q: "读者真的会追问的问题"
    a: "2–4 句回答，纯文本，不含 Markdown"
related: ["/errors/xxx/", "/config/dns/"]   # 3–5 个站内 URL
# —— 仅 errors ——
signatures: ["报错原文或关键片段，小写英文/原样中文，用于站内速查匹配，3–8 条"]
category: "订阅 | 配置文件 | 节点与连接 | 系统代理与 TUN | DNS | 启动与端口"   # 六选一
# —— 仅 config ——
order: 1
keys: ["本页讲到的字段名"]
# —— 仅 clients ——
repo: "owner/name"           # 对应 GitHub 快照的键；闭源应用写 ""
kind: "图形客户端 | 内核 | 路由器插件"
platforms: ["Windows", "macOS", "Linux", "Android", "iOS", "OpenWrt"]
status: "active | archived | removed"
---
```

`faq` 每篇 2–4 条。`related` 里的 URL 必须在第 6 节。

## 6. 全站 URL 表（站内链接只能指向这些）

### 汇总页
`/`、`/errors/`、`/config/`、`/guides/`、`/clients/`、`/airports/`、`/tools/`、`/tools/rule-match/`、`/tools/config-builder/`、`/glossary/`、`/faq/`、`/about/`、`/methodology/`、`/disclosure/`

### 排错库 `/errors/{slug}/`
| slug | 主题 |
|---|---|
| subscription-import-failed | 订阅导入失败 / 无法导入订阅 |
| subscription-update-failed | 订阅更新失败（failed to fetch、超时、403） |
| cannot-switch-profile | 无法切换到此配置文件（总入口，按后缀报错分流） |
| yaml-unmarshal-errors | yaml: unmarshal errors / cannot unmarshal |
| unsupport-proxy-type | proxy 0: unsupport proxy type |
| proxy-group-empty | 代理组空白 / 为空 |
| all-nodes-timeout | 节点全部超时 / 延迟测试全部 timeout |
| connected-but-no-internet | 开了代理却连不上网 / 无法上网 |
| google-chatgpt-not-working | 连不上 Google / ChatGPT |
| system-proxy-not-working | 系统代理点不了 / 无法开启 |
| tun-no-internet | TUN 模式无法上网 / 断网 / 无效 |
| service-mode-install-failed | 无法安装服务模式 |
| port-in-use | 端口被占用 / bind: address already in use |
| port-zero | 端口为 0 |
| dns-resolve-failed | dns resolve failed |
| no-internet-after-exit | 退出或卸载 Clash 后无法上网 |
| app-wont-open | 客户端打不开 / 闪退 |
| lan-share-not-working | 局域网共享后其他设备无法上网 |
| log-errors | 日志常见报错解读（i/o timeout、connection refused、EOF、TLS handshake、context deadline exceeded） |

### 配置手册 `/config/{slug}/`
| slug | 主题 |
|---|---|
| structure | 配置文件结构总览：config.yaml 每一段做什么 |
| general | 通用字段：mixed-port、allow-lan、mode、log-level、external-controller 等 |
| proxies | 节点 proxies：协议类型与内核支持 |
| proxy-groups | 代理组：select、url-test、fallback、load-balance |
| proxy-providers | 节点集 proxy-providers |
| rules | 规则 rules：类型、写法与顺序 |
| rule-providers | 规则集 rule-providers |
| dns | DNS：fake-ip、redir-host、nameserver-policy |
| tun | TUN：stack、auto-route、dns-hijack |
| sniffer | 域名嗅探 sniffer |
| override | 覆写：不改订阅也能自定义（Merge / Script） |
| template | 一份带注释的最小配置模板 |

### 指南 `/guides/{slug}/`
| slug | 主题 |
|---|---|
| what-is-clash | Clash 是什么：内核、客户端、订阅三层 |
| how-to-use-clash | Clash 怎么用：第一次使用的完整流程 |
| choose-client | Clash 哪个版本好用：按平台选客户端 |
| clash-official-website | Clash 官网是哪个：各项目的真实地址 |
| rule-global-direct | 规则、全局、直连三种模式的区别 |
| tun-mode | TUN 模式是什么、和系统代理的区别、怎么开 |
| dns-override | DNS 覆写要不要开 |
| subscription-convert | 订阅转换是什么、什么时候需要、有什么风险 |
| keep-custom-rules | 更新订阅时保留自己的规则 / 让指定域名不走代理 |
| lan-sharing | 局域网共享代理：给手机、Switch、电视用 |
| clash-vs-v2rayn | Clash 和 v2rayN 哪个好 |
| free-subscription-risk | 免费订阅 / 免费节点能用吗：风险说明 |
| ios-clash | iPhone 上怎么用 Clash 订阅 |

### 客户端 `/clients/{slug}/`
`clash-verge-rev`、`clash-party`、`flclash`、`clash-meta-for-android`、`clash-mi`、`clashx-meta`、`clash-nyanpasu`、`openclash`、`mihomo`、`clash-for-windows`

### 机场 Clash 订阅资料
`/airports/`（34 家机场的 Clash 订阅方式、协议与内核兼容对照；品牌单页由数据生成，正文不要自行链接到某个品牌）

## 7. Bing 国内版真实联想词（2026-12-16 抓取，节选）

标题和 keywords 优先贴近这些真实查询（无搜索量数据，不得声称"高搜索量"）：

- 订阅：clash订阅导入失败、clash无法导入订阅、clash更新订阅失败、clash订阅失败403、clash订阅失败网络错误、clash verge导入订阅失败、订阅导入失败尝试用clash代理导入、clash更新订阅时保留自己的规则、clash 订阅转换、clash订阅转换 reality、clash免费订阅、clash配置文件免费节点
- 配置文件：clash无法切换到此配置文件、clash无法切换到此配置文件 proxy 0、clash yaml unmarshal errors、clash配置文件格式、clash yaml 模板、clash配置文件生成、clash代理组空白、clash 代理组是什么意思、clash 代理组 类型、clash代理组选什么
- 规则：clash规则配置、clash规则模式怎么设置、clash规则集、clash规则编写、clash规则和全局的区别、clash分流规则、clash全局代理怎么开、clash全局模式无法联网、clash 全局扩展覆写配置、clash verge设置国内不走代理、clash verge 设置指定域名不走代理
- 节点：clash节点全部超时、clash节点全部timeout、clash延迟测试全部超时、clash 延迟测试url、clash超时怎么解决
- 连接：clash连不上网、clash无法上网、clash连不上google、clash连不上chatgpt、clash连不上校园网、clash无法打开、clash无法使用
- 系统代理/TUN：clash系统代理点不了、clash无法开启系统代理、clash系统代理和tun模式的区别、clash tun模式是什么、clash tun模式怎么开、clash tun模式 无法上网、clash tun模式断网、clash tun 热点、clash无法安装服务模式
- DNS：clash dns覆写、clash dns覆写要开吗、clash dns配置、clash dns resolve failed、clash dns污染
- 端口/局域网：clash端口被占用、clash端口为0、clash端口号在哪里看、clash 局域网连接、clash局域网共享代理、clash 局域网 共享 无法 上网、clash 局域网 共享 switch
- 客户端：clash verge rev、clash verge使用教程、clash party、clash party和clash verge、clash meta for android、clash mi、clash mi iphone使用教程、flclash怎么用、clash nyanpasu和 clash verge差别、openclash 配置、mihomo是什么、mihomo内核、clash for windows、clash哪个版本好用、clash和v2ray哪个好、v2rayn和clash verge哪个好用、clash官网是哪个、clash是什么软件、clash怎么用、clash ios

## 8. 篇幅

| 栏目 | 正文汉字数 |
|---|---|
| errors | 900–1600 |
| config | 1300–2400 |
| guides | 1300–2200 |
| clients | 900–1500 |

宁可短而准，不要为了凑字数重复。写完自查：frontmatter 能被 YAML 解析；站内链接都在第 6 节；没有版本号；没有第一人称测试经历。
