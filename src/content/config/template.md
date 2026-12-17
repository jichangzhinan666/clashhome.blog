---
title: "Clash YAML 模板：一份带逐行注释的最小可用配置"
seoTitle: "Clash 配置文件模板：带逐行中文注释的最小可用 YAML 示例"
description: "提供一份结构完整、带逐行中文注释的 Clash 最小配置模板，包含代理端口、运行模式、日志、域名解析、一个占位节点、两个代理组和一组以兜底规则收尾的分流规则，随后逐段解释每一部分的作用，并说明节点信息必须换成自己订阅里的真实内容。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash yaml 模板", "clash配置文件模板", "clash配置文件格式", "clash配置文件生成"]
summary: "模板的结构可以照抄，节点不行：server、port、password 都是占位值，必须换成自己订阅里的真实节点，否则只能加载、不能联网。"
faq:
  - q: "这份模板复制下来能直接上网吗？"
    a: "不能。模板里的节点是占位值，指向一个并不存在的服务器。它的作用是给出一份格式正确、结构完整的骨架，把节点部分换成自己订阅里的真实内容之后才能联网。"
  - q: "我已经有订阅了，还需要这份模板吗？"
    a: "正常使用不需要，订阅下发的就是一份完整配置。模板适合三种情况：想看懂订阅里每一段在做什么，想在路由器或服务器上直接运行内核，或者想自己掌控规则和分组、只让节点跟随订阅更新。"
  - q: "模板加载时报错，先查什么？"
    a: "先查缩进。复制过程中最容易出问题的是空格被换成了 Tab，或者某一行的缩进多了或少了一格。其次检查代理组里引用的节点名、规则里引用的代理组名，是否和定义处完全一致。"
related: ["/config/structure/", "/config/proxy-providers/", "/tools/config-builder/", "/errors/yaml-unmarshal-errors/", "/errors/cannot-switch-profile/"]
order: 12
keys: ["mixed-port", "allow-lan", "mode", "log-level", "dns", "proxies", "proxy-groups", "rules", "MATCH"]
---

下面是一份可以被 mihomo 内核直接加载的最小配置模板，每一行都带注释。它的结构可以原样照抄，但节点不行：`server`、`port`、`cipher`、`password` 全是占位值，必须换成自己订阅里的真实节点信息，否则配置能加载、代理组能显示，却连不上任何网站。

## 模板

```yaml
# ===== 通用字段 =====
mixed-port: 7890                 # 代理端口，HTTP 与 SOCKS5 共用
allow-lan: false                 # 不允许局域网内其他设备使用本机代理
mode: rule                       # 运行模式：按规则分流
log-level: info                  # 日志等级
ipv6: false                      # 不接收 IPv6 流量，网络支持时可改为 true
external-controller: 127.0.0.1:9090   # 控制接口，仅本机可访问

# ===== DNS =====
dns:
  enable: true                   # 启用内核的 DNS 模块
  ipv6: false                    # 不返回 IPv6 解析结果
  enhanced-mode: fake-ip         # 使用 fake-ip 模式
  fake-ip-range: 198.18.0.1/16   # 假地址所用的地址段
  fake-ip-filter:                # 名单内的域名返回真实地址
    - "*.lan"
    - "+.local"
  default-nameserver:            # 解析下面两组服务器自身的域名，只能填 IP
    - 223.5.5.5
    - 119.29.29.29
  nameserver:                    # 默认的解析服务器
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  proxy-server-nameserver:       # 专门用来解析节点服务器的域名
    - https://dns.alidns.com/dns-query

# ===== 节点（全部是占位值，必须替换）=====
proxies:
  - name: "占位节点"             # 节点名称，代理组靠它引用
    type: ss                     # 协议类型
    server: example.com          # 服务器地址
    port: 443                    # 服务器端口
    cipher: aes-256-gcm          # 加密方式
    password: "your-password"    # 密码
    udp: true                    # 允许 UDP 经过该节点

# ===== 代理组 =====
proxy-groups:
  - name: "代理"                 # 主出口，规则里引用的就是这个名字
    type: select                 # 手动选择
    proxies:
      - "自动选择"               # 可以嵌套另一个代理组
      - "占位节点"
      - DIRECT                   # 内置策略：直连

  - name: "自动选择"
    type: url-test               # 自动使用延迟最低的节点
    proxies:
      - "占位节点"
    url: "https://www.gstatic.com/generate_204"   # 测速地址
    interval: 300                # 每 300 秒测一次
    tolerance: 50                # 延迟差超过 50 毫秒才切换

# ===== 规则：自上而下匹配，首条命中即停 =====
rules:
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve      # 本机地址直连
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve       # 局域网地址直连
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - DOMAIN-SUFFIX,example.org,代理             # 示例：指定域名走代理
  - DOMAIN-SUFFIX,example.net,DIRECT           # 示例：指定域名直连
  - GEOSITE,cn,DIRECT                          # 国内域名直连
  - GEOIP,CN,DIRECT                            # 解析结果为国内 IP 的直连
  - MATCH,代理                                 # 兜底：其余全部走代理
```

