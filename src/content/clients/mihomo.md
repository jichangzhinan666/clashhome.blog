---
title: "mihomo 是什么：Clash Meta 内核与命令行运行方法"
seoTitle: "mihomo 是什么：Clash Meta 内核与 Linux 运行"
description: "mihomo 原名 Clash Meta，是现在多数 Clash 图形客户端内置的代理内核。本页说明官方仓库与文档地址、什么人需要直接用内核，以及在 Linux 上命令行运行、接入面板、用 systemd 托管的做法。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["mihomo", "mihomo内核", "mihomo是什么", "clash meta", "clash linux"]
summary: "mihomo 就是原来的 Clash Meta 内核，多数图形客户端里跑的都是它；只有服务器、软路由等无界面环境才需要用命令行单独运行。"
faq:
  - q: "mihomo 和 Clash Meta 是一个东西吗？"
    a: "是同一个项目，Clash Meta 是它原来的名字，后来改名为 mihomo。旧教程里说的 Clash Meta 内核、Meta 内核，指的都是它。"
  - q: "普通用户需要单独安装 mihomo 吗？"
    a: "不需要。Clash Verge Rev、Clash Party 这类图形客户端已经内置了 mihomo，装好客户端就有了内核。只有在没有图形界面的环境里，才需要自己下载内核用命令行运行。"
  - q: "只运行内核，订阅怎么更新？"
    a: "内核没有图形客户端里的导入订阅按钮。常见做法是自己写一份配置，用 proxy-providers 把订阅链接作为节点来源，并设置更新间隔，由内核定时拉取。"
  - q: "Linux 桌面用户也要用命令行吗？"
    a: "不必。有桌面环境的 Linux 可以直接安装支持 Linux 的图形客户端，由客户端管理内核。命令行方式主要面向服务器和软路由。"
related: ["/guides/what-is-clash/", "/config/structure/", "/config/tun/", "/clients/openclash/", "/errors/log-errors/"]
repo: "MetaCubeX/mihomo"
kind: "内核"
platforms: ["Linux", "Windows", "macOS"]
status: "active"
---

mihomo 是一个开源的代理内核，原名 Clash Meta，由 MetaCubeX 维护。现在多数 Clash 系图形客户端里，真正负责读取配置、匹配规则、转发流量的就是它。普通用户装好图形客户端就已经在用 mihomo，不需要单独接触；只有在没有图形界面的 Linux 服务器、软路由上，才需要用命令行直接运行内核。

## 它是什么、谁在维护

Clash 这套工具分成内核和客户端两层：内核是一个没有界面的程序，客户端是套在外面的图形界面。两层的关系见 [Clash 是什么](/guides/what-is-clash/)。

原版 Clash 内核的仓库（`Dreamacro/clash`）现在已经无法访问。mihomo 沿用了 Clash 的配置格式，并在此基础上持续增加新的协议和功能，例如 vless、hysteria2、tuic 这些旧内核不认识的协议。本站的配置手册就是以 mihomo 的字段为准编写的。

