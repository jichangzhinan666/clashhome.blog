---
title: "Clash TUN 模式无法上网、一开就断网怎么办"
seoTitle: "Clash TUN 模式无法上网、一开就断网或开了无效的原因与排查"
description: "Clash 打开 TUN 模式后断网、网页全部打不开，或者开了却没有接管流量？本页按权限与服务模式、其他 VPN 冲突、dns-hijack 与 dns 段、auto-route、stack 与防火墙的顺序逐步排查，并简述手机热点和共享场景下 TUN 的局限。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash tun模式 无法上网", "clash tun模式断网", "clash tun模式怎么开", "clash tun 热点"]
summary: "TUN 一开就断网，先查三件事：内核有没有管理员权限、DNS 有没有被接管、有没有别的 VPN 在抢路由。"
faq:
  - q: "TUN 模式必须安装服务模式吗？"
    a: "不一定。TUN 需要的是内核以管理员或 root 权限运行，服务模式只是获得这种权限的一种方式。服务模式装不上时，以管理员身份运行客户端也能满足条件。"
  - q: "开了 TUN 之后还要开系统代理吗？"
    a: "不需要。TUN 在网络层接管流量，已经覆盖了系统代理的范围。排查 TUN 问题时可以先把系统代理关掉，避免两种方式互相干扰判断。"
  - q: "电脑开了 TUN，连电脑热点的手机能跟着走代理吗？"
    a: "不能保证。热点转发的流量是否进入虚拟网卡取决于操作系统的转发与路由行为。更确定的做法是开启局域网连接，在手机的 Wi-Fi 设置里手动填写代理地址和端口。"
related: ["/config/tun/", "/guides/tun-mode/", "/errors/service-mode-install-failed/", "/errors/dns-resolve-failed/", "/config/dns/"]
signatures: ["tun模式无法上网", "tun模式断网", "tun模式无效", "start tun listening error", "operation not permitted", "access is denied"]
category: "系统代理与 TUN"
---

TUN 模式一开就断网，最常见的是三件事：内核没有管理员权限，虚拟网卡没建起来；DNS 没被接管，域名解析不出来；另一个 VPN 或虚拟网卡在抢路由。开了却“无效”，则多半是 `auto-route` 没开，流量没进虚拟网卡。

## 先按现象分流

| 现象 | 优先怀疑 |
|---|---|
| 开关打不开，或打开后自己关掉 | 权限、服务模式 |
| 打开后所有网站都打不开 | DNS 未接管、VPN 冲突、防火墙 |
| 打开了但流量不经过 Clash | `auto-route`、出口网卡 |
| 只有个别程序异常 | `stack`、`strict-route` |

TUN 是让内核创建一块虚拟网卡、在网络层接管流量的模式，概念和开启方式见 [TUN 模式是什么](/guides/tun-mode/)，本页只讲排错。

## 逐步排查

### 1. 权限：虚拟网卡建起来了吗

创建虚拟网卡和修改路由需要管理员（root）权限。日志里出现 `Start TUN listening error`，后面跟着 `Access is denied` 或 `operation not permitted`，就是权限不够。

解决办法是安装服务模式，或以管理员身份运行客户端，详见 [无法安装服务模式](/errors/service-mode-install-failed/)。

判断标准：打开 TUN 后，在 `ipconfig`（Windows）或 `ifconfig`（macOS、Linux）的输出里能看到一块新增的虚拟网卡算正常；没有，就还是权限或启动失败的问题，继续看日志。

### 2. 退出其他 VPN 和虚拟网卡软件

其他 VPN 客户端、游戏加速器、另一个开着 TUN 的代理软件，都会修改系统路由表。两边同时接管默认路由，结果通常是全部断网。逐个退出后重新开关一次 TUN；能恢复，就说明是冲突，二者只能留一个。

### 3. DNS：有没有被接管

TUN 模式下，系统发出的 DNS 查询需要被 `dns-hijack` 转交给内核自带的 DNS 模块，而这个模块只有在 `dns` 段 `enable: true` 时才工作。两者缺一个，表现都是“网卡在、网页打不开”。一份可用的最小组合：

```yaml
tun:
  enable: true
  stack: mixed
  auto-route: true
  auto-detect-interface: true
  dns-hijack:
    - any:53
    - tcp://any:53
dns:
  enable: true
  enhanced-mode: fake-ip
  nameserver:
    - 223.5.5.5
    - 119.29.29.29
```

验证方法：执行 `nslookup example.com`。在 fake-ip 模式下返回 `198.18` 开头的地址，说明查询已经进了内核；超时或返回真实地址，说明没被接管。

两个容易漏的点：

- 官方文档说明，在 Windows 和 macOS 上无法自动劫持发往局域网地址的 DNS 请求。如果网卡的 DNS 是路由器地址（如 `192.168.1.1`），可以把它改成一个公网 DNS 地址后再试。
- 图形客户端里的 DNS 覆写（不同版本的文字可能略有差异）可能替换掉订阅自带的 `dns` 段，覆写里没启用 DNS 也会出同样的问题，见 [DNS 覆写要不要开](/guides/dns-override/)。

各字段含义见 [TUN 字段](/config/tun/)；日志里已经出现解析报错时，转到 [dns resolve failed](/errors/dns-resolve-failed/)。

### 4. auto-route 与 auto-detect-interface

`auto-route` 负责把系统流量路由进虚拟网卡，没开就是“开了无效”。`auto-detect-interface` 负责自动选择真实的出口网卡，避免内核自己发出的流量又被送回虚拟网卡形成回环。电脑上同时有有线、无线、虚拟机网卡时，自动识别可能选错，这时可以用顶层的 `interface-name` 手动指定出口网卡。

### 5. stack 与防火墙

`stack` 决定虚拟网卡使用哪种协议栈，常见取值有 `system`、`gvisor`、`mixed`，完整取值和默认值以官方文档为准。官方文档提到，系统防火墙开启时 `system` 和 `mixed` 可能无法工作，需要在防火墙里放行内核程序。不方便改防火墙时，把 `stack` 换成 `gvisor` 再试。

### 6. strict-route

`strict-route` 会启用更严格的路由来减少泄漏，但可能让虚拟机等软件的网络异常。只有个别程序出问题时，关掉它对比一次。

## 手机热点与共享场景

电脑上的 TUN 接管的是本机发出的流量。通过电脑热点接入的设备，流量是否进入虚拟网卡取决于系统的转发与路由行为，并不保证；手机上开着 Clash 再开热点，热点下的设备通常也不走代理。想让其他设备用上代理，更确定的办法是 [局域网共享](/guides/lan-sharing/)：开启局域网连接，在对方设备上手动填写代理地址和端口。

## 还不行怎么办

关掉 TUN，只开系统代理试一次。系统代理下也不通，问题在节点或规则，与 TUN 无关。系统代理正常而 TUN 不通，把日志级别调到 `debug` 重新开关一次 TUN，重点看虚拟网卡启动和 DNS 相关的报错行。
