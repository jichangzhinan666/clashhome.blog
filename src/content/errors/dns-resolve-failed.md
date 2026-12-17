---
title: "Clash 报 dns resolve failed 是什么原因，怎么解决"
seoTitle: "Clash dns resolve failed 报错的原因与 DNS 配置修复方法"
description: "Clash 日志出现 dns resolve failed 或 couldn't find ip，说明域名没有解析出地址。本页按 nameserver 不可达、default-nameserver 解析不了 DoH 域名、节点域名解析失败、fake-ip 兼容性、系统 DNS 被改的顺序排查，并附配置示例。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash dns resolve failed", "clash dns配置", "clash dns覆写", "clash dns污染"]
summary: "先分清解析失败的是节点域名还是目标网站，再查 nameserver 是否可达、default-nameserver 是否为可用的 IP。"
faq:
  - q: "dns resolve failed 和节点超时是一回事吗？"
    a: "不是。解析失败发生在连接之前，是域名没有换到 IP 地址；节点超时是已经拿到地址但连不上。不过节点的服务器域名解析失败时，表现出来也是节点全部超时，所以要先看日志里失败的是哪个域名。"
  - q: "nameserver 应该填国内的还是国外的 DNS？"
    a: "首先要保证在当前网络下直连可达，否则解析请求本身就发不出去。用于解析节点域名的 proxy-server-nameserver 尤其要填直连可达的服务器，因为此时代理还没有建立起来。"
  - q: "关掉 fake-ip 能解决这个报错吗？"
    a: "只在特定情况下有用。个别应用拿到 fake-ip 地址后工作不正常，可以把相关域名加进 fake-ip-filter，不必整体换模式。如果是上游 DNS 不可达，换模式不会有任何改善。"
related: ["/config/dns/", "/guides/dns-override/", "/errors/all-nodes-timeout/", "/errors/tun-no-internet/", "/errors/log-errors/"]
signatures: ["dns resolve failed", "couldn't find ip", "all dns requests failed", "dns resolve failed: couldn't find ip", "no such host", "all dns requests failed, first error"]
category: "DNS"
---

日志里出现 `dns resolve failed` 或 `couldn't find ip`，是内核没能把域名解析成 IP。原因通常在 `dns` 段：上游 DNS 在当前网络下连不上，或加密 DNS 自身的域名没有 IP 形式的 DNS 去解析。

## 先看失败的是哪个域名

报错附近一般能看到解析失败的域名，它决定了排查方向：

- **节点的服务器域名**（订阅里 `server` 字段的值）：节点连不上，表现为全部超时。重点查 `proxy-server-nameserver`。
- **DoH、DoT 服务器的域名**（如 `doh.pub`）：DNS 服务器自己的域名解析不出来。重点查 `default-nameserver`。
- **普通网站的域名**：上游 DNS 不可达，或者域名本身不存在。输错的域名报 `couldn't find ip` 是正常结果，不用处理。

## 最可能的原因

### 1. nameserver 不可达

`nameserver` 是默认的上游 DNS。如果只填了在当前网络下连不上的服务器，所有请求都会失败，日志里是 `all DNS requests failed`。有些网络（单位、校园、酒店）还会拦截发往外部的 53 端口请求，只允许使用它自己分配的 DNS。

验证方法是先关掉 TUN 模式，绕开 Clash 直接查询一次：

```bash
nslookup example.com 223.5.5.5
```

能返回地址，说明这台 DNS 服务器从当前网络可达；超时，就换一个可达的地址，或者改用网络自己分配的 DNS。

### 2. default-nameserver 解析不了 DoH 域名

`nameserver` 里写 `https://doh.pub/dns-query` 这类地址时，内核要先知道 `doh.pub` 的 IP。负责这一步的是 `default-nameserver`，官方文档要求它必须填 IP 形式的地址。这里填了域名，或者填的 IP 在当前网络不可达，后面的加密 DNS 就全部用不了。未填写时内核的默认行为以官方文档为准，稳妥的做法是显式写上一两个可达的 IP。

### 3. 节点域名解析失败

节点域名必须在代理建立之前解析出来。如果 `nameserver` 填的是需要经过代理才能访问的 DNS，就成了先有鸡还是先有蛋的问题。`proxy-server-nameserver` 专门用于解析节点域名，应当填直连可达的服务器；不填时会沿用 `nameserver-policy`、`nameserver` 和 `fallback` 的配置。另外，开启 `respect-rules`（让 DNS 连接遵守路由规则）时，官方文档要求同时配置 `proxy-server-nameserver`。

### 4. fake-ip 与个别应用不兼容

fake-ip 模式下，内核对域名查询返回一个保留网段内的假地址，真实解析推迟到连接时进行。需要真实 IP 的程序（局域网设备发现、部分游戏和语音软件）拿到假地址后会连接失败。把相关域名加入 `fake-ip-filter`，这些域名就会返回真实地址。

### 5. 系统 DNS 被改

没有开 TUN、`dns` 段也没启用时，解析用的是系统 DNS。其他 VPN、安全软件或上一次异常退出，可能把系统 DNS 改成了一个不可达的地址。查看当前系统 DNS：

```bash
ipconfig /all
scutil --dns
resolvectl status
```

三条命令分别用于 Windows、macOS 和使用 systemd-resolved 的 Linux。DNS 服务器是路由器地址或运营商地址算正常；是一个陌生的或 `198.18` 开头的地址，就在网卡设置里改回自动获取。

## 一段可用的 dns 配置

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
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  proxy-server-nameserver:
    - https://doh.pub/dns-query
    - 223.5.5.5
```

要点只有三条：`default-nameserver` 全是 IP；`nameserver` 在当前网络直连可达；节点域名有单独的、直连可达的解析服务器。各字段的完整说明见 [DNS 字段](/config/dns/)。

## 配置到底有没有生效

图形客户端里的 DNS 覆写（不同版本的文字可能略有差异）可能整段替换订阅自带的 `dns` 配置。你改了订阅里的 `dns` 却没有变化，或者订阅本来正常、打开覆写后开始报错，都要回到客户端的 DNS 设置里检查，取舍见 [DNS 覆写要不要开](/guides/dns-override/)。

## 还不行怎么办

- 把日志级别调到 `debug`，重现一次，确认失败的域名和它使用的 DNS 服务器。
- 换一个网络（比如手机热点）对比。换网络后恢复，说明原网络拦截了你配置的 DNS，改用该网络可达的服务器。
- 节点因此全部超时的，解析恢复后重新测一次延迟，仍然超时再按 [节点全部超时](/errors/all-nodes-timeout/) 排查。
- TUN 模式下才出现解析问题，见 [TUN 模式无法上网](/errors/tun-no-internet/)；其他报错的含义见 [日志常见报错解读](/errors/log-errors/)。
