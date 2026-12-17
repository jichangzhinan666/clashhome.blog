---
title: "ClashX Meta 是什么、怎么用：Mac 菜单栏里的 Clash"
seoTitle: "ClashX Meta 使用教程：Clash Mac 菜单栏客户端"
description: "ClashX Meta 是 MetaCubeX 维护的 macOS 菜单栏代理客户端，在原 ClashX 基础上换用 mihomo 内核。本页说明官方 GitHub 地址、从托管配置添加订阅到设置为系统代理的一般步骤。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clashx meta", "clash mac", "clashx", "clash mac怎么用"]
summary: "ClashX Meta 是 Mac 菜单栏 Clash 客户端，内核为 mihomo；在托管配置里添加订阅、选节点、设置为系统代理即可。"
faq:
  - q: "ClashX 和 ClashX Meta 是什么关系？"
    a: "ClashX Meta 是在原 ClashX 的基础上换用 mihomo 内核的版本，由 MetaCubeX 维护。原 ClashX 的仓库地址现在已经不存在，旧版内核也不认识较新的节点协议，Mac 上想继续用菜单栏形态的客户端，可以用 Meta 版。"
  - q: "ClashX Meta 为什么没有主窗口？"
    a: "它是菜单栏应用，设计上就没有常驻的主窗口。所有操作都在屏幕顶部菜单栏图标的下拉菜单里完成，需要看连接和日志时，可以从菜单里打开控制台。"
  - q: "第一次打开为什么要输入电脑密码？"
    a: "修改 macOS 的系统代理设置需要更高权限，ClashX 系客户端通常会在首次启动时安装一个辅助工具来完成这件事，所以需要输入一次系统密码。"
related: ["/guides/how-to-use-clash/", "/guides/clash-official-website/", "/errors/unsupport-proxy-type/", "/errors/tun-no-internet/", "/clients/clash-verge-rev/"]
repo: "MetaCubeX/ClashX.Meta"
kind: "图形客户端"
platforms: ["macOS"]
status: "active"
---

ClashX Meta（仓库名 ClashX.Meta）是 macOS 上的菜单栏代理客户端，由 MetaCubeX 维护，在原 ClashX 的基础上换用了 mihomo（原 Clash Meta）内核。它没有主窗口，所有操作都在菜单栏图标的下拉菜单里完成：添加托管配置（即订阅）、选节点、勾选“设置为系统代理”。

## 它是什么、谁在维护

项目仓库是 `MetaCubeX/ClashX.Meta`，以 AGPL-3.0 协议开源。MetaCubeX 也是 mihomo 内核的维护方。

原 ClashX 的仓库地址（`yichengchen/clashX`）现在已无法访问。旧 ClashX 内置的是原版 Clash 内核，不认识 vless、hysteria2、tuic 这类较新的协议。Meta 版保留了菜单栏的使用方式，把内核换成 mihomo，所以能用现在常见的订阅。

有一点需要留意：这个仓库的 README 大部分仍沿用原 ClashX 的文字，其中关于内核和默认配置目录的描述未必与 Meta 版的实际情况一致。遇到出入时，以软件菜单里实际看到的为准。

## 官方发布地址

GitHub 仓库：[MetaCubeX/ClashX.Meta](https://github.com/MetaCubeX/ClashX.Meta)，安装包在仓库的 Releases 页。

本站不提供安装包。原 ClashX 已经没有官方发布渠道，网上标着 ClashX 官网或最新版的下载页都与原作者无关。

## 导入订阅并开始使用

以下菜单名称以中文界面为例，不同版本的文字可能略有差异。

1. **首次启动**。应用启动后只在屏幕顶部菜单栏出现一个图标。第一次运行通常会要求安装辅助工具并输入系统密码，用于修改系统代理设置。
2. **添加订阅**。点菜单栏图标，依次进入“配置”→“托管配置”→“管理”，在弹出的窗口里添加一条，填入订阅链接和一个配置名称。下载成功后，回到“配置”菜单，确认当前选中的是这份配置。失败的话看[订阅导入失败](/errors/subscription-import-failed/)。
3. **选节点**。下拉菜单里会直接列出配置中的各个代理组，展开某个组，点选节点。出站模式保持“规则”。
4. **设置为系统代理**。在菜单里勾选“设置为系统代理”。此后浏览器等读取系统代理的程序开始走代理。勾选后没有效果或者自动取消，看[系统代理无法开启](/errors/system-proxy-not-working/)。
5. **按需开 TUN**。终端里的命令行工具、部分游戏不读取系统代理。需要接管它们时，使用菜单里的 TUN 模式开关。ClashX 系客户端里这类功能也被称作“增强模式”，以你看到的菜单文字为准。原理和注意事项见 [TUN 模式说明](/guides/tun-mode/)。

判断是否生效：打开一个需要代理的网站，同时从菜单里打开控制台，在连接列表里能看到对应域名。

## 想加自己的规则怎么办

ClashX Meta 的定位是轻量，菜单里没有 Clash Verge Rev 那种专门的覆写（Merge / Script）界面，具体以你使用的版本为准。常见做法有两种：

- **直接改配置文件**。菜单“配置”里可以打开配置文件夹，用文本编辑器修改后重载配置。缺点是托管配置一更新，改动会被覆盖。
- **自己写一份本地配置，用节点集引用订阅**。在本地配置里通过 `proxy-providers` 把订阅链接作为节点来源，规则和代理组由自己掌握，订阅更新只刷新节点。写法见[节点集 proxy-providers](/config/proxy-providers/)。

## 使用中常见的几件事

- **退出后上不了网**。如果退出前没有取消“设置为系统代理”，或者应用异常退出，系统里可能残留着指向本机端口的代理设置。处理办法见[退出 Clash 后无法上网](/errors/no-internet-after-exit/)。
- **和其他代理客户端冲突**。同时运行两个 Clash 系客户端会争用端口和系统代理，只留一个。
- **菜单栏图标找不到**。菜单栏空间不够时图标可能被挤掉，关掉几个其他菜单栏应用再看。

## 适合谁

- 喜欢轻量工具、不想多开一个窗口的 Mac 用户。
- 从旧 ClashX 迁移过来、希望操作习惯不变的人，订阅链接可以原样添加。

想要完整的窗口界面、图形化的覆写和更多设置项，可以在[按平台选客户端](/guides/choose-client/)里对比 Mac 上的其他选择。

使用代理工具请遵守所在地法律法规与所在网络的使用规定。
