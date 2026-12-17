---
title: "Clash Mi 是什么、怎么用：支持 iPhone 的 mihomo 客户端"
seoTitle: "Clash Mi 使用教程：iPhone 与多平台导入订阅的步骤"
description: "Clash Mi 是 KaringX 维护的开源跨平台代理客户端，内核为 mihomo，支持 iOS 等五个平台。本页说明官方 GitHub 地址、iOS 版的获取方式、导入订阅并连接的一般步骤。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash mi", "clash mi使用教程", "clash mi iphone使用教程", "clash ios"]
summary: "Clash Mi 是带 iOS 版本的开源 mihomo 客户端；添加订阅链接、点连接并允许系统添加 VPN 配置，再到面板里选节点即可。"
faq:
  - q: "Clash Mi 在 iPhone 上从哪里安装？"
    a: "项目 README 给出了 App Store 和 TestFlight 两个入口。这类代理工具一般不在中国大陆区的 App Store 提供，通常需要使用非大陆区的 Apple ID，是否上架、是否收费以商店页面和项目说明为准。"
  - q: "iPhone 上连接后过一会儿自己断开，是什么原因？"
    a: "一个常见原因是配置太大。iOS 对 VPN 扩展能使用的内存有严格上限，规则集和节点特别多时扩展可能被系统结束。换一份规则更精简的配置再试，看是否还会断。"
  - q: "Clash Mi 能直接用机场给的 Clash 订阅吗？"
    a: "可以。它的内核是 mihomo，读取的是标准的 Clash YAML 配置，把订阅链接添加为配置即可，一般不需要先做订阅转换。"
related: ["/guides/ios-clash/", "/guides/how-to-use-clash/", "/guides/choose-client/", "/errors/subscription-update-failed/", "/clients/flclash/"]
repo: "KaringX/clashmi"
kind: "图形客户端"
platforms: ["iOS", "macOS", "Android", "Windows", "Linux"]
status: "active"
---

Clash Mi 是一款开源的跨平台代理客户端，由 KaringX 维护，用 Flutter 开发，内核是 mihomo（原 Clash Meta）。它覆盖 iOS、macOS、Android、Windows 和 Linux，本站客户端栏目收录的开源项目里，只有它提供 iOS 版本。用法是：添加订阅链接，点连接并允许系统添加 VPN 配置，再到面板里选节点。

## 它是什么、谁在维护

项目仓库是 `KaringX/clashmi`，README 的自我介绍是“又一款 mihomo 核心的代理工具”，以 GPL-3.0 协议开源。

几个可以确定的特点，均来自项目 README：

- **内核是 mihomo**，并跟随内核持续更新。它直接读取 Clash 的 YAML 配置，服务商提供的 Clash 订阅可以原样使用。
- **界面用 Flutter 开发**，所以各平台上的界面和操作基本一致。
- **自带 zashboard 面板**。zashboard 是一个网页形式的 mihomo 控制面板，代理组、连接、规则这些视图由它提供。用过其他客户端里同款面板的人会比较熟悉。

各平台要求的最低系统版本，以仓库 README 当前列出的为准。

## 官方发布地址

GitHub 仓库：[KaringX/clashmi](https://github.com/KaringX/clashmi)，桌面和安卓的安装包在仓库的 Releases 页。

项目 README 特别提醒：不要轻信其他网站上的信息和二次打包的安装包。本站同样不提供任何安装包，只指向上面的仓库。

## iOS 版怎么获取

iPhone 和 iPad 不能像安卓那样直接安装下载来的安装包，只能走苹果的分发渠道。README 给出了两个入口：App Store 正式版，以及 TestFlight 测试版。

需要知道的一般情况是：这类代理工具通常不在中国大陆区的 App Store 提供，搜索不到时多半是账号所在地区的原因，需要使用非大陆区的 Apple ID。是否上架、是否收费、测试名额是否还有，都以商店页面和项目说明为准。

不要为了下载应用而用来历不明的共享账号登录设备的 iCloud，那样有设备被远程锁定的风险。iPhone 上使用 Clash 订阅的其他办法，见 [iPhone 上怎么用 Clash 订阅](/guides/ios-clash/)。

## 导入订阅并开始使用

以下只描述流程，界面上的具体文字以你安装的版本为准，不同版本的文字可能略有差异。

1. **添加配置**。在配置（Profiles）相关的页面选择添加，通过链接导入，把订阅链接粘贴进去并保存，然后选中这份配置。导入报错时看[订阅导入失败](/errors/subscription-import-failed/)。
2. **连接**。回到主界面，打开连接开关。在 iPhone、iPad 和 Mac 上，第一次连接时系统会询问是否允许添加 VPN 配置，需要点允许并通过设备密码或生物识别验证。安卓上则是系统弹出的 VPN 连接请求。拒绝之后客户端无法接管流量。
3. **选节点**。打开内置面板，在代理组里选一个节点。可以先测一次延迟，全部超时的话看[节点全部超时](/errors/all-nodes-timeout/)。
4. **桌面端的接管方式**。Windows、macOS、Linux 上是用系统代理还是 TUN（虚拟网卡），以设置页实际提供的选项为准。

判断是否生效：打开一个需要代理的网站，同时在面板的连接列表里能看到对应域名。显示已连接却什么都打不开，按[开了代理却连不上网](/errors/connected-but-no-internet/)排查。

## iOS 上需要留意的限制

- **只有 VPN 一种接管方式**。iOS 不允许第三方应用修改全局代理设置，所有代理类应用都是通过系统的 VPN 接口工作的，没有“系统代理还是 TUN”的选择题。
- **内存上限**。iOS 对 VPN 扩展可用的内存限制很严。配置里引用的规则集非常多、单个规则集非常大时，扩展可能在连接后不久被系统结束，表现为自动断开。遇到这种情况，换一份规则更精简的配置，或减少引用的[规则集](/config/rule-providers/)。
- **同时只能启用一个 VPN**。系统设置里同一时间只有一个 VPN 配置处于连接状态，打开其他 VPN 类应用会把它切走。

## 适合谁

- 想在 iPhone、iPad 上使用开源的 mihomo 客户端的人。
- 手里有多种系统的设备，希望用同一款客户端、同一套操作的人。
- 已经习惯 zashboard 面板的人。

如果只在电脑上使用，并且需要成熟的覆写功能和更多中文教程，可以在[按平台选客户端](/guides/choose-client/)里对比其他桌面客户端。

使用代理工具请遵守所在地法律法规与所在网络的使用规定。
