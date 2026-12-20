# DeepStudent 官网与文档

这个仓库维护 [deepstudent.cn](https://deepstudent.cn) 的双语首页、互动演示、使用指南和下载页。客户端源码及可下载版本见 [helixnow/deep-student](https://github.com/helixnow/deep-student) 与 [GitHub Releases](https://github.com/helixnow/deep-student/releases)。

DeepStudent 是开源、本地优先的 AI 学习工作台。用户可以在学习桌面上阅读资料、浏览网页、整理笔记、制作闪卡和安排复习。桌面端使用 Electron，移动端使用 Capacitor，并支持自托管 WebUI 与 PWA。

## 本地开发

在仓库根目录使用 npm 安装依赖，启动 VitePress。

```bash
npm ci
npm run dev
```

打开终端显示的地址。默认端口为 5174。中文首页在 `/`，英文首页在 `/en/`。

## 维护内容

- 首页由 `docs/index.md` 和 `docs/en/index.md` 引入 `HomePage.vue`。双语文案位于 `docs/.vitepress/theme/i18n/messages/`，修改时保持两种语言的字段和列表顺序一致。
- 中文 21 章、英文 6 章、双语总览和更新说明由客户端 `docs/user-guide/` 生成。请先在客户端改源文档，再运行 `node scripts/sync-user-guide.mjs --from /path/to/deep-student`，同时同步截图及清单。中文快速上手也由此生成，英文 `docs/en/start.md` 单独维护。
- 下载、常见问题、产品介绍、项目历程、开发者文档等页面位于 `docs/`。更新时一并核对 `docs/public/llms.txt`。其中的英文指南目录由同步脚本维护。
- 首页演示复用客户端前端和预设数据。主窗口加载对话界面，学习桌面和手机展示在宽屏上分别加载独立实例。界面就绪前显示同场景截图，演示中不接入访客的模型或个人资料。
- `docs/public/demo/` 是同源演示镜像，版本见 `docs/.vitepress/data/demo-mirror.json`。更换镜像时先核对来源，再用 `node scripts/sync-demo.mjs` 或 Demo Sync 工作流同步。固定版本的镜像保留到显式更新。
- 镜像更新后按顺序运行 `node scripts/gen-demo-posters.mjs`、`node scripts/gen-features-live.mjs` 和 `node scripts/gen-share-images.mjs`，检查中英文、明暗主题及移动端截图。更换分享图时一并更新 SEO 中的图片地址。
- 下载页使用正式发布数据。演示或文档涉及预览版本时，请明确标注，保留正式安装包入口。

## 构建和检查

```bash
npm run build
npm test
npm run preview
```

构建先同步下载数据和演示镜像，再生成静态站点到 `docs/.vitepress/dist/`。当前版本固定时，构建使用本地镜像。按[验证指南](perf/验证指南.md)检查中英文首页的会话切换、复习和触屏操作。

`/demo/index.html` 是原版演示入口，加 `?desktop=1` 打开学习桌面。`/demo/app.html?app=notes` 直接打开笔记示例。附加 `lang=en` 或 `theme=dark` 可切换语言和主题。
