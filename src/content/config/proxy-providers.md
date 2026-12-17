---
title: "Clash 节点集 proxy-providers：从链接或文件加载一批节点"
seoTitle: "Clash 节点集 proxy-providers 写法与健康检查"
description: "说明 Clash 节点集的作用和写法：两种来源类型、订阅地址、本地保存路径、自动更新间隔、健康检查、按名称筛选节点和统一改写节点字段，讲清它与直接把节点写进配置的区别，以及怎样在代理组里通过 use 字段引用。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash配置文件", "clash代理组空白", "clash更新订阅失败", "clash 延迟测试url"]
summary: "节点集把节点放在配置之外，由内核定时拉取；代理组用 use 引用它。适合自己掌控规则和分组、只让节点跟随订阅更新的写法。"
faq:
  - q: "节点集和订阅是一回事吗？"
    a: "不完全是。在图形客户端里导入订阅，拿到的是一整份配置，节点、代理组、规则都由服务商决定。节点集只取其中的节点列表，代理组和规则由你自己的配置文件决定，两者可以指向同一个订阅地址。"
  - q: "节点集更新失败会怎样？"
    a: "内核会继续使用本地已保存的那份文件，所以短时间的下载失败不影响使用。如果本地从来没有成功保存过，这个节点集就是空的，引用它的代理组也会没有节点。"
  - q: "interval 设多少合适？"
    a: "节点集的 interval 单位是秒，表示多久重新下载一次，节点不会变动得很频繁，几小时到一天一次就够了。健康检查里的 interval 是测速间隔，常见取值是几分钟。两者不要混淆。"
related: ["/config/proxies/", "/config/proxy-groups/", "/errors/proxy-group-empty/", "/errors/subscription-update-failed/", "/guides/keep-custom-rules/"]
order: 5
keys: ["proxy-providers", "type", "url", "path", "interval", "health-check", "filter", "exclude-filter", "override", "use"]
---

`proxy-providers`（节点集，官方文档称代理集合）用来从一个链接或本地文件加载一批节点，而不是把节点逐个写在 `proxies` 段里。内核会按设定的间隔重新拉取并自动测速，代理组通过 `use` 字段引用它。它最大的用处是把"节点"和"规则、分组"分开管理：节点跟着服务商变，其余部分由自己掌控。

## 最常用的写法

```yaml
proxy-providers:
  my-nodes:
    type: http
    url: "https://example.com/your-subscription-url"
    path: ./proxy_providers/my-nodes.yaml
    interval: 43200
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 300
    exclude-filter: "过期|剩余|官网"

proxy-groups:
  - name: "代理"
    type: select
    use:
      - my-nodes
```

注意 `proxy-providers` 下面是"名称: 设置"的映射，不是列表，`my-nodes` 就是这个节点集的名称，前面没有短横线。名称必须唯一，官方文档还建议不要和代理组重名。

## 字段说明

### 来源：type、url、path

| 字段 | 说明 |
|---|---|
| `type` | 必填。`http` 表示从链接下载，`file` 表示读取本地文件 |
| `url` | `type` 为 `http` 时必填，节点集的下载地址 |
| `path` | 文件在本地的保存位置，可选，多个节点集之间不能重复 |
| `interval` | 更新间隔，单位秒 |

`path` 不写时，内核会用 `url` 的 MD5 值作为文件名自动保存。出于安全考虑，路径必须位于内核的工作目录之内，写到其他位置会被拒绝，除非通过官方文档说明的环境变量另行放行。

`type` 还有第三个取值 `inline`，配合 `payload` 字段把节点直接内嵌在配置里，使用场景较少。

`http` 类型的节点集文件，典型内容是一个只有 `proxies:` 列表的 YAML，里面每个节点的写法与配置文件里的[节点](/config/proxies/)完全相同。

```yaml
proxies:
  - name: "示例节点"
    type: ss
    server: example.com
    port: 443
    cipher: aes-256-gcm
    password: "your-password"
```

`file` 类型读取的本地文件也是这个结构。它不会联网更新，适合存放自建节点：把节点写进一个单独的文件，再作为节点集引入，订阅怎么更新都不会影响到它。

