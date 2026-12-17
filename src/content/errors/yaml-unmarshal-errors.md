---
title: "Clash 报 yaml: unmarshal errors 是什么原因，怎么改"
seoTitle: "Clash yaml unmarshal errors 原因与改法"
description: "配置文件报 yaml: unmarshal errors，说明它没有通过格式解析。常见原因是缩进没对齐、用了制表符、冒号后少空格、列表写成了字符串，或者把编码过的订阅和网页当成了配置。本页附错误写法与正确写法的对照。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash yaml unmarshal errors", "clash配置文件格式", "cannot unmarshal !!str", "did not find expected key"]
summary: "先看行号。line 1 就报错，多半整份文件不是 YAML；其他行号则检查那一行附近的缩进、冒号后的空格和列表前的短横线。"
faq:
  - q: "报错里的 line N 一定是写错的那一行吗？"
    a: "不一定。行号是解析器读不下去的位置，真正写错的地方常在这一行或它上面几行，比如上一行少了缩进或引号没有闭合。从报错行往上逐行检查即可。"
  - q: "我没有改过配置，为什么也会报 unmarshal errors？"
    a: "说明订阅链接这次返回的不是 Clash 格式的 YAML，常见的是 Base64 通用订阅或一个网页。用文本编辑器打开配置文件看第一行就能确认，问题要在订阅链接一侧解决。"
  - q: "可以把配置贴到在线 YAML 校验网站检查吗？"
    a: "不建议。配置里有节点地址、密码和订阅信息，贴到第三方网站等于把它们交了出去。用本地编辑器自带的 YAML 语法检查，或用内核的配置测试参数检查更稳妥。"
related: ["/errors/cannot-switch-profile/", "/errors/subscription-import-failed/", "/config/structure/", "/config/template/", "/config/override/"]
signatures: ["yaml: unmarshal errors", "cannot unmarshal !!str", "cannot unmarshal !!map", "into config.rawconfig", "did not find expected key", "mapping values are not allowed in this context", "found character that cannot start any token"]
category: "配置文件"
---

`yaml: unmarshal errors` 表示配置文件没有通过 YAML 解析：要么文件根本不是 YAML（比如把 Base64 订阅或网页当成了配置），要么某一行的缩进、冒号或类型写错了。从报错里的行号往上看。

## 先读懂报错的两种形态

YAML 是用缩进表示层级的文本格式，unmarshal 指把文本还原成程序里的数据结构。报错分两大类：

| 报错片段 | 属于 | 含义 |
|---|---|---|
| `did not find expected key`、`mapping values are not allowed in this context`、`found character that cannot start any token` | 语法类 | 文件结构本身读不下去 |
| `cannot unmarshal !!str ... into []string` 之类 | 类型类 | 结构合法，但字段的值不是内核期望的类型 |
| `cannot unmarshal !!str ... into config.RawConfig` | 类型类 | 整份文件只是一段字符串，不是配置 |

类型类报错里，`!!str` 是字符串，`!!map` 是键值映射，`!!seq` 是列表；`into` 后面是内核期望的类型，`[]string` 表示字符串列表，`int` 表示整数。

## 怎么定位到报错的那一行

报错里的 `line N` 是解析器停下来的行号，从 1 开始数。用能显示行号的文本编辑器打开配置文件，跳到那一行，连同它上面的三五行一起看：解析器报的是它读不下去的位置，写错的地方常常在前面。

类型类报错可能一次列出好几行，每一行是独立的一处，需要逐条修改。

另外，有的客户端校验的是合并覆写之后生成的配置，这时行号对应的是生成后的文件，而不是订阅原文件。行号对不上时，到客户端里查看运行时配置（不同版本的文字可能略有差异）再核对。

## 情况一：整份文件不是 YAML

报错指向 `line 1`，并且是 `cannot unmarshal !!str ... into config.RawConfig`，基本可以确定文件内容是一整段 Base64，也就是通用订阅格式，而不是 Clash 配置。如果文件其实是一个网页（登录页、到期提示），通常会在开头几行报语法类错误。

用文本编辑器打开配置文件看第一行就能确认。这种情况不用改文件，要解决的是订阅链接返回的内容，见[订阅导入失败](/errors/subscription-import-failed/)。

## 情况二：类型写错

**对照一：`rules` 的每一条前面漏了短横线。** 下面的写法在 YAML 看来是一整段字符串，会报 `cannot unmarshal !!str ... into []string`：

```yaml
rules:
  DOMAIN-SUFFIX,example.com,DIRECT
  MATCH,DIRECT
```

正确写法是每条规则以“短横线加空格”开头：

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
  - MATCH,DIRECT
```

**对照二：`proxies` 写成了映射而不是列表。** 会报 `cannot unmarshal !!map into []map[string]interface {}`：

```yaml
proxies:
  name: "节点A"
  type: ss
  server: example.com
  port: 443
  cipher: aes-128-gcm
  password: "your-password"
```

正确写法是每个节点作为列表里的一项：

```yaml
proxies:
  - name: "节点A"
    type: ss
    server: example.com
    port: 443
    cipher: aes-128-gcm
    password: "your-password"
```

数字字段同理：`mixed-port` 这类端口字段只能写纯数字，带上引号或混进其他字符，就会报 `cannot unmarshal !!str ... into int`。

## 情况三：缩进没对齐，或者用了 Tab

**对照三：同一层的字段没有左对齐。** 下面的 `ipv6` 比 `enable` 少缩进了一格，解析器不知道它属于哪一层，报 `did not find expected key`（这段错误写法本身无法被解析）：

```text
dns:
  enable: true
 ipv6: false
```

正确写法：

```yaml
dns:
  enable: true
  ipv6: false
```

YAML 不允许用 Tab 做缩进，出现 Tab 时常见的报错是 `found character that cannot start any token`。在编辑器里打开“显示空白字符”，把 Tab 全部换成空格，并统一用 2 个空格表示一层。

## 情况四：冒号的问题

冒号后面必须有一个空格。`mode:rule` 不会被识别为键值对，要写成 `mode: rule`。

反过来，值里含有“冒号加空格”却没加引号时，解析器会把它当成又一层键值，报 `mapping values are not allowed in this context`：

```text
proxy-groups:
  - name: 节点选择: 手动
    type: select
    proxies:
      - DIRECT
```

正确写法是把整个值用引号包起来：

```yaml
proxy-groups:
  - name: "节点选择: 手动"
    type: select
    proxies:
      - DIRECT
```

节点名或组名里带冒号、井号，或者以 `*`、`&`、`!`、`[`、`{` 开头时，都要加引号。

## 改完怎么验证

保存后重新切换一次配置。行号变了，说明上一处已经修好，继续处理新的一处；报错变成了别的类型，就回到[无法切换到此配置文件](/errors/cannot-switch-profile/)按后半句重新分流。

两点提醒：

- 订阅下发的文件不要手改，下次更新会被覆盖。需要长期调整的内容写进[覆写](/config/override/)，覆写片段本身也是 YAML，同样要遵守上面的规则。
- 拿不准层级关系时，对照[配置文件结构总览](/config/structure/)和[最小配置模板](/config/template/)，看每个字段应该是单个值、列表还是映射。
