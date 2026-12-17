---
title: "FlClash 是什么、怎么用：手机电脑通用的 Clash 客户端"
seoTitle: "FlClash 怎么用：安卓与桌面端订阅导入和启动步骤"
description: "FlClash 是用 Flutter 开发的开源跨平台代理客户端，支持 Android、Windows、macOS、Linux。本页说明仓库迁移情况、官方 GitHub 地址、导入订阅并启动的一般步骤。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["flclash", "flclash怎么用", "flclash使用教程", "clash安卓"]
summary: "FlClash 是 Flutter 写的跨平台客户端，覆盖安卓和三大桌面系统；在配置页添加订阅、回首页启动、到代理页选节点即可。"
faq:
  - q: "FlClash 的仓库地址为什么变了？"
    a: "原地址 chen08209/FlClash 现在会自动跳转到 concord-net/FlClash，两个地址打开的是同一个仓库。项目页面没有给出迁移原因的说明，以仓库当前显示的信息为准。"
  - q: "FlClash 有 iPhone 版吗？"
    a: "项目 README 列出的平台是 Android、Windows、macOS 和 Linux，没有 iOS。iPhone 上使用 Clash 订阅的办法见本站 iOS 相关指南。"
  - q: "安卓上 FlClash 启动后过一会儿就断，怎么办？"
    a: "先检查系统是否把它在后台结束了。到系统的电池或后台管理设置里，把 FlClash 设为不受限制或加入白名单，再观察是否还会断。"
related: ["/guides/how-to-use-clash/", "/guides/choose-client/", "/clients/clash-meta-for-android/", "/guides/ios-clash/", "/errors/subscription-update-failed/"]
repo: "chen08209/FlClash"
kind: "图形客户端"
platforms: ["Android", "Windows", "macOS", "Linux"]
status: "active"
---

FlClash 是一款用 Flutter 开发的开源代理客户端，同一套界面可以在 Android、Windows、macOS 和 Linux 上使用，界面简洁、没有广告。用法是：在配置页添加订阅链接，回到首页启动，再到代理页选节点。手机和电脑想用同一款客户端的人，可以优先看它。

## 它是什么、谁在维护

FlClash 最初发布在 `chen08209/FlClash`。这个地址现在会自动跳转到 `concord-net/FlClash`，也就是说仓库已经转到 `concord-net` 名下，旧链接仍然可用。项目以 GPL-3.0 协议开源。

Flutter 是一个跨平台界面框架，一份代码可以编译成安卓应用和各桌面系统的程序，所以 FlClash 在不同设备上的界面和操作基本一致。界面采用 Material You 风格，支持跟随系统取色和深浅色主题。

内核方面，仓库简介写的是基于 ClashMeta，即 mihomo 这一系；当前 README 则把内核称作 Concord core，并没有进一步解释它与 mihomo 的关系。能确定的是它读取的仍是 Clash 格式的配置和订阅，至于个别新协议或新字段是否支持，以项目说明和实际运行日志为准。

## 官方发布地址

GitHub 仓库：[concord-net/FlClash](https://github.com/concord-net/FlClash)（由 `chen08209/FlClash` 跳转而来），安装包在仓库的 Releases 页，README 里也列出了项目认可的其他获取渠道。

本站不提供安装包。安卓上尤其不要安装来源不明的改包，代理客户端拥有接管全部网络流量的权限，被篡改的版本风险很大。

## 导入订阅并开始使用

以下名称以中文界面为例，不同版本的文字可能略有差异。首次启动时需要先同意免责声明，内核才会运行。

1. **添加配置**。打开配置（Profiles）页，点添加，选择通过 URL 导入，粘贴订阅链接并保存。也可以选择导入本地配置文件。添加成功后，在列表里选中这份配置。导入失败时看[订阅导入失败](/errors/subscription-import-failed/)。
2. **启动**。回到首页（仪表盘），点启动按钮。安卓上第一次启动，系统会弹出建立 VPN 连接的请求，需要点允许，否则无法接管流量。
3. **选节点**。打开代理（Proxies）页，在代理组里选一个节点。可以先测一次延迟，全部显示超时就不是选哪个的问题了，看[节点全部超时](/errors/all-nodes-timeout/)。
4. **桌面端选择接管方式**。在 Windows、macOS、Linux 上，需要在设置里打开系统代理，或者改用 TUN（虚拟网卡）模式接管不读取系统代理的程序。两者的区别见 [TUN 模式说明](/guides/tun-mode/)。

判断是否生效：访问一个需要代理的网站，同时在客户端的连接或请求列表里能看到对应域名。启动了却完全没有网络，按[开了代理却连不上网](/errors/connected-but-no-internet/)逐项排查。

## 值得知道的几个功能

以下几项来自项目 README，入口位置以实际界面为准：

- **分应用代理**。安卓版可以指定哪些应用走代理、哪些不走，适合让只在国内使用的应用绕开 VPN。
- **快捷设置磁贴**。安卓版可以在下拉通知栏的快捷开关里放一个启停按钮，也支持 Android TV。
- **备份与恢复**。可以通过 WebDAV 或本地文件备份和恢复数据，换设备时省去重新设置。
- **链接唤起导入**。支持 `clash://install-config?url=` 这种形式的链接直接唤起导入，一些服务商页面上的“一键导入”按钮用的就是它。

Linux 桌面上，托盘图标依赖桌面环境对状态栏图标的支持。README 提到 GNOME 需要另外安装相应的扩展才能显示托盘。

## 适合谁

- 手机和电脑都要用，希望两边界面一致、少记一套操作的人。
- 想要界面简单、上手快的安卓用户。
- 不需要太多高级自定义，订阅导入后直接用的人。

只在安卓上使用、希望沿用旧 Clash for Android 操作习惯的人，可以对比一下 [Clash Meta for Android](/clients/clash-meta-for-android/) 再决定。

使用代理工具请遵守所在地法律法规与所在网络的使用规定。
