---
title: "Clash 报 proxy 0: unsupport proxy type 怎么解决"
seoTitle: "Clash unsupport proxy type 原因与解决办法"
description: "报错 proxy 0: unsupport proxy type 表示配置里第一个节点的协议不被当前内核支持，常见于仍在使用原版内核的旧客户端。本页解释数字和协议名的含义，并给出更换内核与调整订阅链接两种解决办法。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash无法切换到此配置文件 proxy 0", "unsupport proxy type", "proxy 0: unsupport proxy type: vless", "mihomo内核"]
summary: "配置没写错，是内核不认识这种协议。换用 mihomo 内核的客户端，或改用服务商给当前内核准备的订阅链接。"
faq:
  - q: "把报错的那个节点删掉就能用了吗？"
    a: "通常不行。内核遇到第一个不认识的节点就停下，后面往往还有同类节点，删掉一个会接着报下一个。而且订阅更新后文件会被覆盖，删除的内容又会回来。"
  - q: "我用的已经是 mihomo 内核的客户端，为什么还报 unsupport proxy type？"
    a: "说明客户端内置的内核比订阅旧，订阅里用了较晚才加入的协议类型。在客户端里升级内核或更新客户端本身，再重新加载配置。"
  - q: "订阅转换能解决这个报错吗？"
    a: "不能让内核支持它本来不支持的协议。转换只改变文件格式，最多是把这类节点去掉，让配置可以加载，但那些节点在旧内核里仍然用不了。"
related: ["/errors/cannot-switch-profile/", "/config/proxies/", "/guides/choose-client/", "/clients/mihomo/", "/clients/clash-for-windows/"]
signatures: ["unsupport proxy type", "proxy 0: unsupport proxy type: vless", "unsupport proxy type: hysteria2", "unsupport proxy type: tuic", "unsupport proxy type: hysteria", "proxy 0:"]
category: "配置文件"
---

`proxy 0: unsupport proxy type: vless` 的意思是：配置里第 1 个节点（序号从 0 数起）用的是 VLESS 协议，而当前内核不认识它。配置没写错，是内核不支持，要么换内核，要么换订阅链接。

具体来说，解决办法只有两条：换用基于 mihomo 内核的客户端，或者让订阅端下发当前内核能读的节点。

## 把这句报错拆开看

- `proxy 0`：出问题的节点在 `proxies` 列表里的序号，从 0 开始数。`proxy 0` 是第 1 个，`proxy 12` 是第 13 个。
- `unsupport proxy type`：内核的原文就是这样拼写的，搜索时照抄即可。
- `vless`：这个节点 `type` 字段的值，也可能是 `hysteria2`、`tuic`、`hysteria` 等。

对应到配置文件里，就是下面这个位置（示例只为说明 `type` 在哪里，不是一个完整可用的节点）：

```yaml
proxies:
  - name: "节点A"
    type: vless
    server: example.com
    port: 443
    uuid: "00000000-0000-0000-0000-000000000000"
```

内核按顺序解析节点，遇到第一个不认识的就停下报错。所以序号只说明“第一个出问题的是谁”，后面往往还有同类节点，单独删掉这一个通常没有用。

## 为什么内核会不认识

Clash 生态里先后有两代内核，背景见 [Clash 是什么](/guides/what-is-clash/)。两者支持的协议范围不同：

| 节点类型 | 原版 Clash 内核 | mihomo 内核 |
|---|---|---|
| `ss`、`vmess`、`trojan` 等早期协议 | 支持 | 支持 |
| `vless` | 不支持 | 支持 |
| `hysteria`、`hysteria2`、`tuic` | 不支持 | 支持 |

原版内核的仓库已经无法访问，不会再增加新协议。Clash for Windows 以及早年的 ClashX、Clash for Android 内置的都是这一代内核或它的 Premium 版本，订阅里一旦出现上表后两行的节点，就会报这个错。

mihomo（原名 Clash Meta）是目前仍在更新的内核，支持的协议列表见[节点 proxies](/config/proxies/) 和[官方文档](https://wiki.metacubex.one/config/proxies/)。

## 解决办法一：换用 mihomo 内核的客户端

各平台都有内置 mihomo 内核的客户端，选择方法见[按平台选客户端](/guides/choose-client/)。换过去之后重新导入同一条订阅链接，一般不需要改任何配置。

如果你用的已经是 mihomo 内核的客户端却仍然报这个错，说明内核比订阅旧：订阅里用了较晚才加入的协议，而客户端内置的内核还不认识。在客户端的设置里升级内核，或把客户端更新到新版本。内核与客户端的关系见 [mihomo 内核](/clients/mihomo/)。

## 解决办法二：让订阅端下发兼容的节点

- 服务商的用户中心里通常有多种订阅链接。给原版内核用的 Clash 链接一般会去掉新协议节点；给 mihomo 用的链接（常标为 Clash Meta 或 mihomo）才包含全部节点。旧客户端配了后一种链接，就会报错。
- 坚持用旧客户端的话，只能使用不含新协议节点的那条链接，代价是那部分节点用不了。
- 订阅转换改变的只是文件格式，不能让内核凭空支持一种协议，相关说明见[订阅转换是什么](/guides/subscription-convert/)。

## 容易混淆的相近报错

- `proxy 0: missing type`：节点缺少 `type` 字段，是配置写漏了，与内核种类无关。
- `unsupported type`（多了 `ed`，前面是 `proxy group[N]`）：说的是代理组的类型不被支持，不是节点。例如 `relay` 类型的代理组在 mihomo 中已被移除，报错会提示改用 `dialer-proxy`。
- 冒号前面不是 `proxy N` 而是别的内容：回到[无法切换到此配置文件](/errors/cannot-switch-profile/)按后半句重新分流。

## 处理之后怎么确认

重新切换一次配置。不再出现 `unsupport proxy type`，并且代理页里能看到之前报错的那类节点，说明内核已经能识别它们。能识别不等于能连通，节点是否可用还要再做延迟测试。

如果换了客户端之后报错里的协议名变了，比如从 `vless` 变成另一种，说明新内核认识前一种、不认识后一种，按同样的思路升级内核即可。
