---
title: "Clash 日志常见报错解读：i/o timeout、connection refused、EOF 等"
seoTitle: "Clash 日志报错解读：i/o timeout、EOF 是什么意思"
description: "Clash 日志里的 i/o timeout、EOF、x509 等报错分别是什么意思，通常是本机、域名解析、节点服务器还是证书这一层出了问题，该去哪一页继续排查。本页用一张速查表加分节说明，把常见的七类报错讲清楚。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash i/o timeout", "clash connection refused", "clash context deadline exceeded", "clash日志报错", "clash超时怎么解决"]
summary: "先看箭头右边的目标，再看 error 后的片段：timeout 是连接层，no such host 是 DNS，x509 是证书与时间。"
faq:
  - q: "日志里偶尔出现几条 i/o timeout 或 EOF，正常吗？"
    a: "正常。一个网页会发起很多连接，个别连接失败或被对方关闭很常见，浏览器会自行重试。只有同一类报错成片、持续出现，并且确实影响使用时才需要处理。"
  - q: "日志里看不到报错，或者内容太少怎么办？"
    a: "检查日志等级。log-level 设为 silent 或 error 时输出很少，排错时可以临时调到 info 或 debug，复现一次问题后再调回原来的等级。"
  - q: "同一个报错既可能是节点的问题也可能是本地的问题，怎么区分？"
    a: "看 dial tcp 后面的地址是节点服务器还是目标网站，再换一个网络对比同一批节点。换网络后恢复是本地网络的限制；所有网络下都一样，是节点或订阅状态的问题。"
related: ["/errors/all-nodes-timeout/", "/errors/dns-resolve-failed/", "/errors/connected-but-no-internet/", "/errors/port-in-use/", "/config/general/"]
signatures: ["i/o timeout", "connection refused", "eof", "tls: handshake failure", "x509: certificate", "context deadline exceeded", "no such host", "connect failed"]
category: "节点与连接"
---

Clash 日志里的报错大多是底层网络库的原文，每一句只说明一件事：连接断在了哪一步。先看 `-->` 右边的目标和出口，再看 `error:` 后面的片段，对照下表判断问题在本机、DNS、节点还是 TLS 这一层。

## 先看懂一行日志

mihomo 内核里，一条连接失败的日志大致是下面的格式（地址为示意）：

```text
[TCP] dial 节点选择 (match DomainSuffix/google.com) 127.0.0.1:50000 --> www.google.com:443 error: dial tcp 203.0.113.10:443: i/o timeout
```

- `[TCP]`：连接类型，还可能是 `[UDP]`。
- `dial 节点选择`：这条连接使用的出口，即规则指向的代理组或节点。
- `(match ...)`：命中的规则。
- `-->` 两侧：发起连接的本机程序地址，和它想访问的目标。
- `error:` 之后：失败的原因，也就是下表要查的内容。

日志等级由 `log-level` 控制，可取 `silent`、`error`、`warning`、`info`、`debug`。排错时可以临时调到 `debug`，查完再调回去，字段说明见[通用字段](/config/general/)。

## 速查表

| 报错片段 | 含义 | 通常是哪一层的问题 | 去哪一页 |
|---|---|---|---|
| `dial tcp ... i/o timeout` | 发出连接请求后一直没有回应 | 节点服务器不可达，或本地网络、防火墙丢弃了数据 | [节点全部超时](/errors/all-nodes-timeout/) |
| `connection refused` | 对方明确拒绝，该端口上没有服务在监听 | 节点端口已变更；目标是 `127.0.0.1` 时为本机端口不一致 | [开了 Clash 却连不上网](/errors/connected-but-no-internet/) |
| `EOF` | 连接建立后被对端直接关闭 | 节点服务端拒绝，或链路中途被中断 | [订阅更新失败](/errors/subscription-update-failed/) |
| `tls: handshake failure`、`x509: ...` | TLS 握手或证书校验没有通过 | TLS 层：系统时间、证书、域名参数 | 见下文“TLS 与 x509” |
| `context deadline exceeded` | 某个操作超过了限定时间 | 不特指某一层，要看它前面的内容 | 见下文同名小节 |
| `no such host` | 域名解析不出 IP | DNS | [dns resolve failed](/errors/dns-resolve-failed/) |
| `connect failed` | 对解析出的地址尝试连接后都没有成功 | 与 `i/o timeout` 相同，具体原因在它后面 | 同第一行 |

在 Windows 上，同样的错误可能以系统的英文原文出现，例如 `connection refused` 对应 `connectex: No connection could be made because the target machine actively refused it.`。

## 分节说明

### i/o timeout 与 connect failed

关键是看 `dial tcp` 后面的地址是谁的。是节点服务器的地址，说明本机到节点不通；是目标网站自己的地址，说明这条连接走的是直连，一个本应走代理的网站被判成了 `DIRECT`，该查的是规则而不是节点。`connect failed` 是内核拨号时加的一层包装，真正的原因写在它后面。

### connection refused

目标是 `127.0.0.1` 加某个端口时，是本机某个程序或系统代理指向了一个 Clash 没有在监听的端口，按[端口被占用](/errors/port-in-use/)那一页核对端口。目标是节点服务器时，说明服务器在线但端口没有开放，多半是本地的订阅信息已经过时，更新订阅即可。

### EOF

EOF 的字面意思是“读到了结尾”，即读取数据时对方已经把连接关了。它常出现在握手阶段：服务端校验没通过就直接断开（认证信息失效、传输参数不匹配），或者连接被中间网络中断。单个节点偶尔出现可以忽略；所有节点持续出现，先更新订阅并确认套餐状态。

### TLS 与 x509

- `x509: certificate has expired or is not yet valid`：先检查系统时间，本机日期不对时所有证书都会被判为无效。
- `x509: certificate signed by unknown authority`：证书不被系统信任，可能是服务器用了自签证书，也可能是所在网络对 HTTPS 做了检查。
- `x509: certificate is valid for A, not B`：证书上的域名与节点配置里的域名参数不一致。
- `tls: handshake failure`：对端拒绝了握手，常见于两端的 TLS 参数不匹配。

节点配置里的 `skip-cert-verify: true` 可以跳过证书校验，但等于放弃验证对方身份，不建议自己加上，以订阅下发的配置为准。

### context deadline exceeded

这是一句通用的超时提示，延迟测试、DNS 查询、下载订阅或规则集、建立连接时都可能出现。单看这一句得不出结论，要看同一行的前半句是谁在超时，再按对应的方向去查。

### no such host

域名没有解析出 IP。内核里与它成对出现的是 `dns resolve failed`。如果解析不出的是节点服务器的域名，所有经过该节点的连接都会失败，现象和节点超时很像，处理方法见上表对应的页面。

## 读日志的顺序

1. 复现一次问题，只看那几秒内新出现的行。
2. 先看 `-->` 右边的目标，确认是你关心的那条连接。
3. 再看出口是直连还是节点，然后才看 `error:` 后面的片段。
4. 同一个报错在所有节点上都出现，优先怀疑本地网络或订阅状态；只在个别节点上出现，是那几个节点自身的问题。

日志里会带有节点服务器的地址，发给别人求助之前先把域名和 IP 遮掉。
