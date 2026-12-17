---
title: "Clash DNS 配置：fake-ip、redir-host 与 nameserver-policy 逐项说明"
seoTitle: "Clash DNS 配置详解：fake-ip 原理与防 DNS 污染"
description: "逐项说明 Clash 配置文件里域名解析这一段：两种增强模式的区别、假地址的原理和它为什么能减少域名污染的影响、几类上游服务器各自负责解析什么、怎样按域名指定服务器，并给出一份格式合法、可以直接参考的常用示例。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash dns配置", "clash dns污染", "clash dns覆写", "clash dns resolve failed"]
summary: "常用做法是 fake-ip 模式加国内加密 DNS：走代理的域名交给节点远端解析，本地解析结果是否被污染就不再影响它们。"
faq:
  - q: "开了 fake-ip 之后 ping 出来是 198.18 开头的地址，正常吗？"
    a: "正常。那是内核临时分配的假地址，只在本机有意义，真实地址由内核在建立连接时另行处理。个别程序必须拿到真实地址才能工作，把它用到的域名写进 fake-ip-filter 即可。"
  - q: "nameserver 应该填国内的还是国外的 DNS？"
    a: "在 fake-ip 加规则分流的配置里，填国内可直连的加密 DNS 就可以。走代理的域名并不依赖本地解析结果，而直连的国内域名由国内 DNS 解析，得到的地址更就近。国外 DNS 直连往往不稳定，除非让它的查询经由代理发出。"
  - q: "redir-host 和 fake-ip 该选哪个？"
    a: "多数订阅和模板使用 fake-ip，它响应快，并且让走代理的域名避开本地解析。redir-host 返回真实地址，兼容性更直观，但每个域名都要先在本地解析一次，结果是否准确会直接影响分流。"
  - q: "配置里的 dns 段和客户端的 DNS 覆写是什么关系？"
    a: "DNS 覆写是图形客户端提供的开关，打开后用客户端里填的那套设置替换配置文件中的 dns 段，关闭则使用订阅自带的。两者写的是同一批字段，只是来源不同。"
related: ["/guides/dns-override/", "/errors/dns-resolve-failed/", "/config/tun/", "/config/sniffer/", "/errors/tun-no-internet/"]
order: 8
keys: ["dns", "enable", "listen", "ipv6", "enhanced-mode", "fake-ip-range", "fake-ip-filter", "default-nameserver", "nameserver", "fallback", "fallback-filter", "nameserver-policy", "proxy-server-nameserver", "respect-rules"]
---

`dns` 段控制 Clash 内核自己怎样解析域名：用哪种模式应答、向哪些服务器查询、哪些域名走专门的服务器。最关键的字段是 `enhanced-mode`。设为 `fake-ip` 时，内核对每个域名立刻返回一个假地址，走代理的域名最终交给节点服务器解析，本地查到的结果是否被污染也就不再影响它们。下面先给示例，再逐项说明。

## 一份常用示例

```yaml
dns:
  enable: true
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "*.lan"
    - "+.local"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
  nameserver-policy:
    "+.internal.example.com": "192.168.1.1"
```

最后一项 `nameserver-policy` 是演示写法，没有这类需求可以整段删掉。

## 基础开关

- `enable`：是否启用内核的 DNS 模块。为 `false` 时内核改用系统的 DNS 来解析。
- `listen`：DNS 服务的监听地址，如 `0.0.0.0:1053`，支持 UDP 和 TCP。只有需要让其他程序或设备把查询发到内核时才用得上，例如路由器场景。
- `ipv6`：为 `false` 时，对 IPv6 地址（AAAA 记录）的查询一律返回空结果。本地网络没有可用的 IPv6 时建议关闭。

## enhanced-mode：fake-ip 与 redir-host

可选值是 `fake-ip` 和 `redir-host`，官方文档写明默认为 `redir-host`。

### fake-ip 的原理

1. 应用查询某个域名，内核不去真正解析，而是从 `fake-ip-range` 指定的地址段里取一个地址立刻返回，并记下"这个假地址对应这个域名"。
2. 应用向假地址发起连接，连接进入内核。
3. 内核根据假地址查回域名，用域名去匹配规则。
4. 规则判定走代理：内核把域名原样交给节点服务器，由远端解析并连接。规则判定直连，或者匹配过程中遇到需要 IP 的规则：这时内核才用 `nameserver` 做一次真实解析。

### 为什么能减少 DNS 污染的影响

DNS 污染指本地网络返回了错误的解析结果。在上面的流程里，走代理的域名自始至终没有用到本地的解析结果：应用拿到的是假地址，真实解析发生在节点服务器一侧。本地 DNS 返回什么，对这些连接都没有影响。

