---
title: "Clash Verge Rev 是什么、怎么用：从导入订阅到开启代理"
seoTitle: "Clash Verge Rev 使用教程：订阅导入与系统代理、TUN"
description: "Clash Verge Rev 是旧版 Clash Verge 的社区延续版，基于 Tauri 与 mihomo 内核。本页说明谁在维护、官方发布地址、导入订阅到开启代理的一般步骤，以及常见报错去哪查。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash verge rev", "clash verge使用教程", "clash verge订阅", "clash verge"]
summary: "Clash Verge Rev 是仍在更新的桌面客户端，内置 mihomo 内核；导入订阅、选节点、开系统代理或 TUN 即可。"
faq:
  - q: "Clash Verge Rev 和 Clash Verge 是同一个软件吗？"
    a: "不是同一个仓库。旧版 Clash Verge 的仓库已经归档、不再更新，Clash Verge Rev 是社区在它的基础上继续维护的版本。现在说的 Clash Verge 使用教程，实际操作对象基本都是 Rev。"
  - q: "Windows 上安装后打不开或者窗口一片白，是什么原因？"
    a: "最常见的原因是系统缺少 WebView2 运行时。Clash Verge Rev 的界面依赖系统自带的 WebView2 渲染，精简版或较老的 Windows 可能没有这个组件。先确认 WebView2 已安装，再按本站“客户端打不开”一页逐项排查。"
  - q: "订阅一更新，我自己加的规则就没了，怎么办？"
    a: "不要直接改订阅下载下来的配置文件，更新时它会被整份覆盖。把自己的规则写进全局扩展覆写配置或扩展脚本里，每次更新后客户端会自动重新套用。"
  - q: "系统代理和 TUN 模式要同时开吗？"
    a: "一般不需要。日常上网只开系统代理就够；只有遇到不读取系统代理的程序，比如部分游戏和命令行工具，才需要改用 TUN 模式。"
related: ["/guides/how-to-use-clash/", "/guides/clash-official-website/", "/errors/app-wont-open/", "/errors/tun-no-internet/", "/clients/clash-nyanpasu/"]
repo: "clash-verge-rev/clash-verge-rev"
kind: "图形客户端"
platforms: ["Windows", "macOS", "Linux"]
status: "active"
---

Clash Verge Rev 是一款开源的桌面代理客户端，可以在 Windows、macOS 和 Linux 上运行，内置 mihomo（原 Clash Meta）内核。它是旧版 Clash Verge 停更之后由社区接手延续的版本。日常用法只有三步：导入订阅、选节点、打开系统代理或 TUN 模式。

## 它是什么、谁在维护

旧版 Clash Verge 的仓库（`zzzgydi/clash-verge`）已经归档，不再更新。Clash Verge Rev 由 GitHub 上的 `clash-verge-rev` 组织维护，项目自述是 Clash Verge 的延续（Continuation of Clash Verge），以 GPL-3.0 协议开源。

界面用 Tauri 框架开发。Tauri 是一种用 Rust 做后端、用系统自带的网页渲染组件画界面的桌面应用框架，不需要在安装包里塞进一整个浏览器。

真正负责转发流量、解析规则的是内核。Clash Verge Rev 内置 mihomo，并允许切换到 Alpha 版内核。能不能识别某种节点协议，取决于内核而不是界面。

## 官方发布地址

- GitHub 仓库：[clash-verge-rev/clash-verge-rev](https://github.com/clash-verge-rev/clash-verge-rev)，安装包在仓库的 Releases 页。
- 项目文档站：[www.clashverge.dev](https://www.clashverge.dev/)，安装说明与常见问题以它为准。

本站不提供安装包，也不做镜像。项目 README 把发布通道分为正式版和滚动构建版，日常使用选正式版即可。

## 安装前要知道的

- **Windows 需要 WebView2**。Tauri 应用靠系统里的 WebView2 运行时渲染界面。较新的 Windows 一般已自带；精简版系统或较老的 Windows 可能缺失，表现是安装后窗口空白或直接打不开。
- **macOS 区分芯片**。Intel 与 Apple 芯片的安装包不同，下错了无法运行。
- **Linux 按架构和发行版选包**，具体格式以 Releases 页实际提供的文件为准。

## 导入订阅并开始使用

以下菜单名称以中文界面为例，不同版本的文字可能略有差异。

1. **导入订阅**。打开订阅（Profiles）页，把订阅链接粘贴到页面上方的输入框，点导入。成功后列表里会多出一张配置卡片，点一下让它成为当前配置。如果这里报错，先看[订阅导入失败](/errors/subscription-import-failed/)；如果导入成功但选中时提示无法切换，看[无法切换到此配置文件](/errors/cannot-switch-profile/)。
2. **选节点**。打开代理（Proxies）页，在代理组里点选一个节点。可以先做一次延迟测试，有数值说明节点可达，显示超时的不要选。出站模式保持“规则”即可。
3. **开系统代理**。在首页或设置页找到“系统代理”开关并打开。此时浏览器等读取系统代理设置的程序开始走代理。开关打不开或自动弹回，看[系统代理无法开启](/errors/system-proxy-not-working/)。
4. **按需改用 TUN**。有些程序不理会系统代理，比如部分游戏和命令行工具。这时改用 TUN（虚拟网卡）模式，由一块虚拟网卡接管全部流量。TUN 需要更高的系统权限，客户端通常会提示先安装服务模式；装不上时看[无法安装服务模式](/errors/service-mode-install-failed/)。两种方式的区别见 [TUN 模式说明](/guides/tun-mode/)。

怎么判断已经生效：打开一个原本打不开的网站，同时在客户端的连接页能看到对应域名的连接记录，并且它命中了你预期的代理组。能看到连接但页面仍打不开，问题多半在节点或 DNS，不在客户端开关。

## 覆写与扩展脚本

订阅更新时，下载下来的配置会被整份替换，直接改它的内容留不住。Clash Verge Rev 在订阅页提供了两个全局入口：

- **全局扩展覆写配置（Merge）**：写一段 YAML，用来覆盖或追加配置里的字段，例如加几条自己的规则、改 DNS。
- **全局扩展脚本（Script）**：写一个 JavaScript 函数，拿到整份配置后任意修改再返回，适合需要条件判断或批量处理的情况。

两者都在订阅更新之后自动重新套用。字段该怎么写、Merge 与 Script 各自的边界，见[覆写配置](/config/override/)。

## 适合谁

想要一个仍在持续更新、资料和教程比较多的桌面客户端，Clash Verge Rev 是稳妥的起点。它覆盖三大桌面系统，换电脑时操作习惯可以延续。手机和路由器不在它的范围内，需要另选对应平台的客户端。

使用代理工具请遵守所在地法律法规与所在网络的使用规定。
