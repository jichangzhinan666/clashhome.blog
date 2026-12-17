---
title: "Clash Nyanpasu 是什么，和 Clash Verge Rev 有什么差别"
seoTitle: "Clash Nyanpasu 和 Clash Verge 差别在哪"
description: "Clash Nyanpasu 是源自 Clash Verge 的另一款 Tauri 桌面客户端。本页说明谁在维护、官方 GitHub 地址、与 Clash Verge Rev 的关系和可以确定的差别，以及导入订阅的步骤。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash nyanpasu", "clash nyanpasu和 clash verge差别", "clash verge rev", "clash verge"]
summary: "Clash Nyanpasu 与 Clash Verge Rev 同源、各自维护；差别主要在多内核、界面风格和配置增强语言，订阅用法一致。"
faq:
  - q: "Clash Nyanpasu 和 Clash Verge Rev 哪个好？"
    a: "没有绝对的好坏。两者用 mihomo 内核时，同一份订阅的节点和规则表现一致。想要资料多、有独立文档站，选 Clash Verge Rev；喜欢 Material You 风格界面，或者需要在多个内核之间切换，可以试 Clash Nyanpasu。"
  - q: "两个可以同时安装吗？"
    a: "可以同时安装，但不要同时运行。两个客户端都会监听本机端口并修改系统代理设置，同时运行容易出现端口被占用或系统代理互相覆盖的问题。"
  - q: "从 Clash Verge Rev 换到 Clash Nyanpasu，订阅要重新弄吗？"
    a: "订阅链接可以直接复用，在新客户端里重新导入一次即可。两边的软件设置和覆写文件不互通，需要手动搬过去，并按新客户端的格式检查一遍。"
related: ["/clients/clash-verge-rev/", "/clients/clash-party/", "/guides/how-to-use-clash/", "/guides/tun-mode/", "/errors/app-wont-open/"]
repo: "libnyanpasu/clash-nyanpasu"
kind: "图形客户端"
platforms: ["Windows", "macOS", "Linux"]
status: "active"
---

Clash Nyanpasu 是一款开源的桌面代理客户端，支持 Windows、macOS 和 Linux，同样用 Tauri 开发。它和 Clash Verge Rev 都源自已经归档的旧版 Clash Verge，但由不同的团队各自维护。两者导入订阅、选节点、开代理的流程基本一样，可以确定的差别集中在三处：可选内核、界面风格、配置增强支持的语言。

## 它是什么、谁在维护

项目仓库是 `libnyanpasu/clash-nyanpasu`，由 GitHub 上的 `libnyanpasu` 组织维护，以 GPL-3.0 协议开源。README 的自我定位是一个多内核的代理管理器，带流量统计和 Material You 风格的界面。

技术上，桌面程序用 Rust 和 Tauri 编写，前端是网页技术。Tauri 应用靠系统自带的网页渲染组件画界面，所以在 Windows 上同样需要 WebView2 运行时。

## 和 Clash Verge Rev 的关系

旧版 Clash Verge（`zzzgydi/clash-verge`）停止更新并归档之后，社区里出现了不止一个接续的项目。[Clash Verge Rev](/clients/clash-verge-rev/) 是其中一个，Clash Nyanpasu 是另一个。Nyanpasu 的 README 在致谢里同时列出了 Clash Verge 和 Clash Verge Rev。

所以它们是同源、各自维护的两条线：不是同一个软件的两个版本，彼此的设置也不互通。

## 可以确定的差别

下表只列从两个项目的 README 能直接确认的内容，其余细节以各自仓库的说明为准。

| 对比项 | Clash Verge Rev | Clash Nyanpasu |
|---|---|---|
| 内核 | 内置 mihomo，可切换到 Alpha 版 | 多内核，可在 mihomo、Clash Rust 等之间选择 |
| 配置增强 | Merge（YAML）与 Script | YAML、JavaScript、Lua |
| 界面取向 | 可自定义主题色与 CSS | Material You 风格，主题可配置 |
| 文档 | 有独立的项目文档站 | 以仓库说明为主 |

关于多内核需要多说一句。Nyanpasu 的 README 明确提醒：不同内核的能力不一样，选了哪个内核，决定了哪些协议和运行时功能可用。如果订阅里有较新的协议，换到非 mihomo 的内核后可能出现节点不识别的情况。没有特别需求时，保持使用 mihomo 即可。各协议与内核的对应关系见[节点 proxies 字段说明](/config/proxies/)。

## 官方发布地址

GitHub 仓库：[libnyanpasu/clash-nyanpasu](https://github.com/libnyanpasu/clash-nyanpasu)，安装包在仓库的 Releases 页，按系统和芯片架构选择。

本站不提供安装包，也不链接任何第三方下载站。

## 导入订阅并开始使用

流程和其他桌面客户端一致。以下只描述步骤，界面上的具体文字以你安装的版本为准，不同版本可能略有差异。

1. **导入订阅**。打开配置（Profiles）页，新建或导入一份配置，粘贴订阅链接并确认，然后在列表里选中它。导入报错时看[订阅导入失败](/errors/subscription-import-failed/)。
2. **选节点**。打开代理（Proxies）页，在代理组里选一个延迟正常的节点。
3. **开代理**。在设置里打开系统代理；需要接管不读取系统代理的程序时，改用 TUN（虚拟网卡）模式。TUN 需要更高的系统权限，按客户端的提示授权或安装服务。

判断是否生效：访问一个需要代理的网站，同时在连接页能看到对应域名的记录。

## 配置增强怎么用

和 Clash Verge Rev 的思路一样：不直接改订阅下载下来的文件，而是另写一段内容，在订阅每次更新之后自动套用到配置上。Nyanpasu 的 README 写明可以用 YAML、JavaScript 和 Lua 来合并与变换配置。

YAML 方式适合覆盖或追加字段；脚本方式适合需要判断和批量处理的情况。配置字段本身的写法是内核决定的，与用哪个客户端无关，可以参考[覆写配置](/config/override/)。不过各客户端的脚本入口和函数约定不完全相同，从别处复制来的脚本要按 Nyanpasu 的说明检查一遍。

## 适合谁

- 喜欢 Material You 界面风格的人。
- 需要在 mihomo 与其他内核之间切换，做对比或测试的人。
- 习惯用 Lua 写配置处理脚本的人。

如果是第一次接触 Clash，Clash Verge Rev 有独立的项目文档站，遇到问题时可以对照的官方说明更多一些。不同平台该选什么，见[按平台选客户端](/guides/choose-client/)。两款都装了的话注意不要同时运行，否则会遇到[端口被占用](/errors/port-in-use/)。

使用代理工具请遵守所在地法律法规与所在网络的使用规定。
