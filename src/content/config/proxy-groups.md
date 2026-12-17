---
title: "Clash 代理组是什么意思：select、url-test、fallback、load-balance 怎么选"
seoTitle: "Clash 代理组是什么意思：四种类型的区别与怎么选"
description: "解释 Clash 代理组是什么意思、四种类型在选节点时的行为差异，以及测速地址、测速间隔、切换容差、节点筛选、一键引入全部节点、负载均衡策略等字段的含义，并给出代理组选什么类型的判断方法和一份可直接参考的示例。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash 代理组是什么意思", "clash 代理组 类型", "clash代理组选什么", "clash 延迟测试url"]
summary: "代理组是规则指向的出口：手动挑节点用 select，自动选低延迟用 url-test，主备切换用 fallback。"
faq:
  - q: "Clash 代理组选什么类型比较合适？"
    a: "主出口用 select，里面放一个 url-test 自动组、若干手动节点和 DIRECT，平时停在自动组上，需要固定地区时手动切换。fallback 适合有明确主备顺序的场景，load-balance 会让出口 IP 变化，登录类网站容易出问题，没有明确需求不建议用。"
  - q: "url-test 为什么有时不选延迟数字更小的那个节点？"
    a: "因为有 tolerance 容差。新节点必须比当前节点快出超过容差的毫秒数才会切换，这是为了避免两个延迟接近的节点来回跳。另外延迟只在测速时刷新，两次测速之间的波动不会触发切换。"
  - q: "代理组里什么都没有是怎么回事？"
    a: "常见原因是 filter 的关键词没有匹配到任何节点、use 引用的节点集还没下载成功，或者订阅本身没有返回节点。筛选后为空时，mihomo 会用内置的 COMPATIBLE 顶替，它的行为等同直连。"
related: ["/config/proxies/", "/config/proxy-providers/", "/config/rules/", "/errors/proxy-group-empty/", "/errors/all-nodes-timeout/"]
order: 4
keys: ["proxy-groups", "type", "proxies", "use", "url", "interval", "tolerance", "lazy", "filter", "exclude-filter", "include-all", "strategy"]
---

代理组（`proxy-groups`，也叫策略组）是一组节点加上一种"怎么从里面选一个"的方式。规则并不直接指向某个节点，而是指向代理组的名称，再由组决定最终用哪个节点。类型常用的有四种：`select` 手动选，`url-test` 自动选延迟最低的，`fallback` 按顺序选第一个可用的，`load-balance` 把连接分摊到多个节点。

## 四种类型的行为差异

| 类型 | 怎么选节点 | 适合 |
|---|---|---|
| `select` | 完全由人在面板上点选，不会自动切换 | 主出口、需要固定地区的分流组 |
| `url-test` | 定时访问测速地址，自动使用延迟最低的节点 | 不想手动挑节点时 |
| `fallback` | 按列表顺序使用第一个可用节点，当前节点超时才换下一个 | 有明确主备顺序时 |
| `load-balance` | 按策略把不同连接分给组内不同节点 | 确实需要分摊连接时 |

`url-test` 和 `fallback` 的区别在于：前者追求"最快"，谁延迟低用谁；后者追求"按顺序"，只要排在前面的还能用，就不会换到后面，哪怕后面的更快。

组里的成员不限于节点，也可以是另一个代理组，或者内置的 `DIRECT`（直连）、`REJECT`（拒绝）。常见做法是在一个 `select` 组里放入一个 `url-test` 组，这样既能自动选，也能随时手动接管。

## 示例

```yaml
proxy-groups:
  - name: "代理"
    type: select
    proxies:
      - "自动选择"
      - "故障转移"
      - DIRECT

  - name: "自动选择"
    type: url-test
    include-all: true
    exclude-filter: "过期|剩余|官网"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
    lazy: true

  - name: "故障转移"
    type: fallback
    proxies:
      - "节点A"
      - "节点B"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
```

示例中的 `节点A`、`节点B` 需要在 `proxies` 段里真实存在，否则配置无法加载。

## 字段说明

### 成员从哪里来：proxies、use、include-all

- `proxies`：直接列出成员名称，可以是节点、其他代理组或内置策略。名称必须与定义处完全一致，包括空格和符号。
- `use`：引用[节点集](/config/proxy-providers/)的名称，把整个节点集里的节点纳入本组。
- `include-all`：设为 `true` 时引入配置里的全部节点和全部节点集，按名称排序。它不会引入其他代理组，要嵌套别的组仍需写在 `proxies` 里。还有两个范围更小的开关：`include-all-proxies` 只引入 `proxies` 段的节点，`include-all-providers` 只引入节点集，并且会让 `use` 失效。