这有两个前提。第一，该域名能被域名类规则命中并指向代理；如果它一路走到不带 `no-resolve` 的 IP 规则，内核仍会在本地解析一次，并拿可能被污染的结果去判断，规则的排列见[规则顺序](/config/rules/)。第二，应用的 DNS 查询确实到了内核手里，这通常靠 [TUN](/config/tun/) 的 `dns-hijack` 实现。只开系统代理时，浏览器直接把域名交给代理端口，同样不依赖本地解析，但不走系统代理的程序不在此列。

### fake-ip-range 与 fake-ip-filter

`fake-ip-range` 是假地址所用的地址段，示例值 `198.18.0.1/16` 属于保留地址，一般不需要改，除非与所在网络的实际网段冲突。

`fake-ip-filter` 是例外名单：列在里面的域名不返回假地址，而是返回真实解析结果。需要它的典型情况是程序必须拿到真实地址才能工作，比如局域网内的设备发现、部分联机游戏和系统的联网检测。条目支持通配符，`*` 匹配一级，`+.` 匹配域名本身和所有子域名。配套的 `fake-ip-filter-mode` 默认是 `blacklist`（名单内不用假地址），也可以改成 `whitelist`（只有名单内才用假地址）。

### redir-host

内核照常解析域名，把真实地址返回给应用。连接进来时只有 IP，要想按域名分流，就得依靠解析时留下的对应关系，或者开启[域名嗅探](/config/sniffer/)。每个域名都要在本地解析一次，结果是否准确直接影响后续的分流。

## 几类上游服务器

| 字段 | 负责解析什么 |
|---|---|
| `default-nameserver` | 其他 DNS 服务器自身的域名，只能填 IP 形式的地址 |
| `nameserver` | 默认的解析服务器，绝大多数查询由它完成 |
| `proxy-server-nameserver` | 只用于解析节点服务器的域名 |
| `fallback` | 后备服务器，与 `nameserver` 同时查询，由 `fallback-filter` 决定采用谁的结果 |

**`default-nameserver`** 解决的是先有鸡还是先有蛋的问题：`nameserver` 里写的加密 DNS 地址本身带域名（示例中的 `dns.alidns.com`），要先把这个域名解析出来才能使用。所以这里必须填 IP。

**`nameserver`** 可以写普通 IP，也可以写 `https://` 开头的 DoH 或 `tls://` 开头的 DoT 地址。加密 DNS 能防止查询在传输途中被篡改。

**`proxy-server-nameserver`** 不填时，节点域名按普通域名的流程解析。建议单独填一个国内可直连的服务器：节点域名解析不出来，所有节点都会超时，这是 [dns resolve failed](/errors/dns-resolve-failed/) 的常见成因之一。

**`fallback` 与 `fallback-filter`** 是较早的一套防污染思路。配置了 `fallback` 后，内核同时向两组服务器查询；`fallback-filter` 默认按 GeoIP 判断，`geoip-code` 默认是 `CN`：`nameserver` 返回的地址属于该地区就直接采用，否则认为结果不可信，改用 `fallback` 的结果。其下还有 `ipcidr`（结果落在这些地址段视为被污染）和 `domain`（这些域名直接用 `fallback`）。在 fake-ip 加规则分流的配置里它不是必需的，很多配置已经不写这一组。

## nameserver-policy：按域名指定服务器

为特定域名指定专用的服务器，优先级高于 `nameserver` 和 `fallback`。键可以是带通配符的域名，也可以是 `geosite:分类名` 或 `rule-set:规则集名`；值是一个服务器地址，或一个地址列表。

```yaml
dns:
  nameserver-policy:
    "+.internal.example.com": "192.168.1.1"
    "geosite:cn":
      - https://dns.alidns.com/dns-query
      - https://doh.pub/dns-query
```

常见用途：公司或学校的内网域名交给内网 DNS，某一类域名固定用某组服务器。

## respect-rules

设为 `true` 后，内核发出的 DNS 查询连接本身也按分流规则选择出口，例如发往国外 DNS 的查询经由代理。官方文档写明它需要同时配置 `proxy-server-nameserver`，否则解析节点域名要先连上节点，而连上节点又要先解析域名，会陷入循环。

## DNS 段什么时候真正起作用

- **只开系统代理：** 内核的 DNS 主要用于解析节点域名、直连的域名，以及为 IP 规则做解析。
- **开了 TUN：** 配合 `dns-hijack`，系统发出的 DNS 查询都会被交给这个模块，`dns` 段写错会表现为所有网页都打不开，排查见 [TUN 模式无法上网](/errors/tun-no-internet/)。

图形客户端通常提供"DNS 覆写"开关，用客户端里的设置替换订阅自带的 `dns` 段，是否该开见[DNS 覆写要不要开](/guides/dns-override/)。
