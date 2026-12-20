---
description: 关于 DeepStudent：开源、本地优先的 AI 学习工作台（AGPL-3.0-or-later），Electron 45 / Capacitor 8.6 / WebUI & PWA / Cordis 4 双内核插件架构、系统组成、开源仓库与联系方式。
---

# 关于 DeepStudent

## 项目定位

**只专注学习本身就够了，剩下的都交给我。**

DeepStudent 是一款开源、本地优先的 AI 学习工作台。它把资料阅读、对话、笔记、做题和复习放在一起。你可以从一条问题开始，回到教材找依据，把解题过程记进笔记，再把常错的一步做成闪卡。

## 核心理念

### 学习材料是起点

提问时可以直接引用讲义、笔记或带字幕的课程。点击页码、时间戳或笔记链接，回到原处核对。助手也可以根据材料生成练习、卡片和导图，由你决定如何修改和保留。

### 操作由你决定

你可以查看笔记改动、选择共享给助手的浏览器标签页。在支持电脑操作的桌面系统中，查看其他应用窗口需要先取得你的授权。窗口默认只读，你可以随时接管。

### 数据默认留在自己的设备上

客户端把资料、索引和聊天记录保存在本机，使用自托管 WebUI 时，资料和模型凭据保存在运行服务的电脑上。在线模型和联网工具会收到完成任务所需的内容。桌面端默认检查更新。你可以自行配置备份和同步，也可以查阅源码了解细节。

## 系统组成

- [学习桌面](/user-guide/workbench)支持窗口并排、四套布局和经典单页视图。桌面端可以在「全部应用」中开启内置学习浏览器。
- [资料库](/user-guide/learning-hub)整理教材、文档、笔记、题目与音视频，支持全文与语义检索。学习应用还包括翻译、作文批改、待办和番茄钟。
- [学习 Agent](/user-guide/chat)能按任务读写笔记、创建导图、出题和制卡。桌面端提供 59 个内置技能，也可接入 MCP 和本地编程工具。
- [模型服务](/user-guide/models)提供 15 家预置供应商，支持本地模型和已有配置导入。[插件工坊](/user-guide/plugin-workshop)支持学习包和代码扩展。
- 客户端使用 Electron 和 Capacitor。你也可以在自己的电脑上运行 [WebUI 与 PWA](/user-guide/webui-pwa)，通过浏览器访问。源码采用 AGPL-3.0-or-later 许可。

## 开源与共建

- **主项目仓库**：[deep-student](https://github.com/helixnow/deep-student)
- **架构与开发者文档**：[架构与开发者文档](developers.md)
- **网站仓库**：[ds-web](https://github.com/BA7MLV/ds-web)
- **社区交流**：[QQ群（310134919）](https://qm.qq.com/q/1lTUkKSaB6)

欢迎通过 Issue / PR 参与共建，帮助我们持续校准产品与文档。

- **改进调研问卷**：[填写问卷](https://wj.qq.com/s2/25820904/035b/)，帮助我们了解你的需求与建议

## 联系方式

- **邮件**：support@deepstudent.cn
- **小红书**：[DeepStudent 官方账号](https://www.xiaohongshu.com/user/profile/648898bb0000000012037f8f)
