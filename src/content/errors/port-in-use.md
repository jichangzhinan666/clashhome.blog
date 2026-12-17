---
title: "Clash 端口被占用（bind: address already in use）怎么解决"
seoTitle: "Clash 端口被占用怎么办：查出占用进程或更换 mixed-port"
description: "Clash 日志出现 bind: address already in use 等报错，说明监听端口已被占用。本页给出 Windows、macOS、Linux 查找占用进程的命令、修改 mixed-port 的做法，以及 Windows 上 Hyper-V 与 WSL 保留端口范围导致的特殊情况。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash端口被占用", "clash端口为0", "clash端口号在哪里看"]
summary: "端口被占用通常是另一个 Clash 实例或代理软件在用同一端口：退出它，或把 mixed-port 换成别的值。"
faq:
  - q: "把端口改成多少比较合适？"
    a: "没有固定答案，选一个 1024 到 65535 之间、当前没有被占用、也不在系统保留范围内的端口即可。改完后用查询命令确认监听这个端口的是 Clash 内核。"
  - q: "改了端口以后还需要改别的地方吗？"
    a: "客户端的系统代理开关一般会自动使用新端口。手动填写过端口的地方需要自己同步修改，比如浏览器代理扩展、终端里的环境变量、局域网里其他设备上的代理设置。"
  - q: "用命令查不到任何占用进程，为什么还是报端口错误？"
    a: "在 Windows 上很可能是端口落在了系统保留的排除范围里，常见于启用了 Hyper-V、WSL 或 Docker 的电脑。用 netsh 查看排除范围，换一个范围之外的端口即可。"
related: ["/errors/port-zero/", "/config/general/", "/errors/system-proxy-not-working/", "/errors/app-wont-open/", "/errors/lan-share-not-working/"]
signatures: ["bind: address already in use", "only one usage of each socket address", "an attempt was made to access a socket in a way forbidden by its access permissions", "端口被占用", "端口已被占用", "listen tcp"]
category: "启动与端口"
---

日志里出现 `bind: address already in use`，说明内核要监听的端口已经被别的进程占用，最常见的占用者是没退干净的 Clash 实例或其他代理软件。办法有两个：让占用者退出，或者给 Clash 换一个端口。

Windows 上同一问题的报错原文是 `Only one usage of each socket address (protocol/network address/port) is normally permitted`，含义相同。

## 先看报错里的地址

报错一般形如 `listen tcp 127.0.0.1:7890: bind: ...`，冒号后面的数字就是冲突的端口。先确认它是哪一个：

- 代理端口：`mixed-port`、`port`、`socks-port`，见 [通用字段](/config/general/)；
- 外部控制端口：`external-controller` 里的端口，面板和客户端界面靠它与内核通信；
- DNS 监听端口：`dns` 段的 `listen`。

改端口时要改对应的那个字段，不要一律去改 `mixed-port`。

## 最可能的原因

1. **另一个 Clash 实例还在运行。** 上一次没有正常退出，内核进程残留；或者同时装了两个客户端，各自带一个内核。
2. **其他代理或加速软件用了同一个端口。** 代理软件的默认端口常常集中在相近的数字上，容易撞车。
3. **Windows 把这个端口划进了保留范围。** 启用 Hyper-V、WSL 或 Docker 的电脑上常见，特点是查不到任何占用进程。
4. **开发工具或本地服务碰巧用了这个端口。** 概率较低，但查出来的进程名会直接告诉你。

## 查出是谁占了端口

下面以 7890 为例，请换成报错里的实际端口。这些命令都只是查询，不会改动系统。

### Windows

```powershell
netstat -ano | findstr :7890
```

找到状态为 `LISTENING` 的那一行，最后一列是进程号（PID）。假设是 12345，再查进程名：

```powershell
tasklist | findstr 12345
```

- 进程名是 Clash 或 mihomo 相关的：有残留的内核，或另一个客户端在运行。从托盘退出它，退不掉就在任务管理器里结束这个进程。
- 进程名是别的软件：退出它，或者给 Clash 换端口。
- 第一条命令没有任何输出：跳到下面“Windows 保留端口范围”一节。

### macOS 与 Linux

```bash
lsof -i :7890
```

输出的第一列是进程名，第二列是 PID。查不到时在前面加 `sudo` 再试，因为普通用户看不到其他用户的进程。Linux 上也可以用 `ss -ltnp | grep 7890`。

## 更换 mixed-port

不想动占用者，就给 Clash 换端口。图形客户端在设置页里通常有端口设置项（不同版本的文字可能略有差异），改完会自动重启内核；直接维护配置文件的，修改顶层字段：

```yaml
mixed-port: 7897
```

`mixed-port` 是同时支持 HTTP 和 SOCKS5 的混合端口。改完之后有两件事要做：

- 回到日志确认不再报 `bind` 错误，并用上面的命令确认监听新端口的是 Clash 内核；
- 同步修改手动填写过端口的地方：浏览器代理扩展、终端环境变量、局域网里其他设备上的代理设置。

## Windows 保留端口范围（Hyper-V、WSL）

启用了 Hyper-V、WSL 或 Docker 的 Windows 会预留若干段端口，落在这些范围内的端口普通程序无法监听，而且 `netstat` 里看不到占用进程。此时报错往往是另一句：`An attempt was made to access a socket in a way forbidden by its access permissions`。

查看当前的排除范围：

```powershell
netsh interface ipv4 show excludedportrange protocol=tcp
```

输出是若干行“开始端口、结束端口”。如果 Clash 的端口落在其中某一段里，原因就确定了。最省事的做法是把端口换到所有范围之外。

这些范围可能在重启后变化，所以会出现“昨天还好、今天突然报错”的现象。熟悉系统管理的用户也可以在管理员终端依次执行 `net stop winnat` 和 `net start winnat`，让系统重新分配动态保留范围；这会短暂中断 WSL、Docker 等依赖它的网络，不熟悉的话优先选择换端口。

## 还不行怎么办

- 端口冲突解决后界面上端口仍显示为 0，按 [端口为 0](/errors/port-zero/) 继续排查。
- 每次开机都冲突：检查是否有两个客户端同时设置了开机自启，只保留一个。
- 换了端口后系统代理不生效，见 [系统代理不生效](/errors/system-proxy-not-working/)；手机等其他设备连不上，见 [局域网共享无法上网](/errors/lan-share-not-working/)。
