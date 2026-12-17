---
title: "Clash 通用字段：mixed-port、allow-lan、mode、log-level 等逐项说明"
seoTitle: "Clash 配置文件通用字段详解：端口、局域网、模式与控制接口"
description: "逐项说明 Clash 配置文件最外层的通用字段：三种代理端口的区别、局域网访问开关与绑定地址、规则全局直连三种运行模式、日志等级、控制接口与密钥、延迟计算方式、进程匹配和地理数据库设置，以及各自什么时候需要改。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash配置文件", "clash端口号在哪里看", "clash 局域网连接", "clash规则模式怎么设置"]
summary: "通用字段写在配置最外层，管端口、局域网、模式、日志和控制接口。用图形客户端时，这些值多数由设置页接管，改配置文件未必生效。"
faq:
  - q: "mixed-port、port、socks-port 该写哪个？"
    a: "一般只写 mixed-port 就够了，它在同一个端口上同时接受 HTTP 和 SOCKS5 两种代理请求。只有某个程序明确要求独立的 HTTP 端口或 SOCKS 端口时，才需要另外写 port 或 socks-port。"
  - q: "我在配置文件里改了端口，为什么客户端里显示的还是原来的？"
    a: "图形客户端通常用自己设置页里的端口覆盖配置文件里的值，订阅里写多少并不重要。要改端口，到客户端的设置页里改，并以那里显示的数值为准。"
  - q: "external-controller 写成 0.0.0.0 有什么风险？"
    a: "这样局域网里的任何设备都能访问内核的控制接口，可以切换节点、读取连接记录甚至修改配置。确实需要远程管理时，务必同时设置一个足够长的 secret。"
related: ["/config/structure/", "/guides/rule-global-direct/", "/guides/lan-sharing/", "/errors/port-in-use/", "/errors/port-zero/"]
order: 2
keys: ["mixed-port", "port", "socks-port", "allow-lan", "bind-address", "mode", "log-level", "ipv6", "external-controller", "secret", "unified-delay", "tcp-concurrent", "find-process-mode", "profile", "geodata-mode", "geox-url"]
---

通用字段是直接写在配置文件最外层、不属于任何段的那些键，负责代理端口、局域网访问、运行模式、日志和控制接口。需要先知道的一点：使用图形客户端时，端口、模式、局域网开关这些值通常由客户端的设置页接管，写在订阅或覆写里的同名字段可能被忽略。

```yaml
mixed-port: 7890
allow-lan: false
bind-address: "*"
mode: rule
log-level: info
ipv6: true
external-controller: 127.0.0.1:9090
secret: "your-secret"
unified-delay: true
tcp-concurrent: true
find-process-mode: strict
profile:
  store-selected: true
  store-fake-ip: true
```

这些字段没有统一的段名，彼此之间的先后顺序也无所谓，用不到的可以不写。下面按用途分组说明。

## 代理端口：mixed-port、port、socks-port

| 字段 | 接受的协议 | 说明 |
|---|---|---|
| `mixed-port` | HTTP(S) 与 SOCKS5 | 一个端口同时接受两种请求，日常只写它即可 |
| `port` | HTTP(S) | 单独的 HTTP 代理端口 |
| `socks-port` | SOCKS4 / SOCKS4a / SOCKS5 | 单独的 SOCKS 代理端口 |

这三个字段都没有默认端口，不写就不监听。数值本身没有特殊含义，`7890` 只是沿用下来的习惯，换成别的未被占用的端口同样可以，系统代理或应用里填的端口必须与之一致。

另外还有 `redir-port` 和 `tproxy-port` 两个透明代理端口，只在 Linux（含 Android）等平台可用，主要用于路由器，桌面用户不需要。

端口被其他程序占用时内核会启动失败或该入口不可用，处理方法见[端口被占用](/errors/port-in-use/)；客户端里端口显示为 0 的情况见[端口为 0](/errors/port-zero/)。

## 局域网访问：allow-lan、bind-address

`allow-lan` 取 `true` 或 `false`，决定是否允许其他设备通过上面的代理端口上网。想让手机、游戏机借用电脑上的代理时才需要打开，平时保持关闭更安全。

`bind-address` 指定代理端口绑定在哪个地址上：`"*"` 表示所有地址，也可以写成某一个具体的 IPv4 或 IPv6 地址，这样只有经过该地址的设备才能访问。

