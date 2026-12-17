---
title: "Clash 官网是哪个？各项目的真实发布地址"
seoTitle: "Clash 官网是哪个：各客户端与内核的真实 GitHub 地址"
description: "Clash 没有一个统一的官网。原版内核仓库已经不存在，现在各个客户端和 mihomo 内核的真实发布地址是各自的 GitHub 仓库。本文列出仍在维护的项目地址，说明怎样识别冒充官网的下载站，以及下载后如何核对文件名与校验值。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash官网", "clash官网是哪个", "clash官网下载", "clash for windows"]
summary: "没有统一的 Clash 官网。各项目真正的发布地址是各自的 GitHub 仓库，自称“Clash 官网”的下载站都不是项目方。"
faq:
  - q: "搜索结果里排在前面的 Clash 官网是真的吗？"
    a: "搜索排名不代表身份。Clash 没有统一的官网，名字里带 Clash 的独立域名下载站基本都是第三方站点。判断标准只有一个：这个地址是不是项目 GitHub 仓库本身，或者仓库说明里明确写出的项目站点。"
  - q: "GitHub 打不开或者下载很慢怎么办？"
    a: "可以换个时间或网络再试，或者请已经能正常访问的朋友从项目发布页下载后转给你，拿到文件后自己核对校验值。不建议因为下载慢就改用来源不明的镜像站。"
  - q: "本站是 Clash 官网吗？"
    a: "不是。本站是独立的第三方资料站，不是任何 Clash 客户端的官网，也不提供安装包下载或镜像，只指向各项目的 GitHub 仓库。"
  - q: "Clash for Windows 的官网在哪里？"
    a: "它原来的发布地址是 GitHub 上的一个仓库，这个地址现在已经不存在。目前网上自称 Clash for Windows 官网的站点都不是原作者运营的，不建议从这些地方下载安装。"
related: ["/clients/", "/guides/choose-client/", "/guides/what-is-clash/", "/clients/clash-for-windows/", "/guides/free-subscription-risk/"]
---

没有一个统一的“Clash 官网”。原版 Clash 内核的仓库已经不存在，现在的 mihomo 内核和各个图形客户端由不同团队维护，真正的发布地址是各自的 GitHub 仓库。搜索结果里自称“Clash 官网”的独立站点，都不是项目方。

## 为什么没有统一的官网

Clash 从来不是一家公司的产品，而是一组开源项目：一个内核，加上若干个互相独立的图形客户端。每个项目有自己的作者和仓库，彼此没有隶属关系，自然也就没有一个能代表所有项目的官网。这层关系在 [Clash 是什么](/guides/what-is-clash/)里有更完整的说明。

原版项目的几个地址目前都已失效：

- 原版内核 `Dreamacro/clash`：访问返回 404。
- Clash for Windows `Fndroid/clash_for_windows_pkg`：访问返回 404。
- 原版 Clash for Android `Kr328/ClashForAndroid`：访问返回 404。
- 原版 ClashX `yichengchen/clashX`：访问返回 404。
- 旧版 Clash Verge `zzzgydi/clash-verge`：仓库还在，但已归档，停在 2023 年。

原地址失效之后，“官网”这个词就成了空位，很多下载站正是利用这一点来获取搜索流量。

## 仍在维护的项目和它们的真实地址

下面是目前仍在更新的项目。地址的格式都是 `github.com/所有者/仓库名`，安装包在仓库的发布（Releases）页。

