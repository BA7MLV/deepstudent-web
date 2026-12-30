---
description: DeepStudent v0.20 架构与开发者文档：Electron 45、Capacitor 8.6、WebUI/PWA 与 Cordis 4 双内核插件架构概览、本地开发构建命令及主仓库技术文档索引。
---

# 架构与开发者文档

本页为参与 DeepStudent 源码构建、自托管部署或 `.dstuplugin` 插件开发的开发者提供快速入口。日常使用说明请阅读 [用户指南总览](/user-guide/)，架构演进背景见 [项目历程](/timeline)。

为插件、网站或教程添加 DeepStudent 标志时，可从[品牌资源](/brand)下载透明图片、CSS 变量与 JSON 配色表。

## v0.20 双内核插件架构概览

桌面端、Android 和 WebUI 共用 TypeScript 业务代码与插件契约。不同平台的能力由宿主提供。

- **运行环境**。桌面端使用 Electron 45，移动端使用 Capacitor 8.6，自托管 WebUI 与 PWA 使用 Node.js 24+。移动应用和浏览器端可用的系统接口与桌面端不同。
- **插件与接口**。后端使用 `@deepseek-ai/cordis` 4 管理插件依赖与生命周期。参阅[桌面端装配清单](https://github.com/helixnow/deep-student/blob/main/host/profiles/desktop.json)、[移动端装配清单](https://github.com/helixnow/deep-student/blob/main/host/profiles/mobile.json)和[前端官方插件目录](https://github.com/helixnow/deep-student/tree/main/src/ui-plugins/official)。命令、事件和类型数量以对应版本的 [IPC 契约汇总](https://github.com/helixnow/deep-student/blob/main/contracts/ipc/SUMMARY.md)为准。
- **数据与原生能力**。SQLite、LanceDB、PDF 解析及系统凭据存储等能力通过原生模块和 WebAssembly 提供。桌面内嵌浏览器与 WebUI 受管远程浏览器使用不同的宿主实现。原生窗口共享仅面向支持的 macOS 和 Windows 桌面环境。
- **扩展方式**。可以用 `.dspack` 分享学习配置，或使用 `.dstuplugin` 扩展功能。开发和安装代码插件前请阅读下方安全模型，留意同进程运行的信任边界。

## 本地开发与构建快速命令

在[客户端主仓库](https://github.com/helixnow/deep-student)根目录使用 **Node.js 24+** 和 `npm`。按需选择下列命令。复现正式版时，请使用对应发布标签的源码和构建指南。

```bash
# 1. 安装依赖
npm ci --legacy-peer-deps

# 2. 启动 Electron 桌面端开发模式
npm run dev:electron

# 3. 启动自托管 WebUI 开发服务，默认只允许本机访问
npm run web

# 4. 构建并运行 WebUI / PWA 生产模式
npm run build:web && npm run web:prod

# 5. 构建 Android Debug APK（需 JDK 21 与 Android SDK Platform 36）
npm --prefix mobile ci --legacy-peer-deps
node mobile/scripts/build-apk.mjs

# 6. 校验插件契约、边界约束与 TypeScript 类型
npm run check:plugins
```

WebUI 启动链接含访问令牌，有效期内可重复登录。贴出调试输出前，请移除令牌和含令牌的链接。跨设备访问和 PWA 安装步骤见[自托管指南](/user-guide/webui-pwa)。

桌面打包与测试可参照[构建配置](https://github.com/helixnow/deep-student/blob/main/docs/BUILD-CONFIG.md)。下方分别列出测试和打包命令。

```bash
# 运行 Host 与插件测试套件
npm run test:host
npm run test:plugins

# 桌面端打包（按目标平台选择 --mac / --win / --linux，或 --dir 仅生成解包目录）
npm run build
npx @electron/rebuild -f -w better-sqlite3
node electron/scripts/package.mjs --mac
```

## 主仓库技术文档索引

以下权威技术文档维护在主项目仓库 [`helixnow/deep-student`](https://github.com/helixnow/deep-student) 中，随代码同步更新：

### 构建、代码规范与模型接口

- [构建与打包指南（`docs/BUILD-CONFIG.md`）](https://github.com/helixnow/deep-student/blob/main/docs/BUILD-CONFIG.md) — Electron 桌面端、Capacitor Android/iOS 与 CI 打包流程说明。
- [构建脚本速查（`docs/README-BUILD.md`）](https://github.com/helixnow/deep-student/blob/main/docs/README-BUILD.md) — 本地开发、浅克隆构建号与多平台打包命令速查。
- [代码规范（`docs/CODE_STYLE.md`）](https://github.com/helixnow/deep-student/blob/main/docs/CODE_STYLE.md) — TypeScript / Host / 前端代码风格与工程规范。
- [前端体系与设计令牌（`docs/frontend/README.md`）](https://github.com/helixnow/deep-student/blob/main/docs/frontend/README.md) — 组件规范、设计令牌、界面模式与 UI 评审清单。
- [WebUI 与 PWA 部署架构（`docs/WEBUI-AND-PWA.md`）](https://github.com/helixnow/deep-student/blob/main/docs/WEBUI-AND-PWA.md) — 自托管服务端架构、身份认证、PWA 离线与安装机制、反向代理参考。
- [DeepSeek 官方应用 API 接入说明（`docs/DEEPSEEK-API.md`）](https://github.com/helixnow/deep-student/blob/main/docs/DEEPSEEK-API.md) — DeepSeek 官方应用接口、搜索与 Fetch 集成规范。

### 插件系统与安全模型

- [Plugin v2 三层扩展概览（`docs/plugins/PLUGIN-V2.md`）](https://github.com/helixnow/deep-student/blob/main/docs/plugins/PLUGIN-V2.md) — 零代码 `.dspack` 学习包、AI 插件工坊与完整 Cordis 插件三层扩展模型。
- [插件系统架构（`docs/plugins/ARCHITECTURE.md`）](https://github.com/helixnow/deep-student/blob/main/docs/plugins/ARCHITECTURE.md) — Cordis 4 双内核宿主、官方 UI 插件与用户插件运行模型。
- [前端插件扩展规范（`docs/plugins/FRONTEND.md`）](https://github.com/helixnow/deep-student/blob/main/docs/plugins/FRONTEND.md) — UI 插件内核、插槽机制、注册表与 `UiErrorBudget` 隔离。
- [插件开发 SDK（`docs/plugins/SDK.md`）](https://github.com/helixnow/deep-student/blob/main/docs/plugins/SDK.md) — `.dstuplugin` 包格式、清单字段、前后端 API 与开发示例。
- [插件能力清单（`docs/plugins/CAPABILITIES.md`）](https://github.com/helixnow/deep-student/blob/main/docs/plugins/CAPABILITIES.md) — 插件可声明权限、工具面与宿主能力边界参考。
- [插件安全模型（`docs/plugins/SECURITY.md`）](https://github.com/helixnow/deep-student/blob/main/docs/plugins/SECURITY.md) — 同进程运行信任边界、`ds-plugin://` 校验、Electron Fuses、`--safe-mode` 与故障自愈机制。
- [插件与宿主升级兼容（`docs/plugins/UPGRADES.md`）](https://github.com/helixnow/deep-student/blob/main/docs/plugins/UPGRADES.md) — 更新前插件兼容性预检、`0.11.x → 0.20.x` 迁移策略与版本兼容规则。

## 参与贡献

DeepStudent 遵循 [AGPL-3.0-or-later](https://github.com/helixnow/deep-student/blob/main/LICENSE) 开源协议。欢迎在 [GitHub Issues](https://github.com/helixnow/deep-student/issues) 反馈缺陷、讨论架构或提交 Pull Request。
