---
title: "Clash 节点 proxies 怎么写：通用字段、协议类型与内核支持"
seoTitle: "Clash 节点 proxies 写法：协议类型与内核支持对照"
description: "说明 Clash 配置文件里节点列表的写法：每个节点都有的名称、类型、服务器、端口等通用字段，各种协议类型分别是什么、哪些只有 mihomo 内核才支持，带 REALITY 的节点长什么样，以及为什么普通用户通常不需要手写这一段。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash配置文件", "clash无法切换到此配置文件 proxy 0", "clash订阅转换 reality", "mihomo内核"]
summary: "节点至少有名称、类型、服务器、端口四项，其余随协议而定；vless、hysteria2、tuic 只有 mihomo 内核支持。"
faq:
  - q: "节点信息可以自己随便编一个吗？"
    a: "不可以。服务器地址、端口、密码或 UUID、加密方式、传输层参数都必须与服务端一一对应，任何一项对不上都连不通。手册和模板里出现的 example.com、your-password 只是占位值。"
  - q: "为什么导入订阅时提示 unsupport proxy type？"
    a: "说明订阅里有当前内核不认识的协议类型，常见于用停止维护的原版内核客户端去加载含 vless、hysteria2、tuic 的订阅。换用基于 mihomo 内核的客户端即可，不需要改节点本身。"
  - q: "节点的 name 可以重复吗？"
    a: "不可以，名称必须唯一。代理组和规则都是按名称来引用节点的，重名会导致配置加载失败。合并多个来源的节点时尤其要注意。"
related: ["/config/proxy-groups/", "/config/proxy-providers/", "/errors/unsupport-proxy-type/", "/clients/mihomo/", "/guides/subscription-convert/"]
order: 3
keys: ["proxies", "name", "type", "server", "port", "udp", "ip-version", "dialer-proxy", "reality-opts"]
---

`proxies` 是配置文件里的节点列表。每个节点是列表中的一项，至少包含 `name`、`type`、`server`、`port` 四个通用字段，其余字段由协议类型决定。mihomo 内核支持的协议比原版 Clash 内核多出不少，vless、hysteria2、tuic 等类型只有它认识。绝大多数情况下这一段由订阅自动生成，不需要手写。

## 通用字段

| 字段 | 是否必填 | 说明 |
|---|---|---|
| `name` | 必填 | 节点名称，必须唯一，代理组和规则靠它引用节点 |
| `type` | 必填 | 协议类型，见下文对照表 |
| `server` | 必填 | 服务器地址，域名或 IP |
| `port` | 必填 | 服务器端口 |
| `udp` | 可选 | 是否允许 UDP 经过该节点，文档写明默认 `false`；基于 UDP 的协议默认开启 |
| `ip-version` | 可选 | 出站使用的 IP 版本，可选 `dual`、`ipv4`、`ipv6`、`ipv4-prefer`、`ipv6-prefer`，默认 `dual` |
| `dialer-proxy` | 可选 | 让本节点的连接先经过另一个节点或代理组，用于链式代理 |

