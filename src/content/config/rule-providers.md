---
title: "Clash 规则集 rule-providers：behavior、format 怎么填，怎么引用"
seoTitle: "Clash 规则集配置：behavior、format 怎么填与引用"
description: "说明 Clash 规则集的作用与写法：两种来源、三种行为类型和三种文件格式各自对应什么样的文件内容，下载地址、保存路径和更新间隔怎么填，怎样在规则列表里引用规则集，以及行为类型填错之后会出现什么现象、该怎么排查。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash规则集", "clash规则配置", "clash分流规则", "clash规则编写"]
summary: "规则集是配置之外的一批匹配条件，要在 rules 里用 RULE-SET 引用才生效；behavior 须与文件内容对应。"
faq:
  - q: "规则集写好了为什么不生效？"
    a: "最常见的原因是只定义了规则集，却没有在 rules 里用 RULE-SET 引用它。其次是引用的位置太靠后，前面已有规则抢先命中。再其次是 behavior 与文件实际内容不符，或文件没有下载成功，这两种情况看内核日志可以确认。"
  - q: "behavior 该选 domain、ipcidr 还是 classical？"
    a: "看文件内容。每行只是一个域名就用 domain，每行只是一个 IP 段就用 ipcidr，每行是带类型前缀的完整规则就用 classical。同样的内容能做成 domain 或 ipcidr 时优先用这两种，匹配效率更高。"
  - q: "mrs 格式是什么，可以自己打开编辑吗？"
    a: "mrs 是 mihomo 的二进制规则集格式，体积小、加载快，但不能用文本编辑器查看或修改。它只支持 domain 和 ipcidr 两种行为，需要自定义内容时，用 yaml 或 text 格式自己写更方便。"
related: ["/config/rules/", "/config/override/", "/tools/rule-match/", "/guides/keep-custom-rules/", "/config/dns/"]
order: 7
keys: ["rule-providers", "type", "behavior", "format", "url", "path", "interval", "RULE-SET", "payload"]
---

`rule-providers`（规则集，官方文档称规则集合）把一批匹配条件放在配置文件之外的链接或本地文件里，由内核定时更新。规则集本身不决定流量去哪，必须在 `rules` 段里写一条 `RULE-SET,规则集名,策略` 来引用它。配置时最容易出错的是 `behavior`：它必须和文件的实际内容对应，填错了规则集就形同虚设。

## 写法

```yaml
rule-providers:
  proxy-domains:
    type: http
    behavior: domain
    format: yaml
    url: "https://example.com/rules/proxy-domains.yaml"
    path: ./ruleset/proxy-domains.yaml
    interval: 86400

  cn-ip:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://example.com/rules/cn-ip.mrs"
    path: ./ruleset/cn-ip.mrs
    interval: 86400

  my-rules:
    type: file
    behavior: classical
    format: text
    path: ./ruleset/my-rules.list

rules:
  - RULE-SET,my-rules,DIRECT
  - RULE-SET,proxy-domains,代理
  - RULE-SET,cn-ip,DIRECT
  - MATCH,代理
```

和节点集一样，`rule-providers` 下面是"名称: 设置"的映射而不是列表，名称不能重复。

## 字段说明

| 字段 | 可选值 | 说明 |
|---|---|---|
| `type` | `http` / `file` / `inline` | 必填。从链接下载、读取本地文件，或用 `payload` 直接内嵌 |
| `behavior` | `domain` / `ipcidr` / `classical` | 文件内容属于哪一类，必须与实际内容一致 |
| `format` | `yaml` / `text` / `mrs` | 文件格式，官方文档写明默认 `yaml` |
| `url` | 链接 | `type` 为 `http` 时必填 |
| `path` | 文件路径 | 本地保存位置，可选；不写时用 `url` 的 MD5 值作文件名，且不能与其他规则集重复 |
| `interval` | 秒数 | 更新间隔 |

另有 `proxy`（指定通过哪个出口下载）、`size-limit`（限制下载文件的大小，单位字节，默认 0 即不限制）、`header`（自定义请求头）等可选字段。

## behavior：三种内容各长什么样

**`domain`**：每项是一个域名，不带类型前缀，可以使用通配符。

```yaml
payload:
  - '+.example.com'
  - '*.example.org'
  - 'www.example.net'
```

通配符的含义：`+.example.com` 匹配 `example.com` 本身及其所有子域名；`*` 只匹配一级，`*.example.org` 匹配 `a.example.org`，不匹配 `b.a.example.org`，也不匹配 `example.org`；以 `.` 开头则匹配所有子域名但不含域名本身。