### 筛选：filter、exclude-filter

`filter` 只保留名称匹配关键词或正则表达式的节点，`exclude-filter` 则是排除匹配的节点。比如 `filter: "(?i)港|hk|hongkong"` 只留下名称里带这些字样的节点，`(?i)` 表示不区分大小写。按官方文档，`filter` 作用于通过节点集和 `include-all-proxies` 引入的节点，对 `proxies` 里手动列出的成员不起作用。

筛选条件写得太窄，组里一个节点都不剩，是[代理组空白](/errors/proxy-group-empty/)的常见原因。

### 测速：url、interval、tolerance、lazy

- `url`：健康检查的测试地址，内核通过节点访问它来计算延迟。常用的是返回 204 状态码的轻量地址。
- `interval`：测试间隔，单位秒，不为 0 时启用定时测试。
- `tolerance`：仅 `url-test` 使用，节点切换容差，单位毫秒。数值越大切换越保守。
- `lazy`：官方文档写明默认为 `true`，表示这个组当前没有被使用时不做测试，可以减少无意义的测速流量。
- 还有 `timeout`（测试超时，单位毫秒）、`max-failed-times`（失败达到该次数后强制触发一次健康检查，默认 5）、`expected-status`（期望的 HTTP 状态码）等，一般保持默认。

需要留意：组上的 `url` 和 `interval` 管的是 `proxies` 里直接列出的节点，通过 `use` 引入的节点由节点集自己的 `health-check` 负责测试。

延迟测试全部超时，未必是节点全坏了，也可能是测速地址本身在当前节点上不可达，排查步骤见[节点全部超时](/errors/all-nodes-timeout/)。

### 负载均衡策略：strategy

仅 `load-balance` 使用，可选值：

- `round-robin`：把所有请求轮流分配给组内的节点。
- `consistent-hashing`：目标地址相同的请求固定分配给同一个节点。
- `sticky-sessions`：来源地址和目标地址都相同的请求分配给同一个节点，缓存 10 分钟后过期。

不写 `strategy` 时使用哪一种，以官方文档为准。无论哪种策略，访问不同网站时出口 IP 都可能不同，对登录状态敏感的服务容易反复要求验证，这是不建议把主出口设成 `load-balance` 的原因。

## 代理组选什么：按场景判断

- **只想省心，不关心用的是哪个节点：** 主出口用 `select`，里面第一项放一个 `url-test` 组，平时不用管，某个网站异常时再手动换。
- **需要固定地区：** 给每个地区建一个组，用 `filter` 按节点名筛选，类型用 `url-test` 或 `select`；流媒体、需要特定地区的服务在规则里指向对应的地区组。
- **有一条主力线路和几条备用线路：** 用 `fallback`，把主力放在列表第一位。
- **对登录状态敏感、出口 IP 一变就要求重新验证的网站：** 让它指向一个 `select` 组并固定节点，避免自动切换导致出口 IP 变化。
- **下载等不在乎出口 IP 的大流量场景：** 才考虑 `load-balance`。

自动类的组并不比手动的"高级"，它只是替你做了选择，而选择的依据只有测速地址的延迟这一项。延迟低不等于访问某个具体网站快，也不代表该节点能打开你要的服务。发现自动选出的节点不理想时，换成手动选择是正常做法。

另外，运行模式切到全局时使用的 GLOBAL 组由内核自动生成，里面包含全部节点和代理组，一般不需要自己在配置里定义。

## relay 类型已弃用

早期用 `relay` 类型的代理组实现链式代理（流量依次经过多个节点）。mihomo 官方文档已标明 `relay` 被弃用，替代做法是在节点上写 `dialer-proxy` 字段，指定它先经过哪个节点或代理组，详见[节点字段](/config/proxies/)。新写的配置不要再用 `relay`。

## 代理组和规则的关系

代理组定义"有哪些出口"，[规则](/config/rules/)决定"什么流量去哪个出口"。规则末尾写的策略名必须是某个代理组、节点或内置策略的名称。订阅里常见的"节点选择""国外媒体""漏网之鱼"这类组，本质上都是 `select` 或 `url-test`，只是名字和被哪些规则引用不同，组名本身没有特殊含义，可以随意取。
