# URL 与关键词映射

> 由 `scripts/make-docs.mjs` 根据 2026-12-17 的构建结果自动生成，共 89 个可索引 URL。
> “目标查询词”取自 Bing 联想词采样（见 `docs/research/bing-2026-12-16.md`）与各页 frontmatter 的 keywords。**全部没有搜索量数据，均为待验证关键词**，上线后以 Bing Webmaster Tools 的实际查询词为准。

## 各类页面承担的搜索意图

| 页面类型 | 承担的意图 | 说明 |
|---|---|---|
| 首页 | 品牌词导航 | 只争取“clash之家”及其变体；不与内页抢具体问题词 |
| 栏目页 | 宽泛的入口词 | “clash 报错”“clash配置文件”“clash客户端”这类没有具体问题的查询 |
| 排错文章 | 问题排查 | 一页只对应一类报错原文或现象，标题直接复述报错 |
| 手册文章 | 信息查询 | 一页只讲配置文件的一段，承接“xx 是什么意思 / 怎么写” |
| 指南文章 | 概念与上手 | 承接“是什么 / 怎么用 / 哪个好 / 要不要开”类问题 |
| 客户端页 | 导航 + 教程 | 承接“客户端名 + 使用教程 / 官网 / 是什么” |
| 机场对照页 | 商业调查 | 承接“clash机场”“clash订阅购买”，只提供事实对照 |
| 品牌页 | 品牌词 | 承接“品牌名 + clash / 订阅” |
| 工具页 | 工具 | 承接“生成 / 测试”类查询 |

## 映射表

