/**
 * 简体中文文案（默认语言）。
 *
 * 约定：
 * · key 与 en-US.js 一一对应；某个 key 在其它语言里缺失时会回退到本文件。
 * · 带 href / match / link / img 的条目是路由与资源信息，翻译时通常只改 text / title / desc。
 * · 字符串里的 {name} 由 t() 做插值，例如 t('home.stars.count', { count: '1.2k' })。
 * · 列表类内容（数组 / 对象）用 tm() 取，不参与插值。
 * · 落地页文案口径：一句话说一件事，主句在前，括号和术语往后放；
 *   尽量控制在两行以内，让每块内容扫一眼就能读完。
 */
export default {
  guideShot: {
    desktop: '桌面版',
    mobile: '移动版',
    switch: '{title} · 切换设备',
    alt: '{title} · {device}界面',
    zoom: '点击图片可放大查看。'
  },
  nav: {
    /** 落地页顶栏：只留两个出口 */
    landing: {
      docs: '文档',
      roadmap: '路线图',
      qa: '问答',
      support: '支持'
    },
    /** 文档页顶栏：完整路由 */
    docPage: {
      docs: '文档',
      roadmap: '路线图',
      qa: 'QA',
      support: '支持'
    },
    download: '下载',
    search: '搜索文档',
    theme: '切换外观',
    menu: '菜单',
    switchLanguage: '切换语言',
    primary: '主导航'
  },

  /**
   * 站内与求助入口。中文页都进站内页面；英文页首页与快速上手进 `/en/`、`/en/start`，
   * 下载与支持去 GitHub（见 en-US.js）——下载页和支持页只有中文，英文访客点进去就是死胡同。
   */
  links: {
    home: '/',
    quickStart: '/start',
    download: '/download',
    support: '/support'
  },

  copyLine: {
    copy: '复制',
    copied: '已复制',
    label: '复制命令',
    failed: '复制失败，请手动选择命令复制。'
  },

  footer: {
    /**
     * 右下角图标的无障碍名，也是悬停提示。画面上只有图标，
     * 所以这里要说全「是什么」——光一个群号，读屏用户看不出是干什么的。
     */
    social: {
      github: 'GitHub 仓库',
      qq: 'QQ 群 310134919',
      xiaohongshu: '小红书主页',
      email: '邮箱 support@deepstudent.cn'
    },
    /**
     * 二维码浮层的图片替代文字。只说「二维码」不够 ——
     * 读屏用户连着听到两枚「二维码」，分不出哪个是群、哪个是主页。
     */
    qrAlt: {
      qq: 'QQ 群 310134919 的二维码',
      xiaohongshu: '小红书主页的二维码'
    },
    /** 浮层里二维码下方那一行。写成动作（扫码干嘛），不是「二维码」这种名词 */
    qrHint: {
      qq: '扫码加入 QQ 群',
      xiaohongshu: '扫码关注小红书'
    },
    /** 触屏浮层里的跳转出口：首次点击被拦下亮码，跳转改从这里走 */
    qrOpen: '打开链接',
    /** 版权声明：法律声明各语言统一用英文原文，不翻译 */
    copyright: 'Copyright © 2026 DeepStudent Team. All rights reserved.'
  },

  lastAuthor: {
    label: '编辑者：',
    separator: '、'
  },

  appShell: {
    title: 'DeepStudent 实时演示',
    previewTitle: 'DeepStudent v0.20.27 交互演示',
    previewDescription: '使用示例资料和预设回复。可在侧栏切换会话，或在生成的卡片下方开始复习。',
    /** 壳内那张真实界面截图的替代文字；截图与实时演示是同一个界面 */
    posterAlt:
      'DeepStudent 应用界面：左侧是导航与对话列表，右侧是对话「高数错题 → Anki 卡片」，Agent 已生成 5 张卡片。',
    /**
     * 以下三条只在「画面不会再动」时出现：还没开始、超时、嵌不进来。
     * 载入过程中刻意不说话 —— 壳里铺着的就是这张截图，见 AppShell.vue 的说明。
     */
    waiting: '实时演示将自动载入，也可点击此处立即开始。',
    delayed: '实时演示暂未就绪，可重试或先浏览下方功能。',
    unavailable: '当前无法嵌入实时演示，下方是界面截图。',
    start: '立即体验',
    retry: '重新载入'
  },

  home: {
    stars: {
      idle: 'Star on GitHub',
      count: '{count} stars on GitHub'
    },

    hero: {
      /** 口号，见主仓库 docs/brand/messaging.md §1；\n 是固定断行（标题 white-space: pre-line） */
      title: '学习只需专心，\n剩下交给我',
      /**
       * 口号里贴的两枚小图：贴在哪个词（前面 / 后面）、是哪种贴纸（见 HeroSticker.vue）。
       * 位置只写锚点，不改 title —— 那句话还是分享图标题、词断点表的键、SSR 里的纯文字。
       * · shot：一张真实界面截图裁成的圆角小卡（用哪张由下面的 titleShot 定）
       * · brand：DeepStudent 的图形标，句末收一枚
       * · side: 'after'：贴在锚点之后（默认贴在锚点之前）
       */
      titleStickers: [
        { at: '专心', kind: 'shot' },
        /* 句末没有标点，标直接跟在「交给我」后面 */
        { at: '交给我', kind: 'brand', side: 'after' }
      ],
      /** 截图贴纸用哪张真实界面：features/<名>-light|dark.webp，与功能区那六扇窗同一份 */
      titleShot: 'flow-review',
      lede: ['开源、本地优先的 AI 学习工作台。', '它的学习 Agent，可直接操作学习桌面上的每一个应用。'],
      download: '立即下载',
      downloadMac: '下载 macOS 版',
      downloadWin: '下载 Windows 版',
      downloadLinux: '下载 Linux 版',
      downloadAndroid: '下载 Android 版',
      /* iPhone / iPad 访客：没有 iOS 安装包，按钮带他们去下载页拿链接 */
      downloadOnComputer: '在电脑上下载',
      chooseDownload: '选择下载版本',
      switchDownload: '切换下载版本',
      /* 下拉里要能分清 macOS 的两个包，所以这一处必须带架构；主按钮上不带 */
      downloadOptions: {
        'mac-arm': 'macOS（Apple Silicon）',
        'mac-x64': 'macOS（Intel）',
        'win-x64': 'Windows（x64）',
        'linux-appimage': 'Linux（AppImage）',
        'linux-deb': 'Linux（deb）',
        'linux-rpm': 'Linux（rpm）',
        'android-arm64': 'Android（ARM64）'
      },
      quickStart: '快速上手',
      note: '免费开源（AGPL-3.0），无需注册，一键配好或导入 CC Switch / Claude Code 等配置，数据存本机'
    },

    /**
     * 学习桌面：桌面端打开就是它（主仓库 desktop.workbenchMode 缺省为 true）。
     * art 对应 docs/public/features/<art>-light|dark.webp，是 1440 × 900 的整屏截图
     */
    desktop: {
      title: '一张学习桌面，应用并排摆开。',
      lede: '从程序坞打开讲义、笔记和对话。选「对照阅读」「边看边记」或「练习复盘」快速分屏，也可以用「自由窗口」自己排布。',
      more: '了解学习桌面',
      link: '/user-guide/workbench',
      art: 'workbench',
      alt: '学习桌面左边显示对话和生成的卡片，中间是今日复习，右边是日程和学习简报，底部是程序坞。',
      live: {
        title: '学习桌面实时演示',
        narrow: '浏览器窗口宽度达到 1024 像素以上时，可直接操作这张学习桌面；也可点击图片查看大图。',
        touch: '点击图片查看大图，左右滑动可浏览整张桌面。在电脑上打开本页即可直接操作；如需在手机上体验，请使用首屏的演示。',
        zoom: '看大图',
        pan: '左右滑动看整张桌面',
        close: '关闭大图',
        waiting: '滚动到此处时自动载入，也可立即开始。',
        loading: '正在打开学习桌面…',
        delayed: '学习桌面暂未就绪，可以重试。',
        start: '立即载入'
      }
    },

    /**
     * 学习 Agent：首屏之后第一个讲的能力（口径见主仓库 docs/brand/messaging.md §2 三条支撑）。
     * 版式同「数据默认存在本机」一节：左标题 + 导语，右侧条目栈
     */
    agent: {
      title: '让学习 Agent 帮你整理和练习。',
      lede: '试着说「从这章讲义里出五道题，先别给答案」。做完后，让它解释错因，把易错点整理成闪卡。',
      items: [
        {
          title: '从原文开始',
          desc: '在内置浏览器里框选网页上的图表提问，或引用 PDF 中的几页。把回答整理成笔记，再从笔记生成思维导图。'
        },
        {
          title: '分步推进长任务',
          desc: '用目标模式分几轮查资料、列提纲、出题。需要比较多份来源时，可以试用并行子代理。'
        },
        {
          title: '你来决定共享范围',
          desc: '在支持的桌面系统上，选定窗口后再让助手查看。默认只读，编辑和键鼠控制需另外授权，你可以随时接管或停止共享。'
        },
        {
          title: '沿用你的学习习惯',
          desc: '为不同学科设置回答偏好，查看回答引用了哪些记忆。桌面端还可以连接 MCP 工具，或调用本机的 Claude Code、Codex 和 OpenCode。'
        }
      ]
    },

    /**
     * 核心闭环双卡（想明白 / 记得住）：StepFlow.vue 直接渲染全部 2 张卡，
     * 点开浮层展示对应真实截图与 3 条说明。
     */
    flow: {
      close: '关闭',
      steps: [
        {
          /* title 是卡片正题（卡片与浮层共用），label 是下面那行小字，说清这一步做什么 */
          label: '带着你的资料讲解',
          title: '想明白',
          art: 'flow-think',
          alt: '回答界面截图：小标题「怎样接到自己的学习中」，正文引用学习档案里的两条记忆 [忆1] [忆2]，末尾是一条「AI 生成」标记',
          items: [
            {
              title: '出处直达原文',
              desc: 'PDF 页码反链与音视频时间戳一键跳回原处核对，关键结论有据可查。'
            },
            {
              title: '交互式讲解',
              desc: '对话内直接呈现流式交互卡片、图表与隔离沙箱演示，边操作边理解难点。'
            },
            {
              title: '学习空间与记忆',
              desc: '把课程资料分到不同的学习空间，在回答中核对引用的记忆，过时的条目可以修改或移除。'
            }
          ]
        },
        {
          label: '按间隔重复排好复习',
          title: '记得住',
          art: 'flow-review',
          alt: '今日复习面板显示复习进度、新卡和学习中的卡片，下方可开始复习。',
          items: [
            {
              title: 'FSRS-6 闪卡复习',
              desc: '到期卡片自动排入今日进度环，按记忆程度动态调整间隔，无需安装 Anki。'
            },
            {
              title: '错题与今日冲刺',
              desc: '跨题目集错题本接入 FSRS 复习计划，考前可与闪卡、导图难点合并冲刺。'
            },
            {
              title: '导图背诵挖空',
              desc: '在思维导图中遮住要点自测，背不出的节点可直接转成闪卡。'
            }
          ]
        }
      ]
    },

    features: {
      title: '从读到记，装进同一个窗口。',
      lede: '从教材里选一段话提问，把回答整理成导图，再用练习题或闪卡检查自己是否记住了。',
      tabsLabel: '功能场景',
      more: '了解更多',
      prev: '上一个场景',
      next: '下一个场景',
      dot: '第 {index} 个场景：{name}',
      /* art 对应 docs/public/features/<art>-light|dark.webp，由 scripts/gen-features-live.mjs 从演示界面截取 */
      scenes: [
        {
          tab: '资料对话',
          title: '资料学习与智能对话',
          lead: '回答以你自己的资料为依据。',
          desc: '选中教材段落或附上图片、文件提问。点击回答中的页码回到原文，还可以让助手画图解释。',
          link: '/user-guide/chat',
          art: 'chat',
          alt: '对话界面截图：按教材页码作答，段末标着第 45、47、52 页'
        },
        {
          tab: '思维导图',
          title: '思维导图',
          lead: '把知识整理成结构。',
          desc: '在大纲和画布间切换，用鱼骨图分析原因，按分支调整布局。复习时遮住要点，自测后把薄弱节点做成卡片。',
          link: '/user-guide/mindmap',
          art: 'mindmap',
          alt: '思维导图截图：中心主题「数据并行训练」分出优化方向、基本范式和同步的代价'
        },
        {
          tab: '题目练习',
          title: '题目集与练习',
          lead: '把教材、试卷变成可练习的题目集。',
          desc: '根据主题或资料出题。生成草稿时，可选择要保存的题目。练习后查看评分和解析，按知识点追踪掌握度。',
          link: '/user-guide/question-bank',
          art: 'quiz',
          alt: 'AI 出题结果截图：两道带知识点标签、选项和答案的单选题草稿'
        },
        {
          tab: 'Anki 制卡',
          title: 'Anki 智能制卡',
          lead: '把理解变成卡片。',
          desc: '在对话中生成、翻看和编辑卡片。可直接复习或导出 APKG。桌面端在「设置 → 应用体验 → 常规」启用 AnkiConnect，测试连接后即可同步到本机 Anki。',
          link: '/user-guide/anki',
          art: 'anki',
          alt: '对话中的高数问答卡片按列表排列，点击卡面可原位翻面。'
        },
        {
          tab: '闪卡复习',
          title: '闪卡复习',
          lead: '复习在同一个应用内完成。',
          desc: '内置 FSRS-6 间隔重复：到期卡片自动进入今日复习，按记忆程度评分，下一次复习时间随之调整。',
          link: '/user-guide/flashcards',
          art: 'review',
          alt: '复习界面截图：卡片背面的答案，下面是重来、困难、良好、简单四个评分和对应间隔'
        },
        {
          tab: '文档阅读',
          title: '文档阅读与翻译',
          lead: '原文阅读，随读随译。',
          desc: 'PDF、Word、EPUB 直接阅读，划词即可解释、翻译、存为笔记或制卡；整段材料可生成逐句双语对照。',
          link: '/user-guide/reading-translation',
          art: 'reading',
          alt: '双语阅读截图：英文原文与中文译文逐句对照的表格'
        }
      ]
    },

    /** 手机端：Android 版实时演示与多端同步 */
    mobile: {
      title: '电脑上整理，\n手机上接着学。',
      lede: 'Android 版是同一套应用，界面改为适合单手操作的抽屉导航。课间、通勤时照样能提问、翻资料、刷闪卡。',
      more: '了解移动端',
      link: '/user-guide/mobile',
      frameTitle: 'DeepStudent Android 界面实时演示',
      items: [
        {
          title: '抽屉导航',
          desc: '从屏幕左缘滑出抽屉：上半部分是当前页面的内容，下半部分是应用启动器；系统返回键逐级退回。'
        },
        {
          title: '从其他应用导入',
          desc: '将讲义从其他应用分享到 DeepStudent，存进资料库。也可以在手机上看课、做题或复习闪卡。'
        },
        {
          title: '多端同步与 iOS 访问',
          desc: 'Android 支持实验性 WebDAV 同步。新设备需扫码或粘贴配对码，再输入六位 PIN。iPhone 和 iPad 可访问自托管 WebUI。'
        }
      ]
    },

    /** 音视频（独立应用，用户指南第 19 章），配有真实深浅双主题界面海报 */
    media: {
      title: '网课和讲座，\n它陪你一起学。',
      lede: '转写本地录音，或从 B 站导入已有字幕。围绕字幕提问、整理讲义或出题，点时间戳就能回到那段讲解。',
      more: '了解音视频',
      link: '/user-guide/media',
      posterAlt: '音视频界面按课程分组展示网课和录音，列出字幕状态和观看进度。',
      items: [
        {
          title: '转写为字幕',
          desc: '可导入已有字幕，或用语音识别生成带时间戳的字幕。启用识别后，短音频可能自动转写。远程转写会把音频发给服务商，可能产生费用。'
        },
        {
          title: '粘贴 B 站链接',
          desc: '粘贴链接后可在应用内播放并读取可用字幕。部分字幕需要扫码登录。视频没有字幕时，可导入已有的本地音视频进行转写。'
        },
        {
          title: '回答引用到时刻',
          desc: '就这节课提问，回答中的时间戳引用可点开，播放器随即跳到那一刻；字幕随播放逐句高亮。'
        },
        {
          title: '讲义与整门课',
          desc: '导入多集课程后，可按章节分组。用课中问题检查理解，再把字幕和关键画面整理成图文讲义。'
        }
      ]
    },

    /** 扩展与自托管：AI 插件工坊与 WebUI / PWA */
    extend: {
      title: '缺趁手的小工具？\n试试插件工坊。',
      lede: '描述你需要的工具，让助手生成插件草稿，试用后再决定是否安装。想换台设备学习，也可以在自己的电脑上部署 WebUI。',
      more: '了解 AI 插件工坊',
      link: '/user-guide/plugin-workshop',
      secondaryMore: '了解 WebUI 与 PWA',
      secondaryLink: '/user-guide/webui-pwa',
      items: [
        {
          title: '零代码 .dspack 与 AI 插件工坊',
          desc: '支持零代码 .dspack 学习包共享量表与工作流；也可在插件工坊用自然语言生成小应用或 AI 工具，自动编译、试装并一键热加载。'
        },
        {
          title: '透明权限与安全模式',
          desc: '安装前请检查插件来源和权限，备份重要资料。安全模式可暂停用户插件，已写入的数据改动仍会保留。'
        },
        {
          title: '自托管 WebUI 与 PWA',
          desc: '用 Node.js 24+ 部署服务。默认仅本机可访问。要在手机上安装 PWA，请配置 HTTPS 并使用支持安装的浏览器。'
        }
      ]
    },

    /**
     * 全部应用（HomeApps.vue）：按「收、读、问、整理、练、记、计划、扩展」排；
     * icon 对应 docs/public/apps/<icon>.svg（产品插画图标），link 是用户指南那一章。extras 是没有独立入口卡片的能力
     */
    apps: {
      /** \n 是固定断行（HomeApps 标题 white-space: pre-line），否则 balance 会断在「每 / 一步」之间 */
      title: '从收资料到复习，\n每一步都有对应的应用。',
      lede: '以下常用应用可单独打开，也可在学习桌面上并排使用。点击任一应用可查看使用说明。',
      items: [
        { icon: 'files', name: '资料库', desc: '导入教材、笔记和音视频，按文件夹整理，检索已建立索引的资料。', link: '/user-guide/learning-hub' },
        { icon: 'media', name: '音视频', desc: '转写录音或导入可用的 B 站字幕，边看边问，点击时间戳回听。', link: '/user-guide/media' },
        { icon: 'textbook', name: '阅读与翻译', desc: '阅读 PDF、Word 和 EPUB，划词翻译、标注，或选中一页提问。', link: '/user-guide/reading-translation' },
        { icon: 'browser', name: '浏览器', desc: '从「全部应用」启用学习浏览器。边看网页边记笔记，也能框选图表提问。', link: '/user-guide/workbench' },
        { icon: 'chat', name: '对话', desc: '围绕你的资料多轮提问，回答标注出处；支持学习空间、搜索与导出。', link: '/user-guide/chat' },
        { icon: 'notes', name: '笔记', desc: '用双链和图谱串起笔记。选中文字按 ⌘ / Ctrl + J 请 AI 帮忙修改。', link: '/user-guide/notes' },
        { icon: 'mindmap', name: '思维导图', desc: '在大纲和画布中整理知识，支持鱼骨图、混合布局和挖空自测。', link: '/user-guide/mindmap' },
        { icon: 'exam', name: '题目集', desc: '教材、试卷与错题可转为题目集：AI 录题、九种练习模式、自动判分与解析。', link: '/user-guide/question-bank' },
        { icon: 'essay', name: '作文批改', desc: '高考、雅思、考研等作文多维评分，原文标注、逐句润色、参考范文。', link: '/user-guide/essay' },
        { icon: 'taskDashboard', name: 'Anki 制卡', desc: '用 PDF、图片和笔记制卡。可导出 APKG，桌面端还可用 AnkiConnect 同步到本机 Anki。', link: '/user-guide/anki' },
        { icon: 'flashcards', name: '闪卡', desc: '复习、制卡与模板集中在一处，内置 FSRS-6 间隔重复，无需安装 Anki 即可每日复习。', link: '/user-guide/flashcards' },
        { icon: 'pluginWorkshop', name: '插件工坊', desc: '导入 .dspack 学习包，或描述需求，让助手生成可试用、导出的 .dstuplugin 扩展。', link: '/user-guide/plugin-workshop' },
        { icon: 'todo', name: '待办', desc: '一句话添加任务，支持四象限、子任务、提醒与定时自动化。', link: '/user-guide/productivity' },
        { icon: 'pomodoro', name: '番茄钟', desc: '提供严格模式、环境音与置顶小窗，专注时长与趋势以图表呈现。', link: '/user-guide/productivity' },
        { icon: 'skills', name: '技能管理', desc: '桌面端内置 59 个技能，还可添加自定义技能、接入 MCP 工具。', link: '/user-guide/skills-mcp' },
        { icon: 'settings', name: '设置', desc: '选择模型服务商或本地模型，导入已有配置，管理备份与同步。', link: '/user-guide/models' }
      ],
      more: '还有：',
      extras: [
        { name: '论文搜索', link: '/user-guide/paper-search' },
        { name: '深度调研与智能记忆', link: '/user-guide/research-memory' },
        { name: '今日与学习周报', link: '/user-guide/productivity' },
        { name: '学习桌面', link: '/user-guide/workbench' },
        { name: '数据备份与同步', link: '/user-guide/data-sync' },
        { name: '安卓端', link: '/user-guide/mobile' },
        { name: '模板管理', link: '/user-guide/anki' },
        { name: 'WebUI 与 PWA', link: '/user-guide/webui-pwa' }
      ]
    },

    privacy: {
      title: '数据默认存在本机。',
      lede: '你决定连接哪个模型、共享哪些资料，以及是否开启云同步。',
      items: [
        {
          title: '本机存储',
          desc: '无需注册 DeepStudent 账号。客户端把资料和对话保存在本机。使用自托管 WebUI 时，资料和模型凭据保存在运行服务的电脑上。'
        },
        {
          title: '数据离开本机',
          desc: '提问时，模型服务会收到回答所需的内容。授权助手查看窗口时，截图和控件信息也会发给所选模型。共享前请先隐藏敏感信息。'
        },
        {
          title: '开源可核对',
          desc: 'AGPL-3.0-or-later 许可，与隐私相关的实现都在源码里，可自行核对。'
        }
      ]
    },

    /** TODO: 换成真实用户评价原文（来源建议：GitHub Discussions、QQ 群、小红书留言） */
    voices: {
      title: '来自用它的人。',
      items: [
        { handle: '@待补充', text: '（等待填入真实用户评价原文）' },
        { handle: '@待补充', text: '（等待填入真实用户评价原文）' },
        { handle: '@待补充', text: '（等待填入真实用户评价原文）' },
        { handle: '@待补充', text: '（等待填入真实用户评价原文）' }
      ]
    },

    faq: {
      title: '常见问题',
      more: '还有问题？',
      moreLink: '前往支持中心',
      items: [
        {
          q: 'DeepStudent 收费吗？怎么配 AI 模型？',
          a: 'DeepStudent 免费开源，无需注册。内置 15 家模型服务商，可按提示填写密钥或导入已有配置。Codex 使用账号授权，Ollama 可接入本地模型。第三方服务可能收费。'
        },
        {
          q: '数据会上传到云端吗？',
          a: '本机模型可以在设备上处理对话。请另行检查嵌入、语音识别和联网工具的设置。在线服务会收到所需内容。云同步和错误报告需自行开启。桌面端默认启动时检查更新，可在「设置 → 关于」调整。'
        },
        {
          q: '我的数据保存在哪里？',
          a: 'macOS 在 ~/Library/Application Support/com.deepstudent.app/，Windows 在 %APPDATA%\\com.deepstudent.app\\，Linux 在 ~/.local/share/com.deepstudent.app/。可从「设置 → 数据治理与同步」导出备份，并核对可恢复范围。'
        },
        {
          q: '支持哪些平台？',
          a: 'macOS（Apple Silicon / Intel）、Windows、Linux 与 Android 均提供安装包；iPhone、iPad 可以从浏览器访问自托管 WebUI 或安装 PWA。原生 iOS 版需自行用 Xcode 构建。'
        },
        {
          q: '从 0.11.x 升级到 0.20.x 数据会丢吗？',
          a: '0.20.x 会沿用已有数据目录并迁移设置。跨版本升级前请导出带密码的完整备份，另存到其他设备。升级后核对资料、笔记和卡片，再处理旧副本。'
        },
        {
          q: 'macOS 提示「已损坏，无法打开」怎么办？',
          a: '先检查安装包来源和芯片架构，从官网下载页或 GitHub Releases 重新下载对应的 DMG。仍然打不开时，请将系统版本、安装包名称和提示截图发给支持团队。'
        }
      ]
    },

    cta: {
      title: '把精力还给学习本身。',
      lede: '免费开源、无需注册，资料默认保存在你自己的设备上。'
    }
  }
}
