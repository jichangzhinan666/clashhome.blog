# Clash之家：Clash 配置教程、Clash 订阅与 Clash 报错排查

**Clash之家**（[clashhome.blog](https://clashhome.blog/)）是一个只讲 Clash 的中文资料站：Clash 怎么用、Clash 配置文件怎么写、Clash 订阅怎么导入、Clash 报错怎么解决、Clash 客户端现在该选哪个。

本站是独立的第三方资料站，不是任何 Clash 客户端的官网，也不提供安装包下载。

## Clash 是什么

Clash 是一类基于规则分流的开源代理工具的统称，由三层组成：

- **Clash 内核**：按规则转发流量。目前社区主要使用 mihomo 内核（原 Clash Meta）。
- **Clash 客户端**：给内核配上图形界面，例如 Clash Verge Rev、Clash Party、FlClash。
- **Clash 订阅**：提供节点和规则的配置文件。Clash 本身不带节点。

入门阅读：

- [Clash 是什么软件？内核、客户端、订阅三层讲清楚](https://clashhome.blog/guides/what-is-clash/)
- [Clash 怎么用？第一次使用的完整流程](https://clashhome.blog/guides/how-to-use-clash/)
- [Clash 官网是哪个？各项目的真实发布地址](https://clashhome.blog/guides/clash-official-website/)
- [Clash 规则、全局、直连三种模式有什么区别？](https://clashhome.blog/guides/rule-global-direct/)
- [Clash TUN 模式是什么？和系统代理有什么区别、怎么开](https://clashhome.blog/guides/tun-mode/)

## Clash 客户端怎么选

Clash 没有统一的官网，各客户端的发布地址是各自的 GitHub 仓库。

| Clash 客户端 | 平台 | 说明 |
|---|---|---|
| [Clash Verge Rev](https://clashhome.blog/clients/clash-verge-rev/) | Windows、macOS、Linux | 从导入订阅到开启代理 |
| [Clash Party](https://clashhome.blog/clients/clash-party/) | Windows、macOS、Linux | 原名 Mihomo Party |
| [FlClash](https://clashhome.blog/clients/flclash/) | Android、Windows、macOS、Linux | 手机电脑通用 |
| [Clash Meta for Android](https://clashhome.blog/clients/clash-meta-for-android/) | Android | 安卓上的 Clash |
| [Clash Mi](https://clashhome.blog/clients/clash-mi/) | iOS、macOS、Android、Windows、Linux | 支持 iPhone 的 mihomo 客户端 |
| [ClashX Meta](https://clashhome.blog/clients/clashx-meta/) | macOS | Mac 菜单栏里的 Clash |
| [Clash Nyanpasu](https://clashhome.blog/clients/clash-nyanpasu/) | Windows、macOS、Linux | 与 Clash Verge Rev 的差别 |
| [OpenClash](https://clashhome.blog/clients/openclash/) | OpenWrt | 路由器上的 Clash |
| [mihomo 内核](https://clashhome.blog/clients/mihomo/) | Linux、Windows、macOS | Clash Meta 内核与命令行运行 |
| [Clash for Windows](https://clashhome.blog/clients/clash-for-windows/) | Windows、macOS、Linux | 仓库已不存在，不建议新装 |

各客户端的最新版本与维护状态见 [Clash 客户端现状](https://clashhome.blog/clients/)，不知道选哪个看 [Clash 哪个版本好用？按平台选客户端](https://clashhome.blog/guides/choose-client/)。

## Clash 配置手册

一份 Clash 配置文件（config.yaml），从上到下逐段讲清楚：

- [Clash 配置文件结构总览](https://clashhome.blog/config/structure/)
- [Clash YAML 模板：带逐行注释的最小可用配置](https://clashhome.blog/config/template/)
- [Clash 通用字段：mixed-port、allow-lan、mode、log-level](https://clashhome.blog/config/general/)
- [Clash 节点 proxies 怎么写](https://clashhome.blog/config/proxies/)
- [Clash 代理组：select、url-test、fallback、load-balance 怎么选](https://clashhome.blog/config/proxy-groups/)
- [Clash 规则 rules：类型、写法与匹配顺序](https://clashhome.blog/config/rules/)
- [Clash 规则集 rule-providers](https://clashhome.blog/config/rule-providers/)
- [Clash 节点集 proxy-providers](https://clashhome.blog/config/proxy-providers/)
- [Clash DNS 配置：fake-ip、redir-host 与 nameserver-policy](https://clashhome.blog/config/dns/)
- [Clash TUN 模式配置：stack、auto-route、dns-hijack](https://clashhome.blog/config/tun/)
- [Clash 域名嗅探 sniffer](https://clashhome.blog/config/sniffer/)
- [Clash 覆写：不改订阅文件也能加规则、改 DNS](https://clashhome.blog/config/override/)

配套的两个本地工具（全部在浏览器里计算，不上传）：[Clash 规则命中模拟器](https://clashhome.blog/tools/rule-match/)、[Clash 配置片段生成器](https://clashhome.blog/tools/config-builder/)。

## Clash 常见报错与解决方法

把报错原文贴进 [Clash 排错库](https://clashhome.blog/errors/) 的搜索框，就能找到对应的原因。最常见的几类：

**Clash 订阅问题**

- [Clash 订阅导入失败、无法导入订阅怎么办](https://clashhome.blog/errors/subscription-import-failed/)
- [Clash 订阅更新失败：failed to fetch、超时、403](https://clashhome.blog/errors/subscription-update-failed/)
- [Clash 提示“无法切换到此配置文件”怎么办](https://clashhome.blog/errors/cannot-switch-profile/)
- [Clash 报 proxy 0: unsupport proxy type 怎么解决](https://clashhome.blog/errors/unsupport-proxy-type/)
- [Clash 报 yaml: unmarshal errors 是什么原因](https://clashhome.blog/errors/yaml-unmarshal-errors/)

**Clash 连不上网**

- [Clash 节点全部超时、延迟测试全是 timeout](https://clashhome.blog/errors/all-nodes-timeout/)
- [开了 Clash 却连不上网、无法上网](https://clashhome.blog/errors/connected-but-no-internet/)
- [Clash TUN 模式无法上网、一开就断网](https://clashhome.blog/errors/tun-no-internet/)
- [Clash 系统代理点不了、开了没效果](https://clashhome.blog/errors/system-proxy-not-working/)
- [Clash 其他网站正常，就是连不上 Google / ChatGPT](https://clashhome.blog/errors/google-chatgpt-not-working/)
- [退出或卸载 Clash 后无法上网怎么恢复](https://clashhome.blog/errors/no-internet-after-exit/)

**Clash 客户端与端口**

- [Clash 端口被占用（bind: address already in use）](https://clashhome.blog/errors/port-in-use/)
- [Clash 代理组空白、为空是怎么回事](https://clashhome.blog/errors/proxy-group-empty/)
- [Clash 报 dns resolve failed 是什么原因](https://clashhome.blog/errors/dns-resolve-failed/)
- [Clash 客户端打不开、闪退、双击没反应](https://clashhome.blog/errors/app-wont-open/)
- [Clash 日志常见报错解读：i/o timeout、connection refused、EOF](https://clashhome.blog/errors/log-errors/)

## Clash 订阅相关

- [iPhone 上怎么用 Clash 订阅？iOS 可选的客户端与导入流程](https://clashhome.blog/guides/ios-clash/)
- [Clash 订阅转换是什么？什么时候需要、有什么风险](https://clashhome.blog/guides/subscription-convert/)
- [Clash 更新订阅时怎么保留自己的规则](https://clashhome.blog/guides/keep-custom-rules/)
- [Clash 免费订阅、免费节点能用吗？风险说明](https://clashhome.blog/guides/free-subscription-risk/)
- [Clash 局域网共享代理怎么设置](https://clashhome.blog/guides/lan-sharing/)
- [Clash 和 v2rayN 哪个好？](https://clashhome.blog/guides/clash-vs-v2rayn/)

## Clash 机场推荐

Clash 本身不带节点，需要一份机场订阅才能用。下面是本站推荐的几家可在 Clash 中使用的机场。

> **推广说明**：下表的“官网”是推广链接，通过它注册或购买，本站可能获得佣金。资料由站长提供，本站没有逐家复核，也没有做过测速；排列顺序不是名次。协议与订阅政策可能调整，购买前请以官网和客服的答复为准。

| 机场 | 节点协议 | Clash 内核要求 | 官网（推广链接） |
|---|---|---|---|
| 灵动云 | Shadowsocks | 新旧内核均可解析 | [前往灵动云官网](https://varnexa.lingdongaff.com/#/?code=kvkETGFJ) |
| 暮光加速 | VLESS | 需 mihomo 内核 | [前往暮光加速官网](https://varnexa.twilightaff.com/#/?code=8zm4oNsw) |
| 微风网络 | VLESS | 需 mihomo 内核 | [前往微风网络官网](https://edp01.breezenetaff.com/#/?code=x2GbcDWz) |
| 飞猫云 | Shadowsocks、VLESS | 需 mihomo 内核 | [前往飞猫云官网](https://flycat1.flycatvipaff.cc/#/?code=QUPeSWw3) |
| 大佬云 | VLESS | 需 mihomo 内核 | [前往大佬云官网](https://a01vipaff.dalaoyunaff.com/#/?code=9xplPtHj) |

- 灵动云与本站运营方存在关联，相关介绍不属于第三方独立评测。
- 这些机场默认使用官方客户端登录，Clash 订阅链接一般要购买后向客服申请或索取；灵动云的订阅政策有过变更，以官方当前答复为准。下单前先问清楚。
- 含 VLESS 的订阅必须用 mihomo 内核的 Clash 客户端导入，否则会报 unsupport proxy type。

全部机场的 Clash 订阅获取方式、协议与内核要求，见 [Clash 机场订阅对照](https://clashhome.blog/airports/)；商业关系见 [推广关系披露](https://clashhome.blog/disclosure/)。

## 关于本站

- 配置字段以 mihomo 内核官方文档为依据，客户端的版本与状态取自 GitHub 公开数据。
- 不虚构测速、评分和使用体验，不把推广内容写成测评。
- 使用代理工具请遵守所在地法律法规与所在网络的使用规定。

本仓库是 Clash之家的网站源码，本地开发说明见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)。
