---
title: "Clash 规则 rules 怎么写：类型、写法与匹配顺序"
seoTitle: "Clash 规则配置与编写：分流规则的类型、写法和匹配顺序"
description: "讲清 Clash 分流规则的写法：每条规则由类型、匹配内容、策略三部分组成，自上而下匹配，第一条命中即停止。逐个说明按域名、按地址、按进程、按端口匹配的常用规则类型和兜底规则，解释 no-resolve 的含义，并列出常见的顺序错误。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash规则配置", "clash规则编写", "clash分流规则", "clash verge 设置指定域名不走代理"]
summary: "规则写成「类型,匹配内容,策略」，自上而下匹配、首条命中即停。具体的放前面，宽泛的放后面，MATCH 永远放最后一行。"
faq:
  - q: "想让某个域名不走代理，规则怎么写？"
    a: "写一条 DOMAIN-SUFFIX,example.com,DIRECT，并且保证它排在能匹配到这个域名的其他规则之前。使用订阅时不要直接改订阅文件，用客户端的覆写功能把这条规则插到最前面，更新订阅后才不会丢。"
  - q: "DOMAIN-SUFFIX 和 DOMAIN-KEYWORD 有什么区别？"
    a: "DOMAIN-SUFFIX 匹配域名后缀，写 google.com 会命中 google.com 本身和它的所有子域名。DOMAIN-KEYWORD 只要域名里包含这段文字就命中，范围很宽，容易误伤不相关的网站，能用后缀就不要用关键词。"
  - q: "规则越多越影响速度吗？"
    a: "规则匹配只发生在建立连接的那一刻，对传输速度没有影响。条目很多时建议改用规则集，尤其是 domain 和 ipcidr 两种行为的规则集，它们的匹配效率比逐条比对的写法高。"
  - q: "规则里写的策略名找不到会怎样？"
    a: "整份配置会加载失败。规则末尾的策略必须是已定义的代理组名、节点名，或者 DIRECT、REJECT 这类内置策略，名称要完全一致。"
related: ["/config/rule-providers/", "/config/proxy-groups/", "/tools/rule-match/", "/guides/keep-custom-rules/", "/guides/rule-global-direct/"]
order: 6
keys: ["rules", "DOMAIN", "DOMAIN-SUFFIX", "DOMAIN-KEYWORD", "GEOSITE", "IP-CIDR", "IP-CIDR6", "GEOIP", "PROCESS-NAME", "DST-PORT", "RULE-SET", "MATCH", "no-resolve"]
---

`rules` 是一张自上而下的清单，每一行是一条规则，写法是 `类型,匹配内容,策略`，部分类型可以在末尾再加 `,no-resolve`。内核拿到一个请求后从第一行开始逐条比对，第一条命中的规则决定这个请求去哪个策略，后面的不再看。所以分流规则写得对不对，一半取决于每条写了什么，另一半取决于顺序。

```yaml
rules:
  - DOMAIN,login.example.com,DIRECT
  - DOMAIN-SUFFIX,example.org,代理
  - DOMAIN-KEYWORD,example,代理
  - GEOSITE,cn,DIRECT
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR6,fc00::/7,DIRECT,no-resolve
  - PROCESS-NAME,curl,DIRECT
  - DST-PORT,22,DIRECT
  - RULE-SET,my-proxy-list,代理
  - GEOIP,CN,DIRECT
  - MATCH,代理
```

三个部分之间用英文逗号分隔，不能写成中文逗号。最后的策略可以是[代理组](/config/proxy-groups/)的名称、某个节点的名称，或内置策略 `DIRECT`（直连）、`REJECT`（拒绝连接）。mihomo 另有一个 `REJECT-DROP`，同样是拦截，区别是静默丢弃请求而不主动回绝。整段规则只在运行模式为 `rule` 时生效。

## 常用规则类型

### 按域名匹配

| 类型 | 匹配方式 | 例子 |
|---|---|---|
| `DOMAIN` | 完整域名，一字不差才命中 | `DOMAIN,www.example.com,代理` |
| `DOMAIN-SUFFIX` | 域名后缀，包含该域名本身和所有子域名 | `DOMAIN-SUFFIX,example.com,代理` |
| `DOMAIN-KEYWORD` | 域名里包含这段文字即命中 | `DOMAIN-KEYWORD,example,代理` |
| `GEOSITE` | 域名属于 Geosite 数据库里的某个分类 | `GEOSITE,cn,DIRECT` |

`DOMAIN-SUFFIX` 最常用。`DOMAIN-KEYWORD` 范围太宽，慎用。`GEOSITE` 依赖内核本地的地理数据文件，一个分类里可能有成千上万个域名。

### 按 IP 匹配

| 类型 | 匹配方式 | 例子 |
|---|---|---|
| `IP-CIDR` | 目标 IP 落在某个地址段内 | `IP-CIDR,10.0.0.0/8,DIRECT,no-resolve` |
| `IP-CIDR6` | 同上，习惯上用来写 IPv6 地址段 | `IP-CIDR6,fc00::/7,DIRECT,no-resolve` |
| `GEOIP` | 目标 IP 归属某个国家或地区代码 | `GEOIP,CN,DIRECT` |