打开 `allow-lan` 后，还可以用 `lan-allowed-ips` 限定允许连接的 IP 段（官方文档写明默认是 `0.0.0.0/0` 和 `::/0`，即不限制），用 `lan-disallowed-ips` 排除个别地址，或者用 `authentication` 为代理加上用户名和密码。完整的共享步骤见[局域网共享代理](/guides/lan-sharing/)。

## 运行模式：mode

可选值有三个，默认是 `rule`：

- `rule`：按 `rules` 段逐条匹配，决定每个请求的去向。
- `global`：跳过规则，所有请求都交给名为 GLOBAL 的内置代理组，需要在这个组里选好节点。
- `direct`：跳过规则，所有请求直连。

日常使用保持 `rule`。临时判断"是不是规则写错了"时，可以切到 `global` 对比一下。三者的区别见[规则、全局、直连三种模式](/guides/rule-global-direct/)。

## 日志：log-level

可选值从少到多依次是 `silent`、`error`、`warning`、`info`、`debug`。日志只输出到控制台和控制接口，也就是客户端的日志页。平时用 `info` 或 `warning`：`info` 级别已经会记录每个连接命中了哪条规则、用了哪个出口，足够应付大部分排错。需要更细的过程信息时再临时调到 `debug`，查完调回去，否则日志量很大。常见日志的含义见[日志常见报错解读](/errors/log-errors/)。

## ipv6

布尔值，官方文档写明默认为 `true`，含义是是否允许内核接收 IPv6 流量。本地网络的 IPv6 不稳定，或者节点不支持 IPv6 出站，表现为部分网站时快时慢、偶尔打不开时，可以设为 `false` 试试。注意它和 `dns` 段里的 `ipv6` 是两个开关，后者只管 DNS 是否返回 IPv6 地址。

## 控制接口：external-controller、secret

`external-controller` 是内核对外提供控制 API 的监听地址，格式为 `地址:端口`。图形客户端和网页面板都通过它来切换节点、查看连接和日志。写 `127.0.0.1:9090` 只允许本机访问；写 `0.0.0.0:9090` 则局域网可访问，这时一定要配合 `secret`。

`secret` 是访问 API 的密钥，留空等于不设防。图形客户端一般会自动生成并管理这两项，不需要手动填写。

## 延迟与连接：unified-delay、tcp-concurrent

`unified-delay` 为 `true` 时，延迟测试改为计算往返时间，去掉不同协议握手次数不同带来的差异，让不同类型节点的延迟数字更有可比性。它只影响显示出来的延迟数值，不会让节点变快。

`tcp-concurrent` 为 `true` 时，如果一个域名解析出多个 IP，内核会同时向这些 IP 发起连接，采用最先连上的那个。对有多个地址的站点可以缩短建立连接的时间，其中个别地址不通时也不至于卡住。

## 进程匹配：find-process-mode

控制内核是否去查"这个连接是哪个程序发起的"，`PROCESS-NAME` 这类规则依赖它。可选值：

- `strict`：默认值，由内核判断是否需要匹配。
- `always`：强制对所有连接匹配进程。
- `off`：不匹配进程，官方文档建议路由器上使用，因为经路由器转发的流量本来就查不到进程。

## profile：记住选择

`profile` 下有两个布尔字段。`store-selected` 保存通过控制接口对代理组做出的选择，下次启动时沿用，否则重启后手动选择的组会回到列表里的第一项。`store-fake-ip` 保存 fake-ip 的映射表，重启后同一个域名仍对应原来的假地址，可以减少重启后短时间内连接错乱的情况。

## 地理数据库相关

`GEOIP` 和 `GEOSITE` 规则依赖内核本地的地理数据文件，下面几个字段控制这些文件：

- `geodata-mode`：GeoIP 使用哪种文件格式，`true` 为 dat，`false` 为 mmdb，文档写明默认 `false`。
- `geodata-loader`：加载方式，可选 `standard` 和 `memconservative`，默认是后者，为小内存设备优化。
- `geo-auto-update` 与 `geo-update-interval`：是否自动更新，以及更新间隔，单位是小时。
- `geox-url`：自定义数据文件的下载地址，下面有 `geoip`、`geosite`、`mmdb`、`asn` 四个子字段。

本地没有这些文件而配置又用到了相关规则时，内核会在启动时联网下载。如果日志里出现数据文件下载失败的报错，说明下载地址在当前网络下不可达，可以把 `geox-url` 换成能访问的地址。图形客户端一般自带这些文件并提供更新按钮，通常不需要手动处理。
