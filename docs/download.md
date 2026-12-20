---
prev: false
next: false
editLink: false
description: 下载 DeepStudent：macOS（Apple Silicon / Intel）、Windows、Linux（AppImage / deb）与 Android 安装包，以及自托管 WebUI & PWA 指引，提供 GitHub Releases 与 Cloudflare 镜像双通道。
---

<script setup>
import CopyLine from './.vitepress/theme/components/CopyLine.vue'
import DownloadFaq from './.vitepress/theme/components/DownloadFaq.vue'
import DownloadPick from './.vitepress/theme/components/DownloadPick.vue'
import DownloadRows from './.vitepress/theme/components/DownloadRows.vue'
import { formatDate, release } from './.vitepress/theme/utils/downloads.js'

const publishedAt = formatDate(release?.publishedAt)
</script>

# 下载

选择适合设备的 DeepStudent 安装包。默认走国内镜像，也可以从 GitHub Releases 下载，两边是同一个文件。
DeepStudent 免费开源。可连接自己选择的模型，模型服务商可能另外收费。部分截图取自 v0.20.27 开发预览版。以下安装包对应已发布的正式版。

<p class="dl-version">
  当前正式版 <strong>{{ release.version }}</strong><template v-if="publishedAt"> · 发布于 <strong>{{ publishedAt }}</strong></template>
</p>

<DownloadPick />

## 桌面端

<DownloadRows group="desktop" />

## 移动端

<DownloadRows group="mobile" />

## 安装说明

### macOS

1. 下载 `.dmg` 文件
2. 双击打开，把 DeepStudent 拖进「应用程序」文件夹
3. 首次打开时若提示「已损坏」或「无法验证开发者」，请先核实来源和芯片型号，重新下载匹配的安装包。若仍无法验证，暂停安装并联系[支持团队](support.md)。

### Windows

1. 下载 `.exe` 安装程序
2. 双击运行，按向导完成安装（v0.20 起内置运行环境，不再依赖系统 WebView2 Runtime）
3. 安装完成后从开始菜单或桌面快捷方式启动

### Linux

两种主力格式装的是同一个应用，任选其一（均为 x86_64）：

- **AppImage**：免安装且支持应用内原地更新，加上执行权限即可运行；若报 FUSE 相关错误，先装 `libfuse2`（Ubuntu 24.04 起叫 `libfuse2t64`），或在启动命令后加上 `--appimage-extract-and-run`

<CopyLine command="chmod +x Deep.Student_*.AppImage && ./Deep.Student_*.AppImage" />

- **deb**（Debian、Ubuntu 及其衍生版）：在下载目录执行

<CopyLine command="sudo apt install ./Deep.Student_*_amd64.deb" />

> 说明：v0.20 起不再提供 `.rpm` 安装包；如需旧版 `0.11.x` 的 `.rpm` 包，仍可在 [GitHub Releases](https://github.com/helixnow/deep-student/releases) 获取。

### Android

下载 ARM64 版 APK，在设备上打开文件，核对应用名称和来源，按系统提示安装。更新时可以在应用中检查新版本，再打开链接下载新版 APK。

### 安装之后

1. 阅读并同意首次启动协议。按引导配置模型，也可稍后到 **设置 → 模型服务** 添加密钥、使用账号授权或接入本地模型。详见[快速上手](./start.md)。
2. 把一份 PDF 教材或笔记导入**资料库**。
3. 在**对话**里引用这份资料，试着问一个问题或生成思维导图。

## 进阶方式：自托管 WebUI & PWA / 跨版本升级

### 自托管 WebUI 与 PWA

在装有 Node.js 24+ 的电脑或服务器上获取[主项目源码](https://github.com/helixnow/deep-student)，在项目根目录用 npm 安装依赖。

<CopyLine command="npm ci --legacy-peer-deps" />

生产部署先构建网页，再启动服务。每次更新源码后请重新构建，并重启服务。

<CopyLine command="npm run build:web && npm run web:prod" />

本地开发使用 `npm run web`。服务默认仅在本机可访问。终端输出的启动链接含可重复使用的访问令牌，请勿分享链接、终端截图或含令牌的日志。

如需跨设备访问，请按[自托管指南](/user-guide/webui-pwa)配置访问地址、身份验证和反向代理。安装 PWA 需要支持该功能的浏览器，并使用 HTTPS 或本机 `localhost`。

### 从 0.11.x 升级到 0.20.x

新版会使用原来的数据目录并迁移设置。升级前建议先导出带密码的完整备份，另存到其他设备。详见[备份与恢复](/user-guide/data-sync)。

## 系统要求

<ul class="dl-notes">
  <li class="dl-notes__item"><strong>macOS</strong> —— macOS 13.0 及以上，Apple Silicon 与 Intel 均可。</li>
  <li class="dl-notes__item"><strong>Windows</strong> —— Windows 10（64 位）及以上（v0.20 起不再依赖系统 WebView2 Runtime）。</li>
  <li class="dl-notes__item"><strong>Linux</strong> —— 64 位 x86_64 现代发行版（v0.20 起内置 Electron 运行时，不再需要 WebKitGTK 4.1）。</li>
  <li class="dl-notes__item"><strong>Android</strong> —— Android 7.0（API 24）及以上 ARM64 设备。</li>
  <li class="dl-notes__item"><strong>iPhone / iPad</strong> —— 可通过浏览器访问自托管 WebUI。原生应用要求 iOS 15 及以上，暂无官方安装包，需用 Xcode 和 Capacitor 从源码构建。</li>
</ul>

## 常见问题

<DownloadFaq />