此外还有 `interface-name`、`routing-mark`、`tfo`、`mptcp`、`smux` 等通用字段，分别对应出站网卡、路由标记、TCP Fast Open、多路径 TCP 和多路复用，普通场景用不到，需要时以[官方文档](https://wiki.metacubex.one/config/proxies/)为准。

下面是两个节点的写法，一个 Shadowsocks，一个带 REALITY 的 VLESS，所有值都是占位：

```yaml
proxies:
  - name: "示例-ss"
    type: ss
    server: example.com
    port: 443
    cipher: aes-256-gcm
    password: "your-password"
    udp: true

  - name: "示例-vless-reality"
    type: vless
    server: example.com
    port: 443
    uuid: 00000000-0000-0000-0000-000000000000
    flow: xtls-rprx-vision
    tls: true
    servername: www.example.com
    client-fingerprint: chrome
    reality-opts:
      public-key: your-public-key
      short-id: your-short-id
    network: tcp
    udp: true
```

写节点时有三点格式上的要求。第一，每个节点以 `- ` 开头，同一个节点的所有字段必须对齐在同一缩进层级。第二，名称里有冒号、井号、方括号，或者以竖线等特殊符号开头时，要用引号包起来；拿不准就一律加引号，不会有副作用。第三，`port` 是数字，不要加引号；密码如果是纯数字，反而要加引号，避免被当成数字处理。

## 协议类型与内核支持

| `type` | 一句话说明 | 内核要求 |
|---|---|---|
| `ss` | Shadowsocks，用加密方式 `cipher` 和 `password` 认证 | 原版与 mihomo 均可 |
| `ssr` | ShadowsocksR，Shadowsocks 的一个分支 | 原版与 mihomo 均可 |
| `vmess` | 出自 V2Ray 项目，用 `uuid` 认证，常搭配 WebSocket、gRPC 等传输层 | 原版与 mihomo 均可 |
| `trojan` | 流量外观是普通 TLS，用 `password` 认证 | 原版与 mihomo 均可 |
| `http` / `socks5` | 把一个现成的 HTTP 或 SOCKS5 代理当作节点 | 原版与 mihomo 均可 |
| `vless` | 比 VMess 更精简，用 `uuid` 认证，可配合 `xtls-rprx-vision` 流控与 REALITY | 仅 mihomo |
| `hysteria2` | 基于 QUIC，走 UDP，用 `password` 认证 | 仅 mihomo |
| `tuic` | 基于 QUIC，走 UDP，用 `uuid` 和 `password` 认证 | 仅 mihomo |
| `wireguard` | 把 WireGuard 隧道当作出站，用密钥对认证 | 仅 mihomo |
| `anytls` | 较新的基于 TLS 的协议，用 `password` 认证 | 仅 mihomo |

表里只列了常见类型。mihomo 还支持 `hysteria`、`snell`、`ssh`、`mieru` 等，完整列表和每种协议的专属字段以官方文档为准。"仅 mihomo"一栏指的是开源的原版 Clash 内核不支持该类型，而原版内核的仓库如今已无法访问，基于它的老客户端也大多不再更新。

### 类型不被支持时会怎样

内核加载配置时会逐个解析节点，遇到不认识的 `type` 就整份配置加载失败，报错里带有 `unsupport proxy type` 字样，前面的 `proxy 0` 之类的编号表示出错的是第几个节点（从 0 开始数）。这不是节点坏了，而是内核不认识这个协议，处理方法见 [unsupport proxy type](/errors/unsupport-proxy-type/)。当前可用的内核与客户端见 [mihomo 内核](/clients/mihomo/)。

### 关于 REALITY

REALITY 不是独立的协议类型，而是 VLESS 等协议的一种 TLS 方案。写法是在节点里加上 `reality-opts`，其下有 `public-key` 和 `short-id` 两个字段，同时配上 `client-fingerprint` 指定模拟哪种浏览器的 TLS 指纹。经过[订阅转换](/guides/subscription-convert/)之后节点数量变少、带 REALITY 的节点消失，通常是转换工具不支持这些字段，把整个节点丢掉了。

## 协议之外的三组常见字段

除了认证信息，节点上经常还能看到下面三组字段，它们在多种协议之间通用，读懂之后大部分订阅里的节点都能看明白。

**TLS 相关。** `tls` 表示是否启用 TLS；`servername`（部分协议里写作 `sni`）是握手时声明的服务器名称，不写时一般取 `server` 的值；`client-fingerprint` 指定模拟哪种客户端的 TLS 指纹；`skip-cert-verify` 为 `true` 时跳过证书校验。最后一项会让连接失去对服务器身份的验证，除非节点提供方明确要求，否则不要自己加上。

**传输层。** `network` 指定承载协议的传输方式，VLESS 文档列出的取值有 `tcp`、`ws`、`http`、`h2`、`grpc`、`xhttp`，不写时按 `tcp` 处理。选了 `ws` 或 `grpc` 之后，还需要在 `ws-opts`、`grpc-opts` 里填写路径、请求头或服务名，这些值同样必须与服务端一致。

**UDP。** `udp` 没有打开的节点不转发 UDP 流量。语音通话、部分游戏和 QUIC 依赖 UDP，遇到这类应用在某个节点上异常，可以先确认该节点的 `udp` 是否为 `true`，以及服务端是否支持。

## 分享链接不是配置

节点也常以 `ss://`、`vless://` 这类分享链接的形式流传。这是另一种表示方式，一行链接里编码了上面这些字段，但它不是 Clash 配置的格式，不能直接粘贴进 `proxies` 段。要么使用服务商提供的 Clash 订阅地址，要么借助转换工具把链接转成 YAML 字段，转换前后的字段应当一一对应。

## 为什么通常不手写这一段

- **参数必须和服务端完全一致。** 地址、端口、密码、UUID、加密方式、传输层设置，错一个字符就连不通，而且日志里往往只显示超时，很难看出是哪一项写错。
- **节点会变。** 服务商增减节点、更换地址是常事，订阅更新能自动跟上，手写的内容不会。
- **订阅里已经写好了。** 正规的 Clash 订阅下发的就是完整的 `proxies` 列表，客户端导入即可使用。

需要手写的情况主要有两种：一是有自建的服务器，二是想在订阅之外额外加一两个节点。后一种不要直接改订阅文件，更新时会被覆盖，应当通过[覆写](/config/override/)把节点追加进去，或者把它们放进一个本地文件，作为[节点集](/config/proxy-providers/)引入。

节点写好之后并不会自动被使用，还要在[代理组](/config/proxy-groups/)里引用它，规则再指向代理组，流量才会真正走到这个节点上。
