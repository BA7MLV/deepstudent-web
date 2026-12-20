---
description: 了解 DeepStudent 的学习桌面、学习 Agent、生成式 UI、音视频学习、FSRS-6 闪卡、AI 插件工坊与 WebUI/PWA 自托管，以及本地存储与 15 家预置模型服务等使用前提。
---

# 什么是 DeepStudent

![DeepStudent 学习桌面，讲义对话、闪卡复习与日程并排显示](/img/guide/study-desktop-hero.webp)

DeepStudent 是开源、本地优先的 AI 学习工作台。你可以把教材、网课和课堂笔记放在一起，围绕原文提问，再把容易忘的部分做成练习题或闪卡。

## 它能帮你做什么

假设下周要考高数，手边有一份讲义、两段网课录像和几道做错的题。可以这样安排一次复习。

1. **把资料摆在一起。** 将讲义导入[资料库](/user-guide/learning-hub)，在[学习桌面](/user-guide/workbench)选「对照阅读」或「边看边记」。如果还要查看网页，在「全部应用」打开浏览器，首次使用时按提示开启。网页和笔记可以并排放。
2. **从卡住的地方提问。** 在[阅读器](/user-guide/reading-translation)里选一段文字或框选公式，让助手解释某一步为什么成立。遇到英文教材，可划词翻译或逐段对照。回到讲义时，点回答中的页码核对原文。
3. **找回课堂上的解释。** 在[音视频](/user-guide/media)里导入录音，用语音识别模型转写。已配置语音识别时，无字幕的短音频可能自动转写。远程转写会将音频发给服务商，可能产生费用。也可直接导入字幕文件，或读取 B 站视频已有的字幕。点击时间戳就能回听。
4. **整理易错点。** 用[笔记](/user-guide/notes)整理自己的解法，选中文字按 `⌘J` 或 `Ctrl+J` 请 AI 修改。把原因画成[鱼骨图](/user-guide/mindmap)，也可以切换到大纲，逐项回忆定义和条件。
5. **不看答案再做一次。** 把错题整理到[题目集](/user-guide/question-bank)，或让助手把容易混淆的公式[做成问答卡](/user-guide/anki)。在对话里翻面检查，编辑后加入卡片库。[闪卡](/user-guide/flashcards)会根据每次自评安排下次复习，也可导出 APKG 手动导入 Anki。桌面客户端还支持通过 AnkiConnect 同步到本机 Anki。

## 其他学习场景

- 写作文时可使用[作文批改](/user-guide/essay)查看分项评分、批注与修改建议。需要按课程安排时间时，可以在[待办和番茄钟](/user-guide/productivity)里拆分任务、记录专注时长。
- 做研究时可以[检索论文](/user-guide/paper-search)、比较资料来源，或在[学习空间与记忆](/user-guide/research-memory)里管理课程偏好。桌面端还可让助手调用本机编程工具。
- 想复用老师的评分标准或自定义工具，可以导入 `.dspack` 学习包，或在[插件工坊](/user-guide/plugin-workshop)中制作扩展。安装代码插件前请核实来源和权限。

## 使用前需要知道

- **模型与费用。** DeepStudent 免费开源，无需注册。AI 功能需要可用的模型。你可以选择 15 家预置服务商之一，使用自定义接口、连接 Ollama 本地模型，或导入 CC Switch、Magpie、OpenCode、Claude Code 和 Codex 的配置。部分服务需账号授权，第三方服务商可能收费。详见[模型与供应商配置](/user-guide/models)。
- **存储和联网。** 客户端默认把资料保存在本机。自托管 WebUI 把资料和模型凭据保存在运行服务的电脑上。在线模型、搜索、网页、MCP 工具和云同步等功能会连接相应服务。桌面端默认在启动后检查更新。
- **窗口共享。** 在支持的桌面系统上，若授权助手查看其他应用窗口，所选模型会接收窗口截图和控件信息。可以随时接管或停止共享。详见[常见问题](A-Q.md)。
- **安装与预览。** [下载页](download.md)提供 macOS、Windows、Linux 和 Android 正式版。iPhone、iPad 可使用[自托管 WebUI 与 PWA](/user-guide/webui-pwa)。官网使用示例数据演示 v0.20.27 开发预览版，部分界面可能与已发布版本不同。

## 从这里开始

- 📥 [下载与安装](download.md)
- 🚀 [快速上手](start.md) — 10 分钟跑通配模型、导资料与生成第一个学习产物
- 📖 [用户指南总览](/user-guide/) — 按模块查阅全部 21 章功能说明
- ❓ [常见问题](A-Q.md)

## 社区与反馈

- 关注我们的小红书账号：[小红书](https://www.xiaohongshu.com/user/profile/648898bb0000000012037f8f)
- 加入我们的社群：[QQ群（310134919）](https://qm.qq.com/q/1lTUkKSaB6)
- 参与改进调研：[DeepStudent 改进问卷](https://wj.qq.com/s2/25820904/035b/)
- 开源仓库：[helixnow/deep-student](https://github.com/helixnow/deep-student)（AGPL-3.0）
