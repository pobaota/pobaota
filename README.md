# 破宝塔 (Pobaota) — 纯净免绑定 Linux 服务器管理面板

官方网站：**[https://www.pobaota.com/](https://www.pobaota.com/)**

破宝塔提供免绑定官方手机号、无商业弹窗广告、剥离上游遥测上报的纯净 Linux 服务器可视化管理面板安装脚本与云端软件商店。支持一键部署 Nginx、Apache、MySQL、PHP 多版本、Redis、Docker 以及免费自动续期 HTTPS 证书。

---

## 快速一键安装（SSH `root` 权限执行）

### 1. 稳定版 12.0.0（生产环境优选 · 只修缺陷与安全更新）

- 详细说明：<https://www.pobaota.com/install/12.html>

```bash
url=https://install.pobaota.com/install/installStable_12.sh; if [ -f /usr/bin/curl ]; then curl -sSO "$url"; else wget -O installStable_12.sh "$url"; fi; sudo bash installStable_12.sh
```

### 2. 正式版 13.1.0（持续特性维护 · 推荐 Debian 12 / Ubuntu 22+）

- 详细说明：<https://www.pobaota.com/install/13.html>

```bash
url=https://install.pobaota.com/install/install_panel.sh; if [ -f /usr/bin/curl ]; then curl -sSO "$url"; else wget -O install_panel.sh "$url"; fi; sudo bash install_panel.sh
```

---

## 安装与运维文档导航

- [宝塔 `bt` 命令行速查大全（`bt default` / `bt 5` 重置密码 / 改端口）](https://www.pobaota.com/commands.html)
- [Debian 12 / 11 安装完整教程](https://www.pobaota.com/guides/debian.html)
- [Ubuntu 22.04 / 24.04 LTS 安装完整教程](https://www.pobaota.com/guides/ubuntu.html)
- [CentOS 7 停服换源与 Rocky Linux 9 安装教程](https://www.pobaota.com/guides/centos.html)
- [稳定版 12.0.0 与正式版 13.1.0 选型对比](https://www.pobaota.com/guides/compare.html)
- [25 项常见问题与面板无法访问排障手册](https://www.pobaota.com/faq.html)
- [公开版本更新日志](https://www.pobaota.com/changelog.html)

---

## English Overview

**Pobaota** (<https://www.pobaota.com/>) provides a clean, account-free Linux web server control panel (compatible with BT-Panel / aaPanel workflows) with two maintained channels: **Stable 12.0.0** for production workloads and **Official 13.1.0** for modern distributions such as **Debian 12**, **Ubuntu 22.04/24.04 LTS**, and **Rocky Linux 9**.