**`ipcidr`**：每项是一个 IP 地址段。

```yaml
payload:
  - '192.168.1.0/24'
  - '10.0.0.0/8'
```

**`classical`**：每项是一条不带策略的完整规则，有类型前缀。按官方文档，除 `RULE-SET` 和 `SUB-RULE` 之外的规则类型都可以写在里面。

```yaml
payload:
  - DOMAIN-SUFFIX,example.com
  - IP-CIDR,192.168.1.0/24
  - DST-PORT,80
```

三种写法里都没有策略，策略统一由 `rules` 里引用它的那一行决定。

## format：三种文件格式

- `yaml`：上面示例的样子，顶层是 `payload:`，下面是列表。
- `text`：纯文本，每行一项，没有 `payload:`，也没有开头的短横线和引号。
- `mrs`：mihomo 的二进制格式，体积小、加载快。官方文档说明它目前只支持 `domain` 和 `ipcidr` 两种行为，不支持 `classical`，可以用内核自带的 `convert-ruleset` 命令从 yaml 或 text 文件转换得到。

同样的 classical 内容，写成 `text` 格式是这样的，开头示例里的 `my-rules` 用的就是这种文件：

```text
DOMAIN-SUFFIX,example.com
DOMAIN-KEYWORD,example
IP-CIDR,192.168.1.0/24
```

自己维护的名单推荐用 `type: file` 加 `text` 格式：一行一条，不用操心缩进和引号，用任何文本编辑器都能改，也不依赖网络。

下载别人维护的规则集时，`format` 和 `behavior` 要照着对方的说明填，通常从文件扩展名和仓库的说明文档里能看出来。选用之前看一眼仓库是否仍在更新，例如曾被广泛引用的 `blackmatrix7/ios_rule_script` 目前已经归档，不再更新。MetaCubeX 维护的 [meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat) 仓库提供了与 mihomo 配套的规则数据。

## behavior 写错的后果

`behavior` 决定内核按什么方式解读文件，它不会自动识别。写错之后通常是下面两种表现之一，具体以内核日志为准：

- **配置能用，但规则集一条都匹配不上。** 例如把每行形如 `DOMAIN-SUFFIX,example.com` 的 classical 文件标成 `domain`，内核会试图把整行文字当成一个"域名"来处理，自然不会有请求命中。现象是本该走这个规则集的流量全部漏到了后面的规则，最后落在 `MATCH` 上。
- **日志里出现解析报错。** 例如把纯域名列表标成 `classical`，每一行都缺少规则类型，无法被解析成规则。

`format` 同理，把 text 文件标成 `yaml`，或者给 `mrs` 配上 `classical`，都无法正常使用。

排查方法：直接打开规则集文件看前几行，对照上一节判断它属于哪一类；再看内核日志里有没有这个规则集名称相关的报错；最后拿一个确定在列表中的域名去访问，在客户端的连接页里看它命中的规则是不是这条 `RULE-SET`。

## 在 rules 里引用

写法是 `RULE-SET,规则集名,策略`，名称要与 `rule-providers` 里定义的完全一致。它和普通规则一样参与自上而下的匹配，放在哪一行就在哪一行起作用，[规则顺序](/config/rules/)的所有注意事项对它同样适用。

引用 `ipcidr` 类规则集时，可以在末尾加 `no-resolve`，写成 `RULE-SET,lan-ip,DIRECT,no-resolve`，含义与 `IP-CIDR` 规则上的 `no-resolve` 相同：不为这条规则专门解析域名。局域网、保留地址这类规则集应当加；用来判断"解析结果是不是国内 IP"的规则集不要加。

规则集还能在别处复用：[DNS](/config/dns/) 段的 `nameserver-policy` 支持用 `rule-set:规则集名` 作为键，为规则集里的域名指定专用的 DNS 服务器。

## 什么时候用规则集

条件只有几条、十几条时，直接写在 `rules` 里更直观。当条目成百上千、需要持续更新，或者想在多份配置之间共用同一份名单时，规则集更合适：名单更新不需要动配置文件，配置本身也保持简短。

使用订阅的用户想加自己的规则集，不要改订阅文件，把 `rule-providers` 的定义和对应的 `RULE-SET` 规则都放进[覆写](/config/override/)里，思路见[更新订阅时保留自己的规则](/guides/keep-custom-rules/)。写完可以用[规则命中模拟器](/tools/rule-match/)检查引用的位置是否合适。

还有一点要留意：`http` 类型的规则集需要先下载成功才有内容。下载地址在当前网络下打不开时，可以用 `proxy` 字段指定通过某个代理组下载。