| URL | 页面类型 | 搜索意图 | 目标查询词（待验证） | Title | 正文汉字 |
|---|---|---|---|---|---|
| `/` | 首页 | 导航型 + 品牌词 | clash之家、clash 之家、clashhome；辅助：clash 配置、clash 报错、clash 教程 | Clash之家 - Clash 配置手册、报错速查与客户端教程 | 3619 |
| `/errors/` | 栏目页 / 工具 | 问题排查（入口） | clash 报错、clash 无法使用、clash无法上网 | Clash 报错速查：按报错原文找原因和解决办法 - Clash之家 | 1747 |
| `/config/` | 栏目页 | 信息查询（入口） | clash配置文件、clash配置文件格式、clash配置教程 | Clash 配置文件手册：config.yaml 逐字段讲解 - Clash之家 | 1256 |
| `/guides/` | 栏目页 | 信息查询（入口） | clash教程、clash使用教程 | Clash 使用教程与指南：从是什么到怎么用 - Clash之家 | 1525 |
| `/clients/` | 栏目页 / 数据表 | 导航型（找官方地址） | clash客户端、clash客户端大全、clash下载github、clash官网github | Clash 客户端大全：官方地址、维护状态与最新版本 - Clash之家 | 895 |
| `/airports/` | 专题页 / 数据表 | 商业调查 | clash机场、clash订阅机场、clash机场订阅、clash订阅购买、clash节点购买注意事项 | Clash 机场订阅对照：34 家订阅获取方式、协议与内核要求 - Clash之家 | 2761 |
| `/tools/` | 栏目页 | 工具 | clash 工具、clash 在线工具 | Clash 在线工具：规则测试、配置生成与报错速查 - Clash之家 | 433 |
| `/tools/rule-match/` | 工具页 | 工具 | clash规则测试、clash规则设置、clash分流规则 | Clash 规则命中模拟器：测试域名会走哪条规则 - Clash之家 | 1055 |
| `/tools/config-builder/` | 工具页 | 工具 | clash配置文件生成、clash配置文件生成器、clash yaml文件生成 | Clash 配置文件生成器：DNS、TUN、端口与规则片段 - Clash之家 | 1040 |
| `/glossary/` | 专题页 | 信息查询 | clash 代理组是什么意思、clash系统代理是什么意思、clash是什么模式 | Clash 术语表：代理组、规则、TUN、fake-ip 是什么意思 - Clash之家 | 1754 |
| `/faq/` | 专题页 | 信息查询 | clash常见问题、clash怎么用、clash是什么 | Clash 常见问题：新手最常问的 18 个问题 - Clash之家 | 1313 |
| `/about/` | 信任页 | 品牌 / E-E-A-T | 孟子南、clash之家 作者 | 关于 Clash之家与作者孟子南 - Clash之家 | 1022 |
| `/methodology/` | 信任页 | 品牌 / E-E-A-T | — | 资料来源与方法：数据从哪来、哪些没有核实 - Clash之家 | 1036 |
| `/disclosure/` | 信任页 | 品牌 / E-E-A-T | — | 推广关系披露：推广链接、关联品牌与内容边界 - Clash之家 | 756 |
| `/privacy/` | 信任页 | 合规 | — | 隐私说明：本站收集什么、不收集什么 - Clash之家 | 472 |
| `/errors/all-nodes-timeout/` | 文章页 · 排错 | 问题排查 | clash节点全部超时、clash节点全部timeout、clash延迟测试全部超时、clash 延迟测试url、clash超时怎么解决 | Clash 节点全部超时怎么办：延迟测试全是超时的原因与排查顺序 - Clash之家 | 1789 |
| `/errors/app-wont-open/` | 文章页 · 排错 | 问题排查 | clash无法打开、clash无法使用 | Clash 打不开、闪退或双击没反应：先看托盘再看日志的排查顺序 - Clash之家 | 2076 |
| `/errors/cannot-switch-profile/` | 文章页 · 排错 | 问题排查 | clash无法切换到此配置文件、clash无法切换到此配置文件 proxy 0、could not switch to this profile | Clash 无法切换到此配置文件怎么办：按报错后半句查找真正原因 - Clash之家 | 1745 |
| `/errors/connected-but-no-internet/` | 文章页 · 排错 | 问题排查 | clash连不上网、clash无法上网、clash无法使用、clash全局模式无法联网 | Clash 连不上网怎么办：开了代理却无法上网时的七步排查顺序 - Clash之家 | 1867 |
| `/errors/dns-resolve-failed/` | 文章页 · 排错 | 问题排查 | clash dns resolve failed、clash dns配置、clash dns覆写、clash dns污染 | Clash dns resolve failed 报错的原因与 DNS 配置修复方法 - Clash之家 | 1712 |
| `/errors/google-chatgpt-not-working/` | 文章页 · 排错 | 问题排查 | clash连不上google、clash连不上chatgpt、clash dns污染、clash规则模式怎么设置 | Clash 连不上 Google、ChatGPT 的原因与排查方法 - Clash之家 | 2057 |
| `/errors/lan-share-not-working/` | 文章页 · 排错 | 问题排查 | clash 局域网 共享 无法 上网、clash局域网共享代理、clash 局域网连接、clash 局域网 共享 switch | Clash 局域网共享无法上网：allow-lan、防火墙与 IP 端口排查 - Clash之家 | 2032 |
| `/errors/log-errors/` | 文章页 · 排错 | 问题排查 | clash i/o timeout、clash connection refused、clash context deadline exceeded、clash日志报错、clash超时怎么解决 | Clash 日志报错解读：i/o timeout、EOF 是什么意思 - Clash之家 | 1841 |
| `/errors/no-internet-after-exit/` | 文章页 · 排错 | 问题排查 | clash无法上网、clash连不上网、clash无法使用、clash系统代理点不了 | 退出或卸载 Clash 后无法上网：关闭残留系统代理的恢复步骤 - Clash之家 | 1840 |
| `/errors/port-in-use/` | 文章页 · 排错 | 问题排查 | clash端口被占用、clash端口为0、clash端口号在哪里看 | Clash 端口被占用怎么办：查出占用进程或更换 mixed-port - Clash之家 | 1699 |
| `/errors/port-zero/` | 文章页 · 排错 | 问题排查 | clash端口为0、clash端口号在哪里看、clash端口被占用 | Clash 端口为 0 的原因与修复方法，以及端口号在哪里看 - Clash之家 | 1755 |
| `/errors/proxy-group-empty/` | 文章页 · 排错 | 问题排查 | clash代理组空白、clash代理组为空、use or proxies missing、clash 代理组是什么意思 | Clash 代理组空白怎么办：代理组为空的四种常见原因与排查方法 - Clash之家 | 1769 |
| `/errors/service-mode-install-failed/` | 文章页 · 排错 | 问题排查 | clash无法安装服务模式、clash tun模式怎么开、clash tun模式是什么 | Clash 无法安装服务模式：原因、确认方法与替代做法 - Clash之家 | 1989 |
| `/errors/subscription-import-failed/` | 文章页 · 排错 | 问题排查 | clash订阅导入失败、clash无法导入订阅、clash verge导入订阅失败、订阅导入失败尝试用clash代理导入 | Clash 订阅导入失败怎么办：无法导入订阅的四类原因与排查顺序 - Clash之家 | 2275 |
| `/errors/subscription-update-failed/` | 文章页 · 排错 | 问题排查 | clash更新订阅失败、clash订阅失败403、clash订阅失败网络错误、clash订阅更新失败 | Clash 更新订阅失败怎么办：超时、403 与网络错误的排查 - Clash之家 | 1994 |
| `/errors/system-proxy-not-working/` | 文章页 · 排错 | 问题排查 | clash系统代理点不了、clash无法开启系统代理、clash系统代理和tun模式的区别 | Clash 系统代理点不了、无法开启或开了没效果的排查方法 - Clash之家 | 2045 |
| `/errors/tun-no-internet/` | 文章页 · 排错 | 问题排查 | clash tun模式 无法上网、clash tun模式断网、clash tun模式怎么开、clash tun 热点 | Clash TUN 模式无法上网、一开就断网或开了无效的原因与排查 - Clash之家 | 1771 |
| `/errors/unsupport-proxy-type/` | 文章页 · 排错 | 问题排查 | clash无法切换到此配置文件 proxy 0、unsupport proxy type、proxy 0: unsupport proxy type: vless、mihomo内核 | Clash unsupport proxy type 原因与解决办法 - Clash之家 | 1672 |
| `/errors/yaml-unmarshal-errors/` | 文章页 · 排错 | 问题排查 | clash yaml unmarshal errors、clash配置文件格式、cannot unmarshal !!str、did not find expected key | Clash yaml unmarshal errors 原因与改法 - Clash之家 | 1786 |
| `/config/dns/` | 文章页 · 手册 | 信息查询（参考手册） | clash dns配置、clash dns污染、clash dns覆写、clash dns resolve failed | Clash DNS 配置详解：fake-ip 原理与防 DNS 污染 - Clash之家 | 2314 |
| `/config/general/` | 文章页 · 手册 | 信息查询（参考手册） | clash配置文件、clash端口号在哪里看、clash 局域网连接、clash规则模式怎么设置 | Clash 配置文件通用字段详解：端口、局域网、模式与控制接口 - Clash之家 | 2184 |
| `/config/override/` | 文章页 · 手册 | 信息查询（参考手册） | clash 全局扩展覆写配置、clash更新订阅时保留自己的规则、clash verge 设置指定域名不走代理、clash dns覆写 | Clash 全局扩展覆写配置用法：更新订阅时保留自己的规则 - Clash之家 | 2445 |
| `/config/proxies/` | 文章页 · 手册 | 信息查询（参考手册） | clash配置文件、clash无法切换到此配置文件 proxy 0、clash订阅转换 reality、mihomo内核 | Clash 节点 proxies 写法：协议类型与内核支持对照 - Clash之家 | 2164 |
| `/config/proxy-groups/` | 文章页 · 手册 | 信息查询（参考手册） | clash 代理组是什么意思、clash 代理组 类型、clash代理组选什么、clash 延迟测试url | Clash 代理组是什么意思：四种类型的区别与怎么选 - Clash之家 | 2293 |
| `/config/proxy-providers/` | 文章页 · 手册 | 信息查询（参考手册） | clash配置文件、clash代理组空白、clash更新订阅失败、clash 延迟测试url | Clash 节点集 proxy-providers 写法与健康检查 - Clash之家 | 2233 |
| `/config/rule-providers/` | 文章页 · 手册 | 信息查询（参考手册） | clash规则集、clash规则配置、clash分流规则、clash规则编写 | Clash 规则集配置：behavior、format 怎么填与引用 - Clash之家 | 2054 |
| `/config/rules/` | 文章页 · 手册 | 信息查询（参考手册） | clash规则配置、clash规则编写、clash分流规则、clash verge 设置指定域名不走代理 | Clash 规则配置与编写：分流规则的类型、写法和匹配顺序 - Clash之家 | 2240 |
| `/config/sniffer/` | 文章页 · 手册 | 信息查询（参考手册） | clash分流规则、clash tun模式配置、clash规则配置、clash dns污染 | Clash 域名嗅探 sniffer：只有 IP 时域名规则不生效 - Clash之家 | 2170 |
| `/config/structure/` | 文章页 · 手册 | 信息查询（参考手册） | clash配置文件、clash配置文件格式、clash yaml 模板 | Clash配置文件格式总览：config.yaml各段作用与请求流程 - Clash之家 | 2302 |
| `/config/template/` | 文章页 · 手册 | 信息查询（参考手册） | clash yaml 模板、clash配置文件模板、clash配置文件格式、clash配置文件生成 | Clash 配置文件模板：带逐行中文注释的最小可用 YAML 示例 - Clash之家 | 2112 |
| `/config/tun/` | 文章页 · 手册 | 信息查询（参考手册） | clash tun模式配置、clash tun模式怎么开、clash tun模式 无法上网、clash tun模式是什么 | Clash TUN 模式配置：协议栈、自动路由与 DNS 劫持 - Clash之家 | 2102 |
| `/guides/choose-client/` | 文章页 · 指南 | 信息查询（概念与上手） | clash哪个版本好用、clash客户端推荐、clash party和clash verge、clash nyanpasu和 clash verge差别、clash verge rev | Clash 哪个版本好用：按平台选客户端与取舍维度说明 - Clash之家 | 2188 |
| `/guides/clash-official-website/` | 文章页 · 指南 | 信息查询（概念与上手） | clash官网、clash官网是哪个、clash官网下载、clash for windows | Clash 官网是哪个：各客户端与内核的真实 GitHub 地址 - Clash之家 | 2237 |
| `/guides/clash-vs-v2rayn/` | 文章页 · 指南 | 信息查询（概念与上手） | clash和v2ray哪个好、v2rayn和clash verge哪个好用 | Clash 和 v2rayN 哪个好用：定位差异、订阅格式与适合人群 - Clash之家 | 2344 |
| `/guides/dns-override/` | 文章页 · 指南 | 信息查询（概念与上手） | clash dns覆写、clash dns覆写要开吗、clash dns配置 | Clash DNS 覆写要开吗：与订阅自带 dns 段的关系和取舍 - Clash之家 | 2220 |
| `/guides/free-subscription-risk/` | 文章页 · 指南 | 信息查询（概念与上手） | clash免费订阅、clash配置文件免费节点 | Clash 免费订阅和免费节点能用吗：风险与配置检查方法 - Clash之家 | 2493 |
| `/guides/how-to-use-clash/` | 文章页 · 指南 | 信息查询（概念与上手） | clash怎么用、clash教程、clash verge使用教程、clash无法使用 | Clash 怎么用：从安装、导入订阅到验证生效的完整教程 - Clash之家 | 2326 |
| `/guides/ios-clash/` | 文章页 · 指南 | 信息查询（概念与上手） | clash ios、clash mi iphone使用教程、clash mi | Clash iOS 怎么用：iPhone 可选客户端与订阅导入流程 - Clash之家 | 2398 |
| `/guides/keep-custom-rules/` | 文章页 · 指南 | 信息查询（概念与上手） | clash更新订阅时保留自己的规则、clash verge设置国内不走代理、clash verge 设置指定域名不走代理、clash规则编写 | Clash 更新订阅时保留自己的规则：设置指定域名不走代理 - Clash之家 | 2334 |
| `/guides/lan-sharing/` | 文章页 · 指南 | 信息查询（概念与上手） | clash 局域网连接、clash局域网共享代理、clash 局域网 共享 switch、clash端口号在哪里看 | Clash 局域网共享代理：手机、Switch、电视的连接设置方法 - Clash之家 | 2509 |
| `/guides/rule-global-direct/` | 文章页 · 指南 | 信息查询（概念与上手） | clash规则和全局的区别、clash全局代理怎么开、clash全局模式无法联网、clash规则模式怎么设置 | Clash 规则和全局的区别：规则、全局、直连三种模式怎么选 - Clash之家 | 2379 |
| `/guides/subscription-convert/` | 文章页 · 指南 | 信息查询（概念与上手） | clash 订阅转换、clash订阅转换 reality | Clash 订阅转换是什么：何时需要、有何风险与替代做法 - Clash之家 | 2222 |
| `/guides/tun-mode/` | 文章页 · 指南 | 信息查询（概念与上手） | clash tun模式是什么、clash系统代理和tun模式的区别、clash tun模式怎么开、clash tun模式 无法上网 | Clash TUN 模式是什么：和系统代理的区别与开启方法 - Clash之家 | 2319 |
| `/guides/what-is-clash/` | 文章页 · 指南 | 信息查询（概念与上手） | clash是什么、clash是什么软件、mihomo是什么、mihomo内核 | Clash 是什么软件：mihomo 内核、客户端与订阅三层关系 - Clash之家 | 2265 |
| `/clients/clash-for-windows/` | 文章页 · 客户端 | 导航型 + 上手教程 | clash for windows、clash for windows官网、cfw、clash for windows 停更 | Clash for Windows 官网还在吗：现状、风险与迁移办法 - Clash之家 | 1826 |
| `/clients/clash-meta-for-android/` | 文章页 · 客户端 | 导航型 + 上手教程 | clash meta for android、clash安卓、clash for android、clash安卓怎么用 | Clash Meta for Android 使用教程：安卓导入订阅 - Clash之家 | 1825 |
| `/clients/clash-mi/` | 文章页 · 客户端 | 导航型 + 上手教程 | clash mi、clash mi使用教程、clash mi iphone使用教程、clash ios | Clash Mi 使用教程：iPhone 与多平台导入订阅的步骤 - Clash之家 | 1785 |
| `/clients/clash-nyanpasu/` | 文章页 · 客户端 | 导航型 + 上手教程 | clash nyanpasu、clash nyanpasu和 clash verge差别、clash verge rev、clash verge | Clash Nyanpasu 和 Clash Verge 差别在哪 - Clash之家 | 1717 |
| `/clients/clash-party/` | 文章页 · 客户端 | 导航型 + 上手教程 | clash party、clash party使用教程、mihomo party、clash party和clash verge | Clash Party 使用教程：订阅导入与覆写、Sub-Store - Clash之家 | 1700 |
| `/clients/clash-verge-rev/` | 文章页 · 客户端 | 导航型 + 上手教程 | clash verge rev、clash verge使用教程、clash verge订阅、clash verge | Clash Verge Rev 使用教程：订阅导入与系统代理、TUN - Clash之家 | 1813 |
| `/clients/clashx-meta/` | 文章页 · 客户端 | 导航型 + 上手教程 | clashx meta、clash mac、clashx、clash mac怎么用 | ClashX Meta 使用教程：Clash Mac 菜单栏客户端 - Clash之家 | 1743 |
| `/clients/flclash/` | 文章页 · 客户端 | 导航型 + 上手教程 | flclash、flclash怎么用、flclash使用教程、clash安卓 | FlClash 怎么用：安卓与桌面端订阅导入和启动步骤 - Clash之家 | 1657 |
| `/clients/mihomo/` | 文章页 · 客户端 | 导航型 + 上手教程 | mihomo、mihomo内核、mihomo是什么、clash meta、clash linux | mihomo 是什么：Clash Meta 内核与 Linux 运行 - Clash之家 | 2111 |
| `/clients/openclash/` | 文章页 · 客户端 | 导航型 + 上手教程 | openclash、openclash 配置、clash 路由器、openclash fake-ip | OpenClash 配置入门：Clash 路由器插件的前提与流程 - Clash之家 | 2031 |
| `/airports/lingdongyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 灵动云 clash、灵动云 订阅、灵动云机场 | 灵动云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1412 |
| `/airports/muguang/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 暮光加速 clash、暮光加速 订阅、暮光加速机场 | 暮光加速 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1199 |
| `/airports/weifeng/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 微风网络 clash、微风网络 订阅、微风网络机场 | 微风网络 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1287 |
| `/airports/feimaoyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 飞猫云 clash、飞猫云 订阅、飞猫云机场 | 飞猫云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1213 |
| `/airports/dalaoyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 大佬云 clash、大佬云 订阅、大佬云机场 | 大佬云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1241 |
| `/airports/flyv/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 飞V clash、飞V 订阅、飞V机场 | 飞V Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1247 |
| `/airports/wavenet/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 浪网 clash、浪网 订阅、浪网机场 | 浪网 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1271 |
| `/airports/yinxingren/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 隐形人 clash、隐形人 订阅、隐形人机场 | 隐形人 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1360 |
| `/airports/tiziyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 梯子云 clash、梯子云 订阅、梯子云机场 | 梯子云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1327 |
| `/airports/wuyou/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 无忧连接 clash、无忧连接 订阅、无忧连接机场 | 无忧连接 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1258 |
| `/airports/firefly/` | 数据页 · 品牌 | 品牌词 + 商业调查 | Firefly clash、Firefly 订阅、Firefly机场 | Firefly Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1229 |
| `/airports/quanqiuyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 全球云 clash、全球云 订阅、全球云机场 | 全球云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1308 |
| `/airports/weituyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 唯兔云 clash、唯兔云 订阅、唯兔云机场 | 唯兔云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1234 |
| `/airports/lingmao/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 灵猫网络 clash、灵猫网络 订阅、灵猫网络机场 | 灵猫网络 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1152 |
| `/airports/kuajieyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 跨界云 clash、跨界云 订阅、跨界云机场 | 跨界云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1255 |
| `/airports/flashleap/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 闪跃 clash、闪跃 订阅、闪跃机场 | 闪跃 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1217 |
| `/airports/sogoyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | Sogo云 clash、Sogo云 订阅、Sogo云机场 | Sogo云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1282 |
| `/airports/xingdaomeng/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 星岛梦 clash、星岛梦 订阅、星岛梦机场 | 星岛梦 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1217 |
| `/airports/guangsuyun/` | 数据页 · 品牌 | 品牌词 + 商业调查 | 光速云 clash、光速云 订阅、光速云机场 | 光速云 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1284 |
| `/airports/u1s1/` | 数据页 · 品牌 | 品牌词 + 商业调查 | U1S1 clash、U1S1 订阅、U1S1机场 | U1S1 Clash 订阅怎么用：获取方式、协议与内核要求 - Clash之家 | 1226 |

## 关键词重叠检查

以下查询词被分配给了不止一个 URL，属于有意安排的“入口页 + 详情页”关系或需要后续观察是否互相竞争：

- clash 报错：`/`、`/errors/`
- clash无法上网：`/errors/`、`/errors/connected-but-no-internet/`、`/errors/no-internet-after-exit/`
- clash无法使用：`/errors/app-wont-open/`、`/errors/connected-but-no-internet/`、`/errors/no-internet-after-exit/`、`/guides/how-to-use-clash/`
- clash dns污染：`/errors/dns-resolve-failed/`、`/errors/google-chatgpt-not-working/`、`/config/dns/`、`/config/sniffer/`
- clash超时怎么解决：`/errors/all-nodes-timeout/`、`/errors/log-errors/`
- clash连不上网：`/errors/connected-but-no-internet/`、`/errors/no-internet-after-exit/`
- clash端口为0：`/errors/port-in-use/`、`/errors/port-zero/`
- clash端口号在哪里看：`/errors/port-in-use/`、`/errors/port-zero/`、`/config/general/`、`/guides/lan-sharing/`
- clash端口被占用：`/errors/port-in-use/`、`/errors/port-zero/`
- clash 代理组是什么意思：`/glossary/`、`/errors/proxy-group-empty/`、`/config/proxy-groups/`
- clash系统代理点不了：`/errors/no-internet-after-exit/`、`/errors/system-proxy-not-working/`
- clash tun模式怎么开：`/errors/service-mode-install-failed/`、`/errors/tun-no-internet/`、`/config/tun/`、`/guides/tun-mode/`
- clash无法切换到此配置文件 proxy 0：`/errors/cannot-switch-profile/`、`/errors/unsupport-proxy-type/`、`/config/proxies/`
- clash配置文件格式：`/config/`、`/errors/yaml-unmarshal-errors/`、`/config/structure/`、`/config/template/`
- clash dns配置：`/errors/dns-resolve-failed/`、`/config/dns/`、`/guides/dns-override/`
- clash dns覆写：`/errors/dns-resolve-failed/`、`/config/dns/`、`/config/override/`、`/guides/dns-override/`
- clash dns resolve failed：`/errors/dns-resolve-failed/`、`/config/dns/`
- clash配置文件：`/config/`、`/config/general/`、`/config/proxies/`、`/config/proxy-providers/`、`/config/structure/`
- clash 局域网连接：`/errors/lan-share-not-working/`、`/config/general/`、`/guides/lan-sharing/`
- clash规则模式怎么设置：`/errors/google-chatgpt-not-working/`、`/config/general/`、`/guides/rule-global-direct/`
- mihomo内核：`/errors/unsupport-proxy-type/`、`/config/proxies/`、`/guides/what-is-clash/`、`/clients/mihomo/`
- clash 延迟测试url：`/errors/all-nodes-timeout/`、`/config/proxy-groups/`、`/config/proxy-providers/`
- clash代理组空白：`/errors/proxy-group-empty/`、`/config/proxy-providers/`
- clash更新订阅失败：`/errors/subscription-update-failed/`、`/config/proxy-providers/`
- clash分流规则：`/tools/rule-match/`、`/config/rule-providers/`、`/config/rules/`、`/config/sniffer/`
- clash规则配置：`/config/rule-providers/`、`/config/rules/`、`/config/sniffer/`
- clash规则编写：`/config/rule-providers/`、`/config/rules/`、`/guides/keep-custom-rules/`
- clash verge 设置指定域名不走代理：`/config/override/`、`/config/rules/`、`/guides/keep-custom-rules/`
- clash yaml 模板：`/config/structure/`、`/config/template/`
- clash配置文件生成：`/tools/config-builder/`、`/config/template/`
- clash tun模式配置：`/config/sniffer/`、`/config/tun/`
- clash tun模式 无法上网：`/errors/tun-no-internet/`、`/config/tun/`、`/guides/tun-mode/`
- clash tun模式是什么：`/errors/service-mode-install-failed/`、`/config/tun/`、`/guides/tun-mode/`
- clash怎么用：`/faq/`、`/guides/how-to-use-clash/`
- clash教程：`/guides/`、`/guides/how-to-use-clash/`
- clash更新订阅时保留自己的规则：`/config/override/`、`/guides/keep-custom-rules/`
- clash局域网共享代理：`/errors/lan-share-not-working/`、`/guides/lan-sharing/`
- clash 局域网 共享 switch：`/errors/lan-share-not-working/`、`/guides/lan-sharing/`
- clash全局模式无法联网：`/errors/connected-but-no-internet/`、`/guides/rule-global-direct/`
- clash订阅转换 reality：`/config/proxies/`、`/guides/subscription-convert/`
- clash系统代理和tun模式的区别：`/errors/system-proxy-not-working/`、`/guides/tun-mode/`
- clash是什么：`/faq/`、`/guides/what-is-clash/`
- clash for windows：`/guides/clash-official-website/`、`/clients/clash-for-windows/`
- clash mi：`/guides/ios-clash/`、`/clients/clash-mi/`
- clash mi iphone使用教程：`/guides/ios-clash/`、`/clients/clash-mi/`
- clash ios：`/guides/ios-clash/`、`/clients/clash-mi/`
- clash nyanpasu和 clash verge差别：`/guides/choose-client/`、`/clients/clash-nyanpasu/`
- clash verge rev：`/guides/choose-client/`、`/clients/clash-nyanpasu/`、`/clients/clash-verge-rev/`
- clash party和clash verge：`/guides/choose-client/`、`/clients/clash-party/`
- clash verge使用教程：`/guides/how-to-use-clash/`、`/clients/clash-verge-rev/`
- clash verge：`/clients/clash-nyanpasu/`、`/clients/clash-verge-rev/`
- clash安卓：`/clients/clash-meta-for-android/`、`/clients/flclash/`
- mihomo是什么：`/guides/what-is-clash/`、`/clients/mihomo/`

处理原则：同一个查询词出现在两页时，由**更具体的那一页**承担（例如“clash tun模式是什么”归指南页，“clash tun模式配置”归手册页，“clash tun模式 无法上网”归排错页），另一页只在正文里链接过去，不在 Title 里重复这个词。