## 逐段说明

### 通用字段

`mixed-port` 是系统代理和应用里要填的端口；`allow-lan` 为 `false` 表示只有本机能用；`mode: rule` 让下面的 `rules` 生效。`external-controller` 绑定在 `127.0.0.1`，供本机的面板连接，不对外暴露。在图形客户端里使用时，这几项通常以客户端设置页的值为准。

### dns

用的是最常见的组合：fake-ip 模式，加上国内可直连的加密 DNS。走代理的域名由节点服务器在远端解析，直连的国内域名由国内 DNS 解析。`proxy-server-nameserver` 单独负责节点域名，避免"要连节点得先解析域名、要解析域名又得先连节点"的循环。每个字段的含义见 [DNS](/config/dns/)。

### proxies

只放了一个 Shadowsocks 类型的占位节点，用来保证整份文件结构完整。**这一段不能照抄。** 真实节点的每个字段都必须与服务端一致，来源只能是你自己的订阅或自建服务器。节点类型也不一定是 `ss`，不同协议所需的字段不同，照着订阅里的原样复制整个节点即可，不要自己删改字段。

### proxy-groups

两个组：`代理` 是手动选择的主出口，里面嵌套了 `自动选择`；`自动选择` 是 `url-test`，在所列节点里自动挑延迟最低的。只有一个节点时自动选择没有实际意义，放在这里是为了演示结构，节点多了以后把名称逐个加进 `proxies` 列表即可。

组里列出的每个名称都必须真实存在。把 `占位节点` 改名之后，两个组里对它的引用也要同步修改，漏掉一处就会加载失败。

### rules

顺序是：本机与局域网地址 → 自己指定的域名 → 国内域名 → 国内 IP → 兜底。前四条带 `no-resolve`，表示只有目标本来就是 IP 时才判断，不为它们专门解析域名。`GEOSITE` 和 `GEOIP` 依赖内核的地理数据文件，本地没有时内核会在启动时联网下载。最后一行 `MATCH` 必须保留，并且始终位于末尾。更多类型和顺序上的注意事项见[规则](/config/rules/)。

模板没有写 `rule-providers`。规则不多时没必要用，等到需要引用成批的域名列表时再加。

## 节点很多时的写法：换成节点集

把几十个节点逐个抄进 `proxies`，既麻烦又无法跟随订阅更新。更省事的做法是把模板中的 `proxies` 段和 `proxy-groups` 段替换成下面这样，让内核自己从订阅地址拉取节点：

```yaml
proxy-providers:
  my-sub:
    type: http
    url: "https://example.com/your-subscription-url"   # 换成自己的订阅地址
    interval: 43200              # 每 12 小时更新一次
    health-check:
      enable: true
      url: "https://www.gstatic.com/generate_204"
      interval: 300

proxy-groups:
  - name: "代理"
    type: select
    proxies:
      - "自动选择"
      - DIRECT
    use:
      - my-sub                   # 把节点集里的节点也列出来供手动选择

  - name: "自动选择"
    type: url-test
    use:
      - my-sub
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 50
```

这种写法要求订阅地址返回内核能识别的节点列表，通常是带 `proxies:` 的 Clash 格式，字段说明见[节点集](/config/proxy-providers/)。

## 怎么验证改好的配置

1. 保存为 `.yaml` 文件，在客户端的订阅（Profiles）页以本地文件的方式导入并启用。不同版本的界面文字可能略有差异。
2. **能切换到这份配置、代理组页出现"代理"和"自动选择"两个组：** 说明格式和引用关系都正确。
3. **提示无法切换或加载失败：** 报错里带 `yaml:` 字样的是格式问题，对照 [yaml: unmarshal errors](/errors/yaml-unmarshal-errors/)；提示某个名称 not found 的是引用了不存在的节点或代理组。
4. **能加载，但节点延迟全部超时：** 如果节点还是占位值，这是预期结果；换成真实节点后再测。

不想从空白文件写起，可以用本站的[配置片段生成器](/tools/config-builder/)先生成各段，再拼到一起。各段之间的关系见[配置文件结构总览](/config/structure/)。请遵守所在地法律法规与所在网络的使用规定。
