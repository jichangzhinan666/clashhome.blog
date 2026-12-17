---
title: "Clash TUN 模式配置：stack、auto-route、dns-hijack 逐项说明"
seoTitle: "Clash TUN 模式配置：协议栈、自动路由与 DNS 劫持"
description: "逐项说明 Clash 配置文件里虚拟网卡这一段的字段：协议栈的几种取值、自动路由、自动重定向、自动选择出口网卡、域名查询劫持、严格路由和最大传输单元，讲清开启它需要什么系统权限，以及它必须和域名解析一段配合才能正常工作。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash tun模式配置", "clash tun模式怎么开", "clash tun模式 无法上网", "clash tun模式是什么"]
summary: "TUN 靠虚拟网卡接管整机流量，需要管理员权限，并且 dns 段必须同时启用，否则域名打不开。"
faq:
  - q: "TUN 模式需要自己写这段配置吗？"
    a: "用图形客户端的话一般不需要。客户端设置里有 TUN 或虚拟网卡模式的开关，打开时会自动把 tun 段写进运行配置。只有直接运行内核，或者想调整协议栈、严格路由这些细节时，才需要手动编辑。"
  - q: "stack 选 system、gvisor 还是 mixed？"
    a: "没有遇到问题时，保持客户端或官方文档的默认值即可。出现个别应用连不上、联机类应用异常或速度不理想时，再换一个取值对比。选 system 或 mixed 时要注意系统防火墙可能拦截，需要放行内核程序。"
  - q: "开了 TUN 之后所有网页都打不开，先查什么？"
    a: "先查 DNS。确认 dns 段的 enable 为 true，并且 tun 段里写了 dns-hijack。其次确认内核以管理员权限或服务模式运行，虚拟网卡确实创建成功。再看 auto-detect-interface 是否选对了出口网卡。"
related: ["/guides/tun-mode/", "/errors/tun-no-internet/", "/errors/service-mode-install-failed/", "/config/dns/", "/config/sniffer/"]
order: 9
keys: ["tun", "enable", "stack", "auto-route", "auto-redirect", "auto-detect-interface", "dns-hijack", "strict-route", "mtu"]
---

`tun` 段用来开启 TUN 模式：内核创建一块虚拟网卡，并修改系统路由，让本机流量先进入这块网卡，再由内核按规则分流。和系统代理相比，它不依赖应用是否愿意使用代理设置，能接管不遵守系统代理的程序以及 UDP 流量。最小的可用写法是下面这几项，同时 `dns` 段必须处于启用状态。

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53
    - tcp://any:53
  strict-route: true

dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - 223.5.5.5
```

## 和系统代理的本质区别

系统代理是"告诉应用去找代理端口"，听不听由应用决定；TUN 是在网络层把流量收进来，应用无需配合，也无法绕开。两者的适用场景和开启步骤见 [TUN 模式是什么、怎么开](/guides/tun-mode/)，本页只讲字段。

## 字段说明

### enable

是否启用 TUN。图形客户端里的 TUN（虚拟网卡）模式开关控制的就是这一项，客户端通常会用自己的设置覆盖配置文件里的值。

### stack：协议栈

决定进入虚拟网卡的数据包由谁来处理。

| 取值 | 含义 |
|---|---|
| `system` | 使用操作系统的协议栈，官方文档称其更稳定、全面，资源占用较低 |
| `gvisor` | 在用户空间实现的协议栈，隔离性更好 |
| `mixed` | 混合：TCP 用 `system`，UDP 用 `gvisor` |

官方文档目前还列出了第四个取值 `mips`，说明是 mihomo 自研的协议栈，并写明建议并默认使用它。这是后加入的选项，客户端内置的内核较旧时可能不认识这个值，这种情况下在上面三个里选。默认值随内核更新有过变化，以[官方文档](https://wiki.metacubex.one/config/inbound/tun/)和所用客户端的说明为准。

文档还提醒：使用 `system` 或 `mixed` 时，如果系统防火墙拦截了内核程序，TUN 会无法工作，需要在防火墙里放行。

### auto-route

自动设置全局路由，把流量引入虚拟网卡。不开它，网卡虽然建好了，却没有流量进来，等于没开。除非打算自己手动配置路由，否则保持 `true`。

### auto-redirect（仅 Linux）

自动配置 iptables 或 nftables 来重定向 TCP 连接，需要同时开启 `auto-route`。仅支持 Linux，主要用于把 Linux 设备当作网关或路由器的场景，Windows 和 macOS 上不要写。

### auto-detect-interface

自动选择流量的出口网卡。内核自己发出的连接必须从真实网卡出去，否则会再次被路由回虚拟网卡，形成回环。一般保持 `true`。官方文档建议，同时连着多个出口网卡的设备（例如有线和无线都接入）手动指定出口网卡，对应的是通用字段 `interface-name`。

### dns-hijack

把匹配到的 DNS 流量交给内核的 DNS 模块处理。写法是 `地址:端口`，不写协议时按 UDP 处理：

- `any:53`：劫持发往任意地址 53 端口的 UDP 查询。
- `tcp://any:53`：劫持 TCP 的 DNS 查询。