| 项目 | 类型 | GitHub 仓库 |
|---|---|---|
| mihomo | 内核 | [MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) |
| Clash Verge Rev | 桌面客户端 | [clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev) |
| Clash Party | 桌面客户端 | [mihomo-party-org/clash-party](https://github.com/mihomo-party-org/clash-party) |
| FlClash | 桌面与 Android 客户端 | [chen08209/FlClash](https://github.com/chen08209/FlClash) |
| Clash Nyanpasu | 桌面客户端 | [libnyanpasu/clash-nyanpasu](https://github.com/libnyanpasu/clash-nyanpasu) |
| ClashX Meta | macOS 客户端 | [MetaCubeX/ClashX.Meta](https://github.com/MetaCubeX/ClashX.Meta) |
| Clash Meta for Android | Android 客户端 | [MetaCubeX/ClashMetaForAndroid](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| Clash Mi | iOS 等平台的客户端 | [KaringX/clashmi](https://github.com/KaringX/clashmi) |
| OpenClash | OpenWrt 路由器插件 | [vernesong/OpenClash](https://github.com/vernesong/OpenClash) |
| metacubexd | 网页面板 | [MetaCubeX/metacubexd](https://github.com/MetaCubeX/metacubexd) |

几点补充：

- Clash Party 原名 Mihomo Party，仓库名随之改成了现在的 `clash-party`。
- FlClash 的原地址 `chen08209/FlClash` 目前会跳转到 `concord-net/FlClash`，两个地址指向同一个仓库。
- 除了 GitHub 仓库，部分项目有自己的文档站，例如 mihomo 内核的文档 [wiki.metacubex.one](https://wiki.metacubex.one/) 和 Clash Verge Rev 的文档站 [clashverge.dev](https://www.clashverge.dev/)。项目站点以仓库说明（README）里写明的为准。
- iOS 上的 Stash、Shadowrocket 是 App Store 里的闭源付费应用，通过 App Store 分发，不在 GitHub 上发布安装包。

每个项目的维护现状和说明，可以在本站的[客户端页面](/clients/)查看。本站只做索引，不存放任何安装包。

## 在 GitHub 上也要确认是不是原仓库

地址在 `github.com` 下，不等于一定是项目方。GitHub 上任何人都可以创建名字相近的仓库，或者把别人的仓库复制一份（fork）再改动内容。打开一个仓库后，花半分钟确认三件事：

1. **所有者和仓库名逐字一致**。对照上表，留意多一个字母、少一个连字符、用数字替换字母这类写法。
2. **是不是复制出来的仓库**。仓库名称下方如果标着“forked from”加另一个地址，说明它是别人仓库的副本，真正的项目在它指向的那个地址。
3. **发布页是否连续**。项目方的发布（Releases）页有持续的发布记录和更新说明。只有孤零零一两个文件、说明里又催促尽快下载的，要多留个心眼。

从搜索引擎直接点进来的仓库链接，尤其需要这样核对一遍。更省事的做法是从项目文档站或本站客户端页面里的链接进入，再把地址收藏起来，以后直接从收藏打开。

## 怎样识别冒充“官网”的下载站

遇到一个自称官网的页面，按下面几条逐项对照：

1. **看域名**。域名里带 clash 字样不说明任何问题，任何人都能注册。项目方的地址是 `github.com` 下的仓库，或者仓库说明里明确列出的站点。
2. **看措辞**。反复强调“官方正版”“官方中文版”“唯一官网”的页面，恰恰说明它不是。开源项目的仓库不会这样介绍自己。
3. **看安装包从哪里来**。下载按钮指向的如果不是 GitHub 的发布页，而是站点自己的服务器、网盘或者不认识的域名，文件的来源就无法核对。
4. **看有没有附带别的东西**。要求先关注账号、加群、输入口令才给下载，或者安装过程中多出其他软件、浏览器主页被改，都是危险信号。
5. **看提供的是什么**。还在提供 Clash for Windows 这类原仓库已经消失的客户端，说明站点分发的是转存文件，而不是项目方的发布。
6. **看要你付出什么**。本文列出的开源客户端，安装包都公开放在发布页上，不需要注册、付费或填写手机号。以“会员下载”“付费解锁高速通道”为条件的页面，卖的不是项目方的东西。

对照下来只要有一条不对，就不要在这个页面上下载，直接改从上表的仓库地址进入。

还有一类页面声称安装包“内置节点”或“自带免费订阅”。项目方发布的客户端都是空的，这类打包版的风险见[免费订阅的风险说明](/guides/free-subscription-risk/)。

## 下载后核对文件名与校验值

即使是从正确的仓库下载，也建议花一分钟核对：

1. **核对文件名**。打开项目发布页，确认手里的文件名和页面上列出的某个文件完全一致，包括系统和架构部分。
2. **核对校验值**。发布页如果给出了 SHA256 校验值（有的显示在文件旁边，有的作为单独的校验文件发布），在本机算一遍，对比是否一致。

Windows 上在 PowerShell 里运行：

```powershell
Get-FileHash .\安装包文件名 -Algorithm SHA256
```

macOS 和 Linux 上在终端里运行：

```bash
shasum -a 256 安装包文件名
```

输出的一长串字符和发布页上的完全相同，说明文件在下载和转手过程中没有被改动。有任何一位不同，就不要安装，重新从发布页下载。

如果还没决定装哪一个，可以先看[按平台选客户端](/guides/choose-client/)。
