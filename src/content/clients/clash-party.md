---
title: "Clash Party 是什么、怎么用（原名 Mihomo Party）"
seoTitle: "Clash Party 使用教程：订阅导入与覆写、Sub-Store"
description: "Clash Party 原名 Mihomo Party，是基于 Electron 与 mihomo 内核的开源桌面客户端。本页说明官方 GitHub 地址、导入订阅到开启代理的一般步骤、覆写与 Sub-Store 集成。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash party", "clash party使用教程", "mihomo party", "clash party和clash verge"]
summary: "Clash Party 即改名后的 Mihomo Party，内核为 mihomo；在订阅管理里导入链接、选节点、开系统代理或虚拟网卡即可。"
faq:
  - q: "Clash Party 和 Mihomo Party 是两个软件吗？"
    a: "是同一个项目。它原名 Mihomo Party，后来改名为 Clash Party，仓库地址也随之变成 mihomo-party-org/clash-party。旧教程里写的 Mihomo Party，操作上可以对照现在的 Clash Party。"
  - q: "Clash Party 和 Clash Verge Rev 该选哪个？"
    a: "两者内核相同，同一份订阅在两边能用的节点和规则是一样的。差别主要在界面框架和功能取向：Clash Party 用 Electron，集成了 Sub-Store；Clash Verge Rev 用 Tauri。按界面习惯选即可，不必两个同时运行。"
  - q: "Sub-Store 一定要用吗？"
    a: "不用。只有一份订阅、直接导入就能用的情况下完全可以忽略它。需要合并多份订阅、筛选或重命名节点、做格式转换时，它才派得上用场。"
related: ["/guides/how-to-use-clash/", "/clients/clash-verge-rev/", "/config/override/", "/errors/cannot-switch-profile/", "/errors/port-in-use/"]
repo: "mihomo-party-org/clash-party"
kind: "图形客户端"
platforms: ["Windows", "macOS", "Linux"]
status: "active"
---

Clash Party 是一款开源的桌面代理客户端，原名 Mihomo Party，改名后仓库位于 `mihomo-party-org/clash-party`。它用 Electron 开发，内核是 mihomo（原 Clash Meta），支持 Windows、macOS 和 Linux。用法和其他 Clash 系客户端一致：导入订阅、选节点、打开系统代理或虚拟网卡。

## 它是什么、谁在维护

项目由 GitHub 上的 `mihomo-party-org` 组织维护，自我介绍是“Another Mihomo GUI”，即又一个 mihomo 的图形界面，以 GPL-3.0 协议开源。网上不少教程仍然叫它 Mihomo Party，指的是同一个软件。

界面框架是 Electron。Electron 应用自带一份 Chromium 浏览器内核来渲染界面，所以不依赖系统里的 WebView 组件，代价是安装包和内存占用通常比 Tauri 类客户端大一些。

内核方面，项目 README 写明内置 mihomo 内核，另外还提供一个名为 Smart 的内核可切换。普通使用保持默认即可。节点协议能否识别由内核决定，和界面无关。

## 官方发布地址

GitHub 仓库：[mihomo-party-org/clash-party](https://github.com/mihomo-party-org/clash-party)，安装包在仓库的 Releases 页，按系统和芯片架构选择。

本站不提供安装包下载。搜索结果里自称官网或中文版下载的页面，是否与项目方有关需要自行核对，最稳妥的做法是从上面的仓库页面进入。

## 导入订阅并开始使用

Clash Party 的主界面是侧边栏上的一组卡片。以下名称以中文界面为例，不同版本的文字可能略有差异。

1. **导入订阅**。点开“订阅管理”，在输入框里粘贴订阅链接，点导入。列表里出现新的订阅条目后，点选它作为当前配置。导入报错时看[订阅导入失败](/errors/subscription-import-failed/)。
2. **选节点**。点开“代理组”，展开分组，选一个延迟正常的节点。出站模式有规则、全局、直连三种，日常保持规则即可，三者的差别见[规则、全局、直连的区别](/guides/rule-global-direct/)。
3. **开系统代理**。打开“系统代理”卡片上的开关，浏览器等读取系统代理的程序开始走代理。
4. **按需开虚拟网卡**。“虚拟网卡”就是 TUN 模式，用来接管不理会系统代理的程序。项目 README 称其 TUN 开箱即用、不需要服务模式；首次开启时如果客户端要求授权，按提示操作。开了之后反而断网，看 [TUN 模式无法上网](/errors/tun-no-internet/)。

判断是否生效：访问一个需要代理的网站，同时在“连接”里能看到对应域名的记录。看得到记录但打不开，问题一般在节点或 DNS。

## 覆写

订阅每次更新都会整份替换配置，想保留自己的规则，需要用覆写。Clash Party 的“覆写”页可以新建两类文件：

- **YAML 覆写**：写一段 YAML，覆盖或追加配置字段。
- **JavaScript 覆写**：写脚本对整份配置做任意修改，适合批量处理。

建好之后要让它对订阅生效，具体是关联到某个订阅还是全局启用，以界面上的选项为准。侧边栏里另有“DNS 覆写”“嗅探覆写”两张卡片，用图形界面改这两段配置，不必手写。字段写法见[覆写配置](/config/override/)。

## Sub-Store 集成

Sub-Store 是一个开源的订阅管理工具，可以合并多份订阅、筛选和重命名节点、在不同格式之间转换。Clash Party 把它集成进了客户端，侧边栏有对应的入口。

它的意义在于：处理订阅这件事可以在自己电脑上完成，不必把订阅链接粘贴到第三方的在线转换网站。订阅链接等同于账号凭证，交给不明站点有泄露风险，详见[订阅转换的用途与风险](/guides/subscription-convert/)。

项目 README 还列出了通过 WebDAV 备份和恢复配置的功能，换电脑时可以用它迁移设置。

## 适合谁

- 喜欢卡片式界面，希望 DNS、嗅探这些设置能用图形界面改的人。
- 手里有多份订阅，需要在本机合并或整理节点的人。
- 不想处理 WebView2 之类系统组件依赖的 Windows 用户。

如果还没决定用哪个客户端，可以先看[按平台选客户端](/guides/choose-client/)。不建议同时运行两个 Clash 系客户端，它们会争用同一个端口和系统代理设置。

使用代理工具请遵守所在地法律法规与所在网络的使用规定。
