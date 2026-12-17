---
title: "Clash Meta for Android 是什么、怎么用：安卓上的 Clash"
seoTitle: "Clash Meta for Android 使用教程：安卓导入订阅"
description: "Clash Meta for Android 是 MetaCubeX 维护的安卓代理客户端，内核为 mihomo。本页说明官方 GitHub 地址、新建配置并启动的一般步骤、VPN 权限与分应用代理。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash meta for android", "clash安卓", "clash for android", "clash安卓怎么用"]
summary: "Clash Meta for Android 是仍在更新的安卓客户端：从 URL 导入订阅，选中后点启动并允许 VPN 权限即可。"
faq:
  - q: "Clash for Android 还能下载吗？"
    a: "原 Clash for Android 的仓库地址现在已经不存在，软件不再更新。网上流传的安装包不是原作者发布的，内核也停在旧版本，不认识较新的协议。建议改用仍在维护的 Clash Meta for Android。"
  - q: "为什么启动时一定要允许 VPN 连接请求？"
    a: "安卓没有桌面系统那样的全局系统代理开关，客户端要接管其他应用的流量，只能通过系统的 VPN 接口。这个请求是系统弹出的，拒绝之后客户端无法工作。"
  - q: "怎么让某些应用不走代理？"
    a: "在设置的网络部分找到访问控制模式，改为不允许已选择的应用，然后在访问控制应用包列表里勾选这些应用。被勾选的应用流量不再进入 Clash，相当于直接联网。"
  - q: "客户端在后台总是被关掉怎么办？"
    a: "这通常是系统的省电策略造成的。到系统的电池或后台管理设置里，把它设为不受限制或加入白名单，并允许它自启动。"
related: ["/guides/how-to-use-clash/", "/guides/choose-client/", "/config/proxies/", "/errors/subscription-update-failed/", "/clients/flclash/"]
repo: "MetaCubeX/ClashMetaForAndroid"
kind: "图形客户端"
platforms: ["Android"]
status: "active"
---

Clash Meta for Android 是安卓上的开源 Clash 客户端，由 MetaCubeX 维护，内核是 mihomo（原 Clash Meta）。原来的 Clash for Android 仓库已经不存在，它是目前仍在更新的接替者。用法是：在配置里新建并从 URL 导入订阅，选中后回到主界面点启动，并允许系统的 VPN 连接请求。

## 它是什么、谁在维护

项目仓库是 `MetaCubeX/ClashMetaForAndroid`，自述为 Clash.Meta 的安卓图形界面，以 GPL-3.0 协议开源。MetaCubeX 同时也是 mihomo 内核的维护方，所以这个客户端跟随内核更新比较直接。

它沿用了原 Clash for Android 的界面和操作方式，把内核换成了 mihomo。原 Clash for Android 的仓库地址（`Kr328/ClashForAndroid`）现在已无法访问。旧安装包里的内核不认识 vless、hysteria2、tuic 这类较新的协议，导入含这些节点的订阅会报[不支持的代理类型](/errors/unsupport-proxy-type/)，这也是需要换到 Meta 版的主要原因。

## 官方发布地址

GitHub 仓库：[MetaCubeX/ClashMetaForAndroid](https://github.com/MetaCubeX/ClashMetaForAndroid)，安装包在仓库的 Releases 页。安装包按处理器架构区分，不确定手机属于哪种时，选通用（universal）包最省事。

本站不提供安装包。代理客户端拥有接管全部网络流量的权限，不要安装论坛、网盘里来源不明的“汉化版”“去广告版”。

## 导入订阅并开始使用

以下名称以中文界面为例，不同版本的文字可能略有差异。

1. **新建配置**。在主界面点“配置”，再点新建，选择“从 URL 导入”。填一个自己认得的名称，把订阅链接粘贴到 URL 一栏，保存。自动更新间隔可以顺手填上，界面会提示允许的最小值。
2. **选中配置**。保存后回到配置列表，点一下刚导入的那一条，让它成为当前使用的配置。只导入不选中，启动时用的不是它。
3. **启动**。回到主界面，点“点此启动”。第一次启动时系统会弹出建立 VPN 连接的请求，点允许。启动成功后状态变为运行中，状态栏会出现 VPN 图标。
4. **选节点**。主界面进入“代理”，在代理组里选一个节点。

导入这一步报错，看[订阅导入失败](/errors/subscription-import-failed/)。能启动但节点延迟全是超时，看[节点全部超时](/errors/all-nodes-timeout/)。显示运行中却打不开任何网页，看[开了代理却连不上网](/errors/connected-but-no-internet/)。

## 分应用代理（访问控制）

安卓版可以决定哪些应用的流量进入 Clash。入口在设置的网络部分，名为“访问控制模式”，有三个选项：

| 选项 | 效果 |
|---|---|
| 允许所有应用 | 全部应用的流量都交给 Clash，再由规则分流 |
| 仅允许已选择的应用 | 只有勾选的应用走 Clash，其余直接联网 |
| 不允许已选择的应用 | 勾选的应用绕开 Clash，其余都走 Clash |

具体勾选哪些应用，在同一处的“访问控制应用包列表”里设置。

什么时候值得用：只有少数几个应用需要代理时，用“仅允许”可以减少耗电，也避免国内应用因为检测到 VPN 而出现异常；反过来，个别应用在代理下工作不正常时，用“不允许”把它单独排除。

注意它和规则分流是两层。访问控制决定流量进不进 Clash，规则决定进来之后走哪个节点或直连。被排除的应用，规则对它完全不起作用。

## 使用中常见的几件事

- **后台被系统结束**。不少厂商系统会清理后台应用，表现为用着用着断开。把客户端加入电池优化白名单并允许自启动。
- **同时只能有一个 VPN**。安卓同一时间只允许一个应用占用 VPN 接口，启动另一个 VPN 类应用会把 Clash 顶掉。
- **订阅里的节点协议**。能否识别取决于内核，各协议的支持情况见[节点 proxies 字段说明](/config/proxies/)。

## 适合谁

- 需要一个功能完整、跟随 mihomo 内核更新的安卓客户端的人。
- 从旧 Clash for Android 迁移过来、希望操作习惯不变的人，订阅链接可以原样导入。
- 需要细致控制哪些应用走代理的人。

如果更看重界面简洁，或者想让手机和电脑用同一款客户端，可以对比 [FlClash](/clients/flclash/)。

使用代理工具请遵守所在地法律法规与所在网络的使用规定。
