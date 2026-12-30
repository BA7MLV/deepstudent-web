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
import { desktopFolders } from './desktop-folders.js'

export default {
  brand: {
    title: '品牌资源',
    archive: '下载',
    lockup: '组合标', mark: '图形标',
    black: '黑色', white: '白色',
    variant: '{asset} · {color}',
    light: '浅色', dark: '深色',
    colors: { paper: '纸面', ink: '正文', muted: '辅助文字', action: '主按钮', mark: '标志' },
    copy: '复制{theme}模式的{role}色值 {hex}',
    failed: '复制失败，请手动复制 {hex}'
  },
  releaseFaq: {
    question: '稳定版和测试版怎么选？',
    answer: '日常学习请用稳定版。测试版用于提前试用功能，可能比当前稳定版更早。切换前请核对版本和发布日期，先导出完整备份，避免用旧版本打开新版数据。',
    slow: '稳定版默认从国内镜像下载，旁边的 GitHub 按钮提供同一文件。下载中断时可以换一个来源。测试版仅通过 GitHub 发布。'
  },
  guideShot: {
    desktop: '桌面版',
    mobile: '移动版',
    switch: '{title} · 切换设备',
    alt: '{title} · {device}界面',
    zoom: '放大查看'
  },
  changelog: {
    search: '搜索版本号、日期或更新内容',
    preview: '预发布',
    release: '版本更新',
    noNotes: '此版本未附更新说明。',
    empty: '暂无公开版本。',
    noMatch: '没有找到匹配的版本，请尝试其他关键词。',
    expand: '展开全部更新',
    collapse: '收起更新',
    pages: '更新日志分页',
    prev: '上一页',
    next: '下一页',
    page: '第 {page} 页',
    range: '第 {start}–{end} 条，共 {total} 个版本',
    offline: '当前离线，仍可查看已载入的版本。',
    fallback: '完整历史暂不可用，以下为精选版本。',
    title: '更新日志',
    description: '按版本查看 DeepStudent 的新功能、体验改进和问题修复。',
    more: '完整发布说明',
    archive: '查看全部历史版本',
    one: '1 项更新',
    count: '{count} 项更新'
  },
  nav: {
    repoStars: 'GitHub 仓库，{count} 颗星',
    landing: {
      features: '功能',
      desktop: '学习桌面',
      changelog: '更新日志',
      docs: '文档',
      support: '支持'
    },
    /** 文档页顶栏：完整路由 */
    docPage: {
      changelog: '更新日志',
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
   * 两种语言共用下载页，英文支持入口指向 GitHub Discussions。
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
    posterAlt: '高数错题生成的五张 Anki 闪卡',
    delayed: '加载超时',
    unavailable: '仅供预览',
    start: '体验演示（预设回复）',
    opening: '加载中…',
    retry: '重试'
  },

  home: {
    hero: {
      title: '学习智能体工作台',
      lede: ['把讲义变成笔记、练习和闪卡。', '开源，本地优先'],
      download: '下载',
      quickStart: '快速上手'
    },
    desktop: {
      title: '学习桌面',
      guide: '指南',
      link: '/user-guide/workbench',
      art: 'workbench',
      alt: '学习桌面并排显示解题对话、今日闪卡和日程。',
      tasks: [
        {
          icon: 'textbook', text: '精读论文', app: 'reading-translation',
          hint: '在 PDF 里标出关键句，引用到对话时保留页码。',
          steps: [
            { title: '找到关键句', body: '在 PDF 里找到高亮段落，读一读前后两句。' },
            { title: '核对出处', body: '记下这句所在的页码，方便回到原文核对。' }
          ],
          link: '/start#_3-分钟精读-40-页论文'
        },
        {
          icon: 'media', text: '网课伴读', app: 'media',
          hint: '每节课都标着字幕状态和播放进度，方便接着上次的地方看。',
          steps: [
            { title: '找一节没看完的课', body: '查看课程进度，找到上次停下的那一集。' },
            { title: '筛选有字幕的课', body: '切换到「已转写」，看看哪些课程可以配合字幕复习。' }
          ],
          link: '/user-guide/media'
        },
        {
          icon: 'exam', text: '考前冲刺', app: 'question-bank',
          hint: '筛出待复习的高数题，先练还没掌握的部分。',
          steps: [
            { title: '缩小范围', body: '打开筛选，选择「待复习」，先看需要再做一遍的题。' },
            { title: '再做一道', body: '选一道做错的题，重新算一遍，再对照解析。' }
          ],
          link: '/start#_3-分钟考前冲刺'
        }
      ],
      live: {
        title: '学习桌面实时演示',
        left: '向左查看桌面',
        right: '向右查看桌面',
        close: '关闭学习桌面',
        waiting: '点开预览，体验学习桌面。',
        loading: '正在打开学习桌面…',
        delayed: '学习桌面暂未就绪，可以重试。',
        try: '体验',
        start: '打开学习桌面',
        hint: '边看解题过程，边用闪卡检验自己记住了多少。',
        narrowStep: { title: '找到闪卡', body: '点顶部的向右箭头，移到对话旁的闪卡窗口。' },
        steps: [
          { title: '摆好窗口', body: '拖动窗口顶部，把解题对话和闪卡并排放好。' },
          { title: '试着答一题', body: '在闪卡窗口点「开始复习」，想好答案再翻面。' },
          { title: '回看解题过程', body: '遇到记不清的地方，点回对话窗口，向上滚动查看推导。' }
        ]
      }
    },

    preview: {
      label: '预览',
      ready: '可直接操作',
      hide: '收起操作说明',
      show: '展开操作说明',
      guide: '查看完整指南',
      close: '关闭预览',
      failed: '预览不可用，查看指南',
      unavailable: '演示暂未就绪'
    },
    features: {
      title: '学习工具',
      preview: '预览{title}',
      scenes: [
        {
          tab: '问答溯源',
          caption: '点击回答中的页码，回到教材原文。',
          app: 'chat',
          hint: '回答里的蓝色页码指向教材原文，方便逐条核对。',
          steps: [
            { title: '读一段回答', body: '找出回答里关于数据并行的解释，留意句末的蓝色页码。' },
            { title: '回到教材', body: '点一下页码，对照原文，看看回答有没有漏掉条件。' }
          ],
          link: '/user-guide/chat',
          art: 'chat',
          alt: '回答标出教材页码，点击可回到原文。'
        },
        {
          tab: '导图自测',
          caption: '遮住导图分支，试着凭记忆补全。',
          app: 'mindmap',
          hint: '试着默写特征值的性质，再对照导图检查有没有遗漏。',
          steps: [
            { title: '先凭记忆回答', body: '不看分支，想一想特征值的和与积分别等于什么。' },
            { title: '展开导图核对', body: '拖动画布，放大「重要性质」分支，核对自己的答案。' }
          ],
          link: '/user-guide/mindmap',
          art: 'mindmap',
          alt: '「数据并行训练」思维导图，可遮住分支自测。'
        },
        {
          tab: '智能出题',
          caption: '用教材和笔记生成练习题。',
          app: 'question-bank',
          icon: 'exam',
          hint: '生成的练习题可以保存到题目集，随时打开练习。',
          steps: [
            { title: '选一套题', body: '打开一个题目集，看看里面覆盖了哪些知识点。' },
            { title: '试做一题', body: '先独立作答，再对照解析检查思路。' }
          ],
          link: '/user-guide/question-bank',
          art: 'quiz',
          alt: 'AI 出题结果按题型列出生成的练习题。'
        },
        {
          tab: 'Anki 制卡',
          caption: '把笔记或 PDF 变成问答卡片。',
          app: 'anki',
          icon: 'taskDashboard',
          hint: '在制卡看板里查看每份资料的处理进度和生成的卡片数量。',
          steps: [
            { title: '找到制卡任务', body: '按资料名称，在任务列表里找到要检查的文档。' },
            { title: '核对结果', body: '查看任务状态和卡片数量，判断是否覆盖了想复习的内容。' }
          ],
          link: '/user-guide/anki',
          art: 'anki',
          alt: '从资料中生成的三张 Anki 问答卡片。'
        },
        {
          tab: '间隔复习',
          caption: '给闪卡评分，安排下一次复习。',
          app: 'flashcards',
          hint: '翻开闪卡，给记忆程度打分，系统会安排下次复习。',
          steps: [
            { title: '开始复习', body: '点「开始复习」，先在心里回答卡片上的问题。' },
            { title: '翻开卡片', body: '对照答案，看看自己记对了多少。' },
            { title: '给自己打分', body: '根据回忆的难度选一个评分，继续下一张。' }
          ],
          link: '/user-guide/flashcards',
          art: 'review',
          alt: '按记忆程度为闪卡评分，决定下次复习时间。'
        },
        {
          tab: '阅读翻译',
          caption: '对照原文和译文，逐段精读。',
          app: 'reading-translation',
          icon: 'translation',
          hint: '翻译专业术语时，先在阅读器里核对上下文。',
          steps: [
            { title: '定位原文', body: '在 PDF 里找到高亮的句子。' },
            { title: '结合语境', body: '读一读前后两句，看看哪个译法更符合这段话的意思。' }
          ],
          link: '/user-guide/reading-translation',
          art: 'reading',
          alt: '英文原文与中文译文逐段对照。'
        }
      ]
    },

    faq: {
      title: '常见问题',
      more: '还有问题？',
      moreLink: '前往支持中心',
      items: [
        {
          q: 'DeepStudent 收费吗？怎么配 AI 模型？',
          a: 'DeepStudent 免费开源，无需注册。内置 15 家模型服务商，可按提示填写 API 密钥或导入已有配置。Codex 使用账号授权，Ollama 可接入本地模型。第三方服务可能收费。',
          label: '查看模型配置步骤',
          link: '/user-guide/models'
        },
        {
          q: '数据会上传到云端吗？',
          a: '本机模型可以在设备上处理对话。请另行检查嵌入、文字识别、语音识别和联网工具的设置。在线服务会收到处理任务所需的内容。云同步和错误报告需自行开启。桌面端默认在启动时检查更新，可在「设置 → 关于」调整。',
          label: '了解数据与隐私',
          link: '/A-Q#数据与隐私'
        },
        {
          q: '我的数据保存在哪里？',
          a: '桌面端默认把学习资料保存在本机。使用自托管 WebUI 时，资料保存在运行服务的电脑上。可从「设置 → 数据治理与同步」导出备份，并核对可恢复范围。',
          folders: desktopFolders,
          label: '查看数据目录说明',
          link: '/A-Q#我的数据保存在哪里'
        },
        {
          q: '支持哪些平台？',
          a: 'macOS（Apple Silicon / Intel）、Windows、Linux 和 Android 均提供安装包。iPhone 和 iPad 可以从浏览器访问自托管 WebUI 或安装 PWA。原生 iOS 版需自行用 Xcode 构建。',
          label: '查看各平台安装方式',
          link: '/start#第-0-步-安装并首次打开'
        },
        {
          q: '从 0.11.x 升级到 0.20.x 数据会丢吗？',
          a: '0.20.x 会沿用已有数据目录并迁移设置。跨版本升级前请导出带密码的完整备份，另存到其他设备。升级后核对资料、笔记和闪卡，再处理旧副本。',
          label: '查看备份与恢复步骤',
          link: '/user-guide/data-sync#核心操作-本地备份与安全恢复'
        },
        {
          q: 'macOS 提示「已损坏，无法打开」怎么办？',
          a: '先检查安装包来源和 Mac 的芯片型号，从官网下载页或 GitHub Releases 重新下载匹配的 DMG。仍然打不开时，请暂停安装，将系统版本、安装包名称和提示截图发给支持团队。',
          label: '选择适合这台 Mac 的安装包',
          link: '/download#桌面端'
        }
      ]
    }
  }
}

// 仅由可选的应用目录和流程组件导入，首页无需下载。
export const catalog = {
  home: {
    flow: {
      close: '关闭',
      steps: [
        {
          label: '想明白',
          statement: '让它带着你的资料把问题讲透。',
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
          label: '记得住',
          statement: '把理解变成按时排好的复习。',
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
    }
  }
}