- GitHub 仓库：[MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo)，可执行文件在仓库的 Releases 页，按操作系统和处理器架构区分。
- 官方文档：[wiki.metacubex.one](https://wiki.metacubex.one/)，字段含义与默认值以它为准。

本站不提供内核文件下载。

### 点开仓库看到的是一个 Python 项目？

第一次打开 `MetaCubeX/mihomo` 的人常常以为走错了地方：仓库首页显示的是一份与代理无关的 Python 项目说明。地址没有错。这个仓库的默认分支（`main`）放的就是这份说明，内核源码在另外两个分支里：`Meta` 是稳定分支，`Alpha` 是开发分支，两个分支的许可证文件都是 GPL-3.0。可执行文件则始终在 Releases 页，文件名以 `mihomo-` 开头并带有系统与架构。

所以判断自己有没有找对地方，看的是三件事：地址是 `github.com/MetaCubeX/mihomo`、切到 `Meta` 分支能看到内核的说明、Releases 页的文件名以 `mihomo-` 开头。本站在页首“项目现状”里标注的核对日期，就是通过 GitHub 公开接口确认这几项的日期。

## 什么人需要直接用内核

- 在没有桌面环境的 Linux 服务器上需要代理，例如拉取代码和镜像。
- 在软路由或旁路设备上自己搭建透明代理，不想用现成插件。
- 想完全手写并掌控配置，不需要图形界面替自己做决定。

反过来，在 Windows、macOS 或带桌面的 Linux 上日常使用，直接装 [Clash Verge Rev](/clients/clash-verge-rev/) 这样的图形客户端更省事，内核由客户端负责启动和更新。

## 用命令行运行

1. 从仓库 Releases 页取得与系统、架构对应的可执行文件，放到一个固定位置并赋予执行权限。下面假定它已经能以 `mihomo` 这个命令名调用。
2. 准备一个配置目录，把配置文件命名为 `config.yaml` 放进去。没有现成配置的话，可以从[最小配置模板](/config/template/)改起。
3. 用 `-d` 参数指定配置目录启动：

```bash
mihomo -d /etc/mihomo
```

`/etc/mihomo` 只是示例，换成你自己的目录。另有两个常用参数：`-f` 直接指定某个配置文件，`-t` 只检查配置是否合法而不真正启动，改完配置后先用它验一遍比较稳妥。

怎样算正常：终端里的日志显示已在配置的端口上开始监听，没有 `error` 或 `fatal` 级别的输出。常见的不正常情况有三种：

- 提示 YAML 解析错误，说明配置文件格式有问题，多半是缩进或类型写错。
- 提示 `bind: address already in use`，说明端口被别的程序占了，见[端口被占用](/errors/port-in-use/)。
- 卡在下载 GEO 数据文件。内核首次启动时会尝试下载规则要用到的地理数据库，服务器访问不到下载地址时会失败，需要手动把文件放进配置目录，文件名和位置以官方文档为准。

## 用面板管理

内核自身没有界面，但提供了一个控制接口，网页面板通过它查看连接、切换节点。在配置里打开接口：

```yaml
external-controller: "127.0.0.1:9090"
secret: "your-password"
external-ui: "ui"
```

- `external-controller` 是控制接口的监听地址。只在本机使用就保持 `127.0.0.1`；需要从局域网其他设备打开面板时才改成对外监听。
- `secret` 是访问密钥。接口一旦对外监听就必须设置，否则任何能连到该端口的人都能控制你的内核。在公网服务器上尤其不要把这个端口暴露出去。
- `external-ui` 指向一个存放面板静态文件的目录。MetaCubeX 维护的面板叫 metacubexd，把它的文件放进这个目录后，就可以通过控制接口的地址在浏览器里打开。

这几个字段的完整说明见[通用字段](/config/general/)。

订阅怎么办：内核没有“导入订阅”的按钮。要让节点自动更新，在自己的配置里用[节点集 proxy-providers](/config/proxy-providers/) 引用订阅链接即可。

## 交给 systemd 托管

在终端里直接运行，关掉终端进程就结束了。长期运行应当交给系统的服务管理器。下面是一个最小的 systemd 单元文件示例，保存为 `/etc/systemd/system/mihomo.service`，其中的两个路径换成你实际的位置：

```ini
[Unit]
Description=mihomo daemon
After=network.target

[Service]
Type=simple
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
Restart=always

[Install]
WantedBy=multi-user.target
```

然后重新加载并启用：

```bash
systemctl daemon-reload
systemctl enable --now mihomo
systemctl status mihomo
journalctl -u mihomo -f
```

`status` 显示 `active (running)` 即为正常；反复重启的话，用最后一条命令看日志里的报错。

这个示例没有指定运行用户，服务以 root 身份运行。如果要改成普通用户并使用 TUN，还需要给进程授予网络相关的权能，官方文档的[服务配置示例](https://wiki.metacubex.one/startup/service/)里有更完整的写法。

使用代理工具请遵守所在地法律法规与所在网络的使用规定。
