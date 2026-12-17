---
title: "Clash 代理组空白、为空是怎么回事"
seoTitle: "Clash 代理组空白怎么办：代理组为空的四种常见原因与排查方法"
description: "Clash 代理页里的代理组是空的，或者加载配置时提示缺少成员，原因通常是订阅没有拉到节点、筛选条件把节点全部过滤掉、节点集没有下载成功，或者覆写把整段代理组替换了。本页逐项给出验证方法和对应的修改办法。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash代理组空白", "clash代理组为空", "use or proxies missing", "clash 代理组是什么意思"]
summary: "先打开配置文件看 proxies 下有没有节点；有节点而组是空的，再查这个组的 filter、它引用的节点集，以及有没有被覆写替换。"
faq:
  - q: "代理组里只有一个 COMPATIBLE 是什么意思？"
    a: "COMPATIBLE 是 mihomo 在代理组没有任何可用成员时放进去的占位项，行为相当于直连。看到它说明这个组实际上是空的，要去查筛选条件或节点集为什么没有内容。"
  - q: "更新订阅之后，原来有节点的分组为什么变空了？"
    a: "多数是服务商调整了节点名称，而代理组的 filter 还按旧名称匹配，结果一条都选不中。把 filter 临时去掉验证一下，再按新的命名方式改写筛选条件。"
  - q: "代理组里的 use 和 proxies 有什么区别？"
    a: "proxies 里写的是节点名或其他代理组的名字，use 里写的是 proxy-providers 中节点集的名字。一个组至少要有其中之一，或者开启 include-all，否则配置会被拒绝加载。"
related: ["/errors/cannot-switch-profile/", "/errors/subscription-update-failed/", "/config/proxy-groups/", "/config/proxy-providers/", "/config/override/"]
signatures: ["代理组空白", "代理组为空", "`use` or `proxies` missing", "use or proxies missing", "compatible", "doesn't match any proxy, please check your filter", "file doesn't have any proxy", "file must have a `proxies` field"]
category: "配置文件"
---

代理组空白有四个来源：订阅没有拉到节点、`filter` 把节点全筛掉了、`proxy-providers` 没下载成功、覆写把 `proxy-groups` 整段替换了。先看配置文件里 `proxies` 下有没有节点，再逐项排除。

如果是加载配置时直接报 `use or proxies missing`，说明某个代理组在配置里就没有写任何成员，属于下面的原因四。

## 先分清是哪一种“空”

| 现象 | 说明 | 看哪一节 |
|---|---|---|
| 切换配置时报 `` `use` or `proxies` missing `` | 某个组既没有 `proxies` 也没有 `use`，整份配置被拒绝加载 | 原因四 |
| 所有组都是空的，或只剩 `DIRECT`、`REJECT` | 整份订阅里没有节点 | 原因一 |
| 个别组是空的，或里面只有一个 `COMPATIBLE` | 这个组的筛选条件没匹配到节点，或它引用的节点集没有内容 | 原因二、三 |

`COMPATIBLE` 是 mihomo 在一个组里没有任何可用成员时放进去的占位项，行为相当于直连。看到它，就可以把这个组当作空的来处理。

另外，有的客户端在直连模式下不显示代理组列表，排查前先确认当前是规则模式或全局模式。

## 原因一：订阅里本来就没有节点

套餐到期、流量用尽或订阅链接被重置之后，服务端返回的配置里 `proxies` 可能是空的，或者只有几条提示性质的条目。用文本编辑器打开当前的配置文件，看 `proxies:` 下面有没有内容，就能确认。处理方法见[订阅更新失败](/errors/subscription-update-failed/)。

## 原因二：filter 把节点全过滤掉了

`filter` 是代理组上的字段，用关键词或正则表达式按节点名筛选。它作用于通过 `use` 引入的节点集，以及通过 `include-all`、`include-all-proxies` 引入的节点。

最常见的情况是：配置模板里写着 `filter: "香港"`，而服务商把节点名改成了 `HK 01` 或 `Hong Kong`，结果一条也匹配不到。写筛选条件时把常见的几种写法都列上，并用 `(?i)` 忽略大小写：

```yaml
proxy-groups:
  - name: "香港"
    type: url-test
    include-all: true
    filter: "(?i)港|hk|hong kong"
    url: "https://www.gstatic.com/generate_204"
    interval: 300
```

验证方法：临时删掉这个组的 `filter` 再重新加载，节点出现了，就说明是筛选条件的问题。`exclude-filter` 写得太宽也会造成同样的结果。

## 原因三：proxy-providers 没下载成功

[节点集 proxy-providers](/config/proxy-providers/) 是内核启动之后才去下载的。下载失败不会让配置加载失败，但引用它的代理组会是空的。到日志里搜这个节点集的名字，常见的原因有：

- 地址打不开，或 `proxy` 字段指定的出口当时不通。
- 返回的 YAML 里没有 `proxies` 字段，报 `` file must have a `proxies` field ``。
- 文件里没有节点，报 `file doesn't have any proxy`。
- 节点集自己的 `filter` 没匹配到，报 `doesn't match any proxy, please check your filter`。

客户端里一般有节点集（Providers）的更新按钮（不同版本的文字可能略有差异），修好原因之后手动更新一次。

## 原因四：覆写替换了 proxy-groups，或组本身没有成员

很多客户端的 Merge 类覆写对顶层字段是整段替换。在覆写里写了 `proxy-groups:`，订阅自带的代理组就全部不存在了，只剩你写的那几个。具体的合并方式以所用客户端的说明为准，可参考[覆写](/config/override/)。由此带来三种报错：

- 新写的组既没有 `proxies` 也没有 `use`，也没开 `include-all`：报 `` `use` or `proxies` missing ``。
- 组里引用的节点名或组名在订阅里并不存在：报 `'xxx' not found`。
- 规则还指向已经被替换掉的旧组名：报 `proxy [xxx] not found`。

验证方法是先关掉覆写再重新加载。如果订阅自带的组恢复了，就回头修改覆写的内容。

## 一个组怎样才算“有成员”

一个代理组至少要满足下面三者之一，否则加载时就会被拒绝：

- `proxies` 里写了节点名，或其他代理组的名字。
- `use` 里写了 `proxy-providers` 中节点集的名字。
- 开启了 `include-all`（或 `include-all-proxies`、`include-all-providers`），自动引入全部节点或节点集。

满足了这个条件只代表配置能加载。成员是否真的有内容，还取决于筛选条件和节点集的下载结果，也就是上面的原因二和原因三。各字段的完整含义见[代理组](/config/proxy-groups/)。
