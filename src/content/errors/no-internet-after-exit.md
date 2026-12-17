---
title: "退出或卸载 Clash 后无法上网怎么恢复"
seoTitle: "退出或卸载 Clash 后无法上网：关闭残留系统代理的恢复步骤"
description: "退出或卸载 Clash 之后网页全部打不开，通常是系统代理设置还指向 127.0.0.1 的本机端口。本页给出 Windows 与 macOS 关闭残留代理的步骤和命令，并说明 TUN 残留的虚拟网卡与 DNS、浏览器代理扩展、终端环境变量等其他残留的检查方法。"
date: "2026-12-16"
updated: "2026-12-16"
keywords: ["clash无法上网", "clash连不上网", "clash无法使用", "clash系统代理点不了"]
summary: "退出后断网，多半是系统代理还指向 127.0.0.1 的端口：到系统的代理设置里把它关掉即可恢复。"
faq:
  - q: "为什么有时候退出 Clash 不会断网，有时候会？"
    a: "正常退出时，客户端会把系统代理设置恢复原状。进程被强行结束、电脑突然断电或客户端崩溃时，这一步来不及执行，设置就留在了系统里。"
  - q: "关闭系统代理后微信能用，浏览器还是打不开网页，为什么？"
    a: "说明残留的代理设置在浏览器这一层。检查浏览器里的代理切换类扩展，把它切换到直接连接或系统代理模式。Firefox 还要检查它自己的连接设置。"
  - q: "卸载之前应该先做什么，才能避免这个问题？"
    a: "先在客户端里关闭系统代理和 TUN 模式，再从托盘菜单正常退出，然后卸载。装过服务模式的，先在客户端里卸载服务。"
related: ["/errors/system-proxy-not-working/", "/errors/tun-no-internet/", "/errors/connected-but-no-internet/", "/errors/service-mode-install-failed/", "/guides/tun-mode/"]
signatures: ["退出后无法上网", "卸载后无法上网", "关闭clash后没网", "err_proxy_connection_failed", "代理服务器拒绝连接", "代理服务器出现问题"]
category: "系统代理与 TUN"
---

退出或卸载 Clash 后网页全部打不开，多半是系统代理设置残留：系统仍把请求发往 `127.0.0.1` 的某个端口，而那里已经没有程序在监听，把系统的代理设置关掉就能恢复。少数情况是 TUN 留下的 DNS 设置或浏览器扩展里的代理没清理。

下面涉及的系统设置路径，不同系统版本的文字可能略有差异。

## 先确认是不是代理残留

两个特征基本可以确定：

- 浏览器的错误页提到代理。Chrome、Edge 显示 `ERR_PROXY_CONNECTION_FAILED`，Firefox 提示“代理服务器拒绝连接”。
- 不走系统代理的程序（很多聊天软件、游戏）还能联网，只有浏览器等不行。

如果所有程序都不通，连 `ping 223.5.5.5` 也不通，就不是代理残留，而是网络本身或 TUN 残留的问题，直接看后面的“TUN 模式的残留”一节。

## Windows 恢复步骤

1. 打开“设置 → 网络和 Internet → 代理”。
2. 在手动设置代理部分，关闭“使用代理服务器”。
3. 同一页面里的“使用设置脚本”如果是开着的，而且地址指向 `127.0.0.1`，也一并关闭。
4. 重新打开浏览器测试。

想用命令确认当前状态，可以执行下面的只读命令，返回 `0x0` 表示已经关闭：

```powershell
reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyEnable
```

上面改的是大多数桌面程序使用的代理设置。系统里还有一套给系统服务使用的 WinHTTP 代理，一般不会被客户端修改，但如果系统更新、应用商店仍然异常，可以检查并重置它：

```powershell
netsh winhttp show proxy
netsh winhttp reset proxy
```

第一条只是查看，显示“直接访问（没有代理服务器）”就不用管；第二条需要在管理员终端里执行，作用是把 WinHTTP 代理恢复为直连，不影响其他设置。

## macOS 恢复步骤

1. 打开“系统设置 → 网络”，选中正在使用的网络服务（如 Wi-Fi），点“详细信息”。
2. 进入“代理”，把网页代理（HTTP）、安全网页代理（HTTPS）、SOCKS 代理、自动代理配置全部关闭，确认保存。
3. 同时使用有线和无线网络的，两个网络服务都要检查，因为 macOS 的代理是按网络服务分别保存的。

也可以在终端里处理，`"Wi-Fi"` 换成你的网络服务名（用第一条命令列出）：

```bash
networksetup -listallnetworkservices
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
```

后三条命令分别关闭该网络服务的 HTTP、HTTPS 和 SOCKS 代理，不会删除其他网络配置。

## TUN 模式的残留

TUN 模式会创建虚拟网卡并修改路由，部分客户端还会临时修改系统 DNS。正常退出时这些都会还原；异常退出后可能留下：

- **DNS 指向不存在的地址。** Windows 用 `ipconfig /all`，macOS 用 `networksetup -getdnsservers "Wi-Fi"` 查看。DNS 是陌生地址或 `198.18` 开头的地址时，在网卡设置里把 DNS 改回自动获取；macOS 可以执行 `networksetup -setdnsservers "Wi-Fi" empty`，它的作用是清空手动 DNS，恢复为自动获取。
- **残留的虚拟网卡和路由。** 重启电脑是最简单的清理方式，虚拟网卡和临时路由不会保留到重启之后。
- **残留的后台服务。** 卸载前没有卸载服务模式的，系统里可能还留着服务，确认和清理方法见 [无法安装服务模式](/errors/service-mode-install-failed/)。

TUN 的工作方式见 [TUN 模式是什么](/guides/tun-mode/)。

## 其他会残留代理的地方

- **浏览器的代理切换类扩展。** 扩展里的情景模式仍然指向 `127.0.0.1` 的端口时，浏览器不会理会系统设置。切换到直接连接或系统代理。
- **Firefox 的连接设置。** 在它自己的设置里搜索“代理”，改为不使用代理或使用系统代理设置。
- **终端环境变量。** 写进 shell 配置文件或系统环境变量里的 `HTTP_PROXY`、`HTTPS_PROXY`、`ALL_PROXY` 会一直生效，删掉对应的行后重开终端。
- **单独配置过代理的工具。** 比如 git，可以用 `git config --global --get http.proxy` 查看，用 `git config --global --unset http.proxy` 清除。

## 还不行怎么办

以上都清理过仍然不能上网，重启电脑和路由器各一次，再用另一台设备连接同一个网络对比。另一台设备也不通，问题在网络本身，与 Clash 无关。

之后如果还要继续使用 Clash，养成先关系统代理、再从托盘退出的习惯。重新打开后系统代理打不开，见 [系统代理不生效](/errors/system-proxy-not-working/)；Clash 开着却上不了网，是另一类问题，见 [开了代理却连不上网](/errors/connected-but-no-internet/)。