在 mihomo 里 `IP-CIDR6` 是 `IP-CIDR` 的别名，两种写法等价。

### 其他

- `PROCESS-NAME`：按发起连接的进程名匹配，例如 `PROCESS-NAME,curl,DIRECT`；在 Android 上可以匹配应用包名。它依赖通用字段里的 `find-process-mode`，并且只对本机发出的连接有效，经路由器转发来的流量查不到进程。
- `DST-PORT`：按目标端口匹配，可以写单个端口或端口范围。
- `RULE-SET`：引用一个[规则集](/config/rule-providers/)，把里面的一批条件当作一条规则来用。
- `MATCH`：无条件命中，没有"匹配内容"这一部分，写作 `MATCH,策略`。它是兜底规则，决定前面都没命中的流量去哪里。

mihomo 还支持 `DOMAIN-REGEX`、`SRC-IP-CIDR`、`IP-ASN`、`NETWORK` 以及 `AND`、`OR`、`NOT` 逻辑规则等，完整列表见[官方文档](https://wiki.metacubex.one/config/rules/)。

## no-resolve 是什么意思

按 IP 匹配的规则需要知道目标 IP。如果请求带来的是域名，内核走到这类规则时会先发起一次 DNS 解析，再拿解析结果去比对。在规则末尾加上 `no-resolve`，就是告诉内核：不要为了这条规则专门去解析域名。目标本来就是 IP，或者这个域名已经被前面的规则触发过解析、手里已有结果时，照常比对；否则直接跳过这一条。

它只对按目标 IP 匹配的规则有意义，包括 `IP-CIDR`、`IP-CIDR6`、`GEOIP`，以及引用 IP 类规则集的 `RULE-SET`。

什么时候加：局域网地址段、保留地址段这类"只有目标本来就是 IP 才需要判断"的规则，一律加上。什么时候不加：排在末尾、用来判断"这个域名解析出来是不是国内 IP"的 `GEOIP,CN,DIRECT`，它本来就需要解析，不能加。

不加的代价是，前面的域名规则都没命中的请求，会在这里触发一次本地 DNS 查询。这既多了一步耗时，也意味着配置里的 DNS 服务器会收到对这个域名的查询。

## 顺序怎么排

一个稳妥的排列是：自己加的个别域名 → 局域网与保留地址（带 `no-resolve`）→ 需要拒绝的内容 → 明确要走代理的域名 → 明确要直连的域名 → 按 IP 判断的规则 → `MATCH`。原则只有一条：越具体的越靠前，越宽泛的越靠后。

### 常见的顺序错误

- **`MATCH` 后面还有规则。** `MATCH` 无条件命中，它后面的每一条都永远不会被用到。把自己的规则追加到文件最末尾，就会犯这个错。
- **自定义规则排在同范围规则之后。** 想让 `a.example.com` 直连，但前面已经有一条 `DOMAIN-SUFFIX,example.com,代理`，直连规则不会生效，必须把更具体的那条移到前面。
- **宽泛的关键词规则放得太靠前。** 一条 `DOMAIN-KEYWORD` 可能抢走大量本该由后面规则处理的域名。
- **不带 `no-resolve` 的 IP 规则排在域名规则前面。** 每个请求都会先被解析一遍，后面的域名规则虽然仍能命中，但多了不必要的 DNS 查询。
- **引用了不存在的策略名。** 这不是顺序问题，但同样常见，结果是整份配置加载失败。

另外，按官方文档的说明，当请求是 UDP 而命中的节点不支持 UDP 时，内核会继续向下匹配，这种情况下实际生效的可能不是第一条看似命中的规则。

## 例子：让指定域名不走代理

假设订阅的规则把 `example.com` 分到了代理，而你希望它直连，写法是在所有原有规则之前加上：

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
  - DOMAIN,api.example.net,DIRECT
```

第一条让 `example.com` 及其全部子域名直连，第二条只让 `api.example.net` 这一个域名直连。关键不在写法，而在位置：它们必须排在订阅原有规则的前面。反过来想让某个域名强制走代理，把 `DIRECT` 换成代理组的名称即可。

## 怎么验证一条规则是否生效

把规则列表贴进本站的[规则命中模拟器](/tools/rule-match/)，输入要测试的域名，可以直接看到命中的是第几条。在真实环境里，则打开客户端的连接页或日志页，访问目标网站，查看那条连接显示的规则和出口。

使用订阅时，订阅文件里的规则会随更新被替换。想长期保留自己的规则，做法见[更新订阅时保留自己的规则](/guides/keep-custom-rules/)。如果规则怎么改都不生效，先确认当前不是全局或直连模式，区别见[规则、全局、直连三种模式](/guides/rule-global-direct/)。
