// 可选的双语摘要，按版本号覆盖自动抓取的正文。首次同步前也用作离线内容。日期采用 GitHub Releases 的 UTC 日期，各语言按标题、摘要列表填写。
export default [
  {
    version: 'v0.20.33',
    date: '2026-12-27',
    'zh-CN': {
      title: '大文件预览与 PDF 阅读',
      changes: [
        '支持导入最大 4 GB 的音视频文件，大视频可以边加载边播放。',
        '改进大型演示文稿和 EPUB 电子书的预览。缩放 PDF 时，阅读位置保持在当前锚点。',
        '修复快速切换笔记时，尚未保存的编辑和同步更新可能写入另一篇笔记的问题。',
        '降低阅读大型 PDF 时的内存占用，加快批量导出闪卡和解析 CSV 文件的速度。'
      ]
    },
    'en-US': {
      title: 'Large file previews and PDF reading',
      changes: [
        'Import up to 4 GB of audio or video per file and start watching large videos while they load.',
        'Large presentations and EPUB books preview more reliably. Zooming a PDF keeps your place on the page.',
        'Fixed a bug that could send pending edits or sync updates to the wrong note when switching quickly.',
        'Large PDFs use less memory. Batch flashcard exports and CSV imports are faster.'
      ]
    }
  },
  {
    version: 'v0.20.32',
    date: '2026-12-26',
    'zh-CN': {
      title: '数据恢复与移动端迁移',
      changes: ['改进数据恢复流程，让设备之间的同步结果确认更可靠。', '提升移动端升级时迁移已有数据的稳定性。']
    },
    'en-US': {
      title: 'Data recovery and mobile upgrades',
      changes: ['Improved data recovery and how devices confirm completed syncs.', 'Made data migration more reliable during mobile upgrades.']
    }
  },
  {
    version: 'v0.20.31',
    date: '2026-12-23',
    'zh-CN': {
      title: '跨工作区续学',
      changes: ['切换工作区后，练习、阅读和复习进度保持一致。', '恢复对话时保留附件和引用文档的页码。', '改进从「今天」开始学习的流程和学习记录预览。']
    },
    'en-US': {
      title: 'Pick up where you left off',
      changes: ['Practice, reading, and review progress stay consistent across workspaces.', 'Restored chats retain attachments and document page references.', 'Improved study launches from Today and previews in Study Records.']
    }
  },
  {
    version: 'v0.20.30',
    date: '2026-12-22',
    'zh-CN': {
      title: '桌面端打包兼容性',
      changes: ['修复桌面应用打包检查在不同系统上处理文件路径分隔符的问题。']
    },
    'en-US': {
      title: 'Desktop packaging compatibility',
      changes: ['Fixed how desktop package checks handle file path separators across operating systems.']
    }
  },
  {
    version: 'v0.20.28',
    date: '2026-12-21',
    'zh-CN': {
      title: '学习草稿与后台导出',
      changes: ['修复学习草稿丢失和工作台操作影响其他会话的问题。', '改进知识库搜索、记忆功能和思维导图的后台导出。']
    },
    'en-US': {
      title: 'Study drafts and background exports',
      changes: ['Fixed lost study drafts and prevented workbench actions from affecting other sessions.', 'Improved knowledge search, memory, and background mind map exports.']
    }
  },
  {
    version: 'v0.20.27',
    date: '2026-12-20',
    'zh-CN': {
      title: '从教材选段到闪卡复习',
      changes: ['选中教材段落提问、记笔记或制作闪卡时，会保留原文位置。', '复习中回看教材后，可以接着复习原来的卡片。', '改进手机上的文字编辑、专注计时和跨设备数据恢复。']
    },
    'en-US': {
      title: 'From textbook passages to flashcards',
      changes: ['Questions, notes, and flashcards made from selected text keep a link to the original passage.', 'After checking the textbook, resume your review on the same card.', 'Improved mobile editing, focus sessions, and cross-device recovery.']
    }
  }
]