它是 TUN 模式下 fake-ip 能工作的关键：应用的 DNS 查询被内核接住，才能返回假地址并记录域名。相应地，[dns 段](/config/dns/)必须 `enable: true`，否则被劫持的查询无人应答，表现为能连 IP 却打不开任何域名。

文档列出了几种劫持不到的情况：macOS 和 Windows 上无法自动劫持发往局域网地址的 DNS；Android 开启"私人 DNS"后无法劫持。浏览器自带的安全 DNS（DoH）走的是加密的 HTTPS 连接，同样不在劫持范围内，这类连接要靠[域名嗅探](/config/sniffer/)还原域名。

### strict-route

在 `auto-route` 的基础上启用更严格的路由规则。按官方文档的说明，在 Linux 上它让不支持的网络不可达，使所有连接都经过 TUN，防止地址泄漏；在 Windows 上它会添加防火墙规则来阻止 DNS 泄漏。代价是可能影响一些同样使用虚拟网卡的软件，文档点名了 VirtualBox。遇到虚拟机、其他 VPN 类软件在开启 TUN 后异常，可以先把这一项关掉对比。

### mtu

最大传输单元。官方文档的说法是它会影响极限状态下的速率，一般用户保持默认即可，也就是不写这一项。只有在明确遇到大包传输异常时才值得调整。

### 其他字段

`device` 指定虚拟网卡的名称（macOS 上必须以 `utun` 开头）；`route-address` 与 `route-exclude-address` 自定义哪些地址段进入或不进入 TUN；`include-interface`、`exclude-interface` 按网卡限定范围；Android 上还有按应用包名筛选的 `include-package`、`exclude-package`。这些字段普通桌面场景用不到，写法以官方文档为准。

## 需要的权限

创建虚拟网卡和修改路由表都是系统级操作，内核必须有相应权限：

- **Windows：** 需要以管理员身份运行，或者通过客户端提供的服务模式由系统服务来启动内核。服务装不上的情况见[无法安装服务模式](/errors/service-mode-install-failed/)。
- **macOS 与 Linux：** 需要 root 或等效的权限，图形客户端通常通过安装辅助服务或在开启时请求授权来获得。
- **Android：** 由客户端通过系统的 VPN 接口实现，首次开启时系统会弹出 VPN 连接请求，不需要 root。

权限不足时，常见表现是 TUN 开不起来，日志里出现与创建网卡或权限相关的报错。不同客户端、不同版本的提示文字可能略有差异。

## 常见问题的对应字段

- **打开后完全断网：** 先查 `dns` 段是否启用、`dns-hijack` 是否写了，再查 `auto-detect-interface`。
- **个别应用或游戏异常：** 换一个 `stack` 取值对比。
- **虚拟机、其他 VPN 类软件受影响：** 尝试关闭 `strict-route`。
- **规则里的域名匹配不上、连接列表里只显示 IP：** 检查 DNS 是否为 fake-ip，或开启域名嗅探。

逐步排查流程见 [TUN 模式无法上网](/errors/tun-no-internet/)。请遵守所在地法律法规与所在网络的使用规定。