下载相关的还有两个可选字段：`proxy` 指定通过哪个出口去下载（例如写 `DIRECT` 强制直连下载），`header` 自定义请求头。有些订阅服务器会根据请求头里的 `User-Agent` 决定返回什么格式的内容，返回的不是 Clash 格式时可以从这里入手。

### 健康检查：health-check

- `enable`：是否开启健康检查，也就是定时延迟测试。
- `url`：测试地址，一般填一个只返回 204 状态码、没有正文的轻量地址，上面示例里用的就是官方文档列出的地址之一。
- `interval`：测试间隔，单位秒。
- `timeout`：测试超时，单位毫秒。
- `lazy`：默认 `true`，节点集没有被使用时不测试。
- `expected-status`：期望的 HTTP 状态码，响应不符的节点视为不可用。

`url-test` 和 `fallback` 类型的代理组依赖延迟数据来选节点。组里的节点如果来自节点集，测速由这里的 `health-check` 负责，所以用了这两类组就应当把 `enable` 设为 `true`。

### 筛选：filter、exclude-filter、exclude-type

`filter` 只保留名称匹配关键词或正则表达式的节点，`exclude-filter` 排除匹配的节点，`exclude-type` 按协议类型排除，多个类型用 `|` 分隔，不支持正则。

筛选可以写在两个地方。写在节点集上，被筛掉的节点对所有引用它的代理组都不可见，适合去掉"剩余流量""到期时间"这类用节点名传递信息的假节点。写在[代理组](/config/proxy-groups/)上，只影响那一个组，适合按地区分组，例如香港组、日本组各写一个 `filter`，共用同一个节点集。

### 统一改写：override

`override` 可以对节点集里的所有节点统一改写一些字段，不必逐个修改：

- `additional-prefix`、`additional-suffix`：给节点名加固定的前缀或后缀。同时使用多个节点集时，用它区分来源、避免重名。
- `proxy-name`：按正则表达式替换节点名中的内容。
- `udp`、`skip-cert-verify`、`dialer-proxy`、`ip-version` 等：覆盖节点上的同名字段。

`skip-cert-verify` 是跳过 TLS 证书校验，会降低安全性，除非明确知道自己在做什么，否则不要统一打开。

## 同时使用多个节点集

`proxy-providers` 下可以并列定义多个节点集，代理组的 `use` 也可以同时列出多个名称，这样几份订阅的节点就汇总到了同一个组里。这时有两件事要处理：

- **重名。** 不同来源的节点可能恰好同名，而节点名称必须唯一。给每个节点集设置不同的 `additional-prefix`，既消除了重名，也能在面板上一眼看出节点来自哪里。
- **测速各管各的。** 每个节点集有自己的 `health-check`，间隔和测速地址互不影响，建议保持一致，否则同一个组里的延迟数字缺乏可比性。

## 和直接写在 proxies 里有什么区别

| 对比项 | 写在 `proxies` | 用 `proxy-providers` |
|---|---|---|
| 节点存放位置 | 配置文件内 | 独立的链接或文件 |
| 更新方式 | 改配置或更新整份订阅 | 内核按 `interval` 自动拉取 |
| 代理组引用方式 | `proxies` 字段写节点名 | `use` 字段写节点集名 |
| 节点增减后 | 代理组里要同步改名单 | 代理组自动跟随 |

最后一行是关键。直接列节点名的代理组，在节点改名或下线后会因为引用了不存在的节点而加载失败；用 `use` 引用节点集的代理组则没有这个问题。

## 什么时候值得用

- 想长期维护一套自己的规则和分组，不希望每次更新订阅都被服务商的版本替换。思路上它和[更新订阅时保留自己的规则](/guides/keep-custom-rules/)解决的是同一类问题，只是做法更彻底。
- 手里有多个订阅，想合并到同一套代理组里统一选择。
- 在路由器或服务器上直接运行内核，没有图形客户端帮忙管理订阅。

如果只是用图形客户端导入一个订阅正常使用，不需要专门改成节点集的写法。

引用节点集的代理组显示为空时，先看节点集是否下载成功、筛选条件是否过严，排查顺序见[代理组空白](/errors/proxy-group-empty/)；下载本身报错则参考[订阅更新失败](/errors/subscription-update-failed/)。
