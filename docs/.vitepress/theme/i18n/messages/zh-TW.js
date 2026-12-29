export default {
  guideShot: {
    desktop: '桌面版',
    mobile: '行動版',
    switch: '{title} · 切換裝置',
    alt: '{title} · {device}介面',
    zoom: '點擊圖片可放大檢視。'
  },
  nav: {
    landing: {
      docs: '文件',
      roadmap: '路線圖',
      qa: '問答',
      support: '支援'
    },

    docPage: {
      docs: '文件',
      roadmap: '路線圖',
      qa: 'QA',
      support: '支援'
    },
    download: '下載',
    search: '搜尋文件',
    theme: '切換外觀',
    menu: '選單',
    switchLanguage: '切換語言',
    primary: '主導覽'
  },

  links: {
    home: '/zh-tw/',
    quickStart: '/start',
    download: '/download',
    support: '/support'
  },

  copyLine: {
    copy: '複製',
    copied: '已複製',
    label: '複製命令',
    failed: '複製失敗，請手動選擇命令複製。'
  },

  footer: {
    social: {
      github: 'GitHub 倉庫',
      qq: 'QQ 群 310134919',
      xiaohongshu: '小紅書首頁',
      email: '電子信箱 support@deepstudent.cn'
    },

    qrAlt: {
      qq: 'QQ 群 310134919 的 QR Code',
      xiaohongshu: '小紅書首頁的 QR Code'
    },

    qrHint: {
      qq: '掃描加入 QQ 群',
      xiaohongshu: '掃描追蹤小紅書'
    },

    qrOpen: '開啟連結',

    copyright: 'Copyright © 2026 DeepStudent Team. All rights reserved.'
  },

  lastAuthor: {
    label: '編輯者：',
    separator: '、'
  },

  appShell: {
    title: 'DeepStudent 即時示範',
    previewTitle: 'DeepStudent 介面預覽',
    previewDescription: '學習 Agent 在對話中讀取資料，直接生成心智圖、練習題與 Anki 卡片。',

    posterAlt:
      'DeepStudent 應用程式介面：左側是導覽與對話清單，右側是對話「高數錯題 → Anki 卡片」，Agent 已生成 5 張卡片。',

    waiting: '即時示範將自動載入，也可點選此處立即開始。',
    delayed: '即時示範暫未就緒，可再試一次或先瀏覽下方功能。',
    unavailable: '目前無法嵌入即時示範，下方是介面截圖。',
    start: '立即體驗',
    retry: '重新載入'
  },

  home: {
    stars: {
      idle: 'Star on GitHub',
      count: '{count} stars on GitHub'
    },

    hero: {
      title: '學習只需專心，\n剩下交給我',

      titleStickers: [
        { at: '專心', kind: 'shot' },
        { at: '交給我', kind: 'brand', side: 'after' }
      ],

      titleShot: 'flow-review',
      lede: ['開放原始碼、本機優先的 AI 學習工作台。', '它的學習 Agent，可直接操作學習桌面上的每一個應用程式。'],
      download: '立即下載',
      downloadMac: '下載 macOS 版',
      downloadWin: '下載 Windows 版',
      downloadLinux: '下載 Linux 版',
      downloadAndroid: '下載 Android 版',

      downloadOnComputer: '在電腦上下載',
      chooseDownload: '選擇下載版本',
      switchDownload: '切換下載版本',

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
      note: '免費且開放原始碼（AGPL-3.0），不需註冊，一鍵配好或匯入 CC Switch / Claude Code 等設定，資料存本機'
    },

    desktop: {
      title: '一張學習桌面，應用程式並排擺開。',
      lede: '電腦版啟動後即進入學習桌面：從 Dock 開啟各學習應用程式，視窗可自由擺放或用預設的學習流程一鍵分割畫面；狀態列匯總今日節律與 AI 桌面操控（含緊急停止），切換學習空間自動恢復視窗配置。',
      more: '瞭解學習桌面',
      link: '/user-guide/workbench',
      art: 'workbench',
      alt: '學習桌面截圖：左邊的對話視窗裡是剛生成的 Anki 卡片，中間是記憶卡的今日複習，右邊是日程和 AI 學習簡報小工具，底部是 Dock',

      live: {
        title: '學習桌面即時示範',
        narrow: '瀏覽器視窗寬度達到 1024 像素以上時，可直接操作這張學習桌面；也可點選圖片查看大圖。',
        touch: '點選圖片查看大圖，左右滑動可瀏覽整張桌面。在電腦上開啟本頁即可直接操作；如需在手機上體驗，請使用首屏的示範。',
        zoom: '看大圖',
        pan: '左右滑動看整張桌面',
        close: '關閉大圖',
        waiting: '滾動到此處時自動載入，也可立即開始。',
        loading: '正在開啟學習桌面…',
        delayed: '學習桌面暫未就緒，可以再試一次。',
        start: '立即載入'
      }
    },

    agent: {
      title: '一個學習 Agent，直接操作每一個應用程式。',
      lede: '只需一句話，它即可開啟對應的應用程式，完成筆記、心智圖、題目、卡片與複習計畫；更長的任務可交由它獨立推進。',
      items: [
        {
          title: '直接動手',
          desc: '筆記、心智圖、題目集、記憶卡、待辦、作文與翻譯都有對應的 Agent 工具，結果直接寫入應用程式；也可在對話裡直接呈現互動式講解與沙箱示範。'
        },
        {
          title: '長任務可託付',
          desc: '研究、整理、出題可交給它連續推進：目標模式跨輪續跑，子代理與 Super 會話（實驗性）平行處理，定時自動化按時執行。'
        },
        {
          title: '每一步可控',
          desc: '操作按執行檔位與風險分級審批，關鍵步驟先確認再執行；支援學習桌面緊急停止、筆記改動 Diff 審閱與對話回合回退。'
        },
        {
          title: '懂你，可擴充，協同本機 CLI',
          desc: 'Memory v2 區分固定規則與學習者檔案並標註引用；內建 59 個技能、15 家模型商與 MCP，電腦版可直接呼叫 Claude Code / Codex / OpenCode 等本機 CLI，支援 .dspack 學習包與外掛工坊。'
        }
      ]
    },

    flow: {
      close: '關閉',
      steps: [
        {
          label: '帶著你的資料講解',
          title: '想明白',
          art: 'flow-think',
          alt: '回答介面截圖：小標題「怎樣接到自己的學習中」，正文引用學習檔案裡的兩條記憶 [憶1] [憶2]，末尾是一條「AI 生成」標記',
          items: [
            {
              title: '出處直達原文',
              desc: 'PDF 頁碼反鏈與影音時間戳記一鍵跳回原處核對，關鍵結論有據可查。'
            },
            {
              title: '互動式講解',
              desc: '對話內直接呈現流式互動卡片、圖表與隔離沙箱示範，邊操作邊理解難點。'
            },
            {
              title: '學習空間與記憶',
              desc: '按學科空間隔離資料範圍與長期記憶，複雜推導可切換五檔思考強度。'
            }
          ]
        },
        {
          label: '按間隔重複排好複習',
          title: '記得住',
          art: 'flow-review',
          alt: '記憶卡今日複習頁截圖：今日進度環 90%，待複習 2、新卡 12、學習中 4，下面是開始複習按鈕',
          items: [
            {
              title: 'FSRS-6 記憶卡複習',
              desc: '到期卡片自動排入今日進度環，按記憶程度動態調整間隔，不需安裝 Anki。'
            },
            {
              title: '錯題與今日衝刺',
              desc: '跨題目集錯題本連接 FSRS 複習計畫，考前可與記憶卡、心智圖難點合併衝刺。'
            },
            {
              title: '心智圖背誦挖空',
              desc: '一句話生成的心智圖可一鍵遮住要點自測，背不出的節點直接轉成記憶卡。'
            }
          ]
        }
      ]
    },

    features: {
      title: '從讀到記，裝進同一個視窗。',
      lede: '對話、心智圖、題目練習、製卡複習與文件閱讀都在同一個應用程式裡完成，Agent 生成的心智圖、題目和卡片直接存入對應的應用程式。',
      tabsLabel: '功能場景',
      more: '瞭解更多',
      prev: '上一個場景',
      next: '下一個場景',
      dot: '第 {index} 個場景：{name}',

      scenes: [
        {
          tab: '資料對話',
          title: '資料學習與智慧對話',
          lead: '回答以你自己的資料為依據。',
          desc: '支援圖片、語音與檔案輸入，答案標註原文頁碼並可文件優先閱讀；支援互動式視覺化與生成式卡片，複雜問題可切換深度推理。',
          link: '/user-guide/chat',
          art: 'chat',
          alt: '對話介面截圖：按教材頁碼作答，段末標著第 45、47、52 頁'
        },
        {
          tab: '心智圖',
          title: '心智圖',
          lead: '把知識整理成結構。',
          desc: '一句話生成完整知識體系，可在對話中繼續修改；背誦模式一鍵遮住要點，用於自測。',
          link: '/user-guide/mindmap',
          art: 'mindmap',
          alt: '心智圖截圖：中心主題「資料平行訓練」分出最佳化方向、基本範式和同步的代價'
        },
        {
          tab: '題目練習',
          title: '題目集與練習',
          lead: '把教材、試卷變成可練習的題目集。',
          desc: '按知識點出題，帶答案和解析，勾選後收進題目集；練習自動判分，掌握度按知識點追蹤。',
          link: '/user-guide/question-bank',
          art: 'quiz',
          alt: 'AI 出題結果截圖：兩道帶知識點標籤、選項和答案的單選題草稿'
        },
        {
          tab: 'Anki 製卡',
          title: 'Anki 智慧製卡',
          lead: '把理解變成卡片。',
          desc: '一句話即可批次製卡；翻面檢查並修改後加入卡片庫，或一鍵同步到 Anki。',
          link: '/user-guide/anki',
          art: 'anki',
          alt: '製卡介面截圖：一張問答卡和翻頁圓點，下面是已生成 5 張卡片，以及路由、生成、完成三步的進度'
        },
        {
          tab: '記憶卡複習',
          title: '記憶卡複習',
          lead: '複習在同一個應用程式內完成。',
          desc: '內建 FSRS-6 間隔重複：到期卡片自動進入今日複習，按記憶程度評分，下一次複習時間隨之調整。',
          link: '/user-guide/flashcards',
          art: 'review',
          alt: '複習介面截圖：卡片背面的答案，下面是重來、困難、良好、簡單四個評分和對應間隔'
        },
        {
          tab: '文件閱讀',
          title: '文件閱讀與翻譯',
          lead: '原文閱讀，隨讀隨譯。',
          desc: 'PDF、Word、EPUB 直接閱讀，選取文字即可解釋、翻譯、存為筆記或製卡；整段材料可生成逐句雙語對照。',
          link: '/user-guide/reading-translation',
          art: 'reading',
          alt: '雙語閱讀截圖：英文原文與中文譯文逐句對照的表格'
        }
      ]
    },

    mobile: {
      title: '電腦上整理，\n手機上接著學。',
      lede: 'Android 版是同一套應用程式，介面改為適合單手操作的抽屜導覽。課間、通勤時照樣能提問、翻資料、刷記憶卡。',
      more: '瞭解行動版',
      link: '/user-guide/mobile',
      frameTitle: 'DeepStudent Android 介面即時示範',
      items: [
        {
          title: '抽屜導覽',
          desc: '從螢幕左緣滑出抽屜：上半部分是目前頁面的內容，下半部分是應用程式啟動器；系統返回鍵逐級退回。'
        },
        {
          title: '功能齊全，隨手分享',
          desc: '對話、資源庫、影音、待辦、技能與記憶卡均可使用，並支援從其他應用程式「分享到 DeepStudent」及匯出學習檔案。'
        },
        {
          title: '多端同步與 iOS 存取',
          desc: '可透過 WebDAV 雲端同步（實驗性）、掃描配對或加密備份與電腦版互通；iPhone / iPad 可經自行架設 WebUI 與 PWA 存取。'
        }
      ]
    },

    media: {
      title: '線上課程和講座，\n它陪你一起學。',
      lede: '匯入本機影音，或貼上 B 站連結，即可得到帶時間戳記的字幕；提問、講義與練習均以字幕為依據，並可跳回對應時刻。',
      more: '瞭解影音',
      link: '/user-guide/media',
      posterAlt: '影音介面截圖：按課程分組的 B 站分 P 線上課程與本機錄音清單，標註字幕匯入狀態、觀看進度與聯動製卡出題數量',
      items: [
        {
          title: '轉寫為字幕',
          desc: '本機影音經語音識別模型轉寫為帶時間戳記的字幕，可搜尋，點選任意一句即跳到對應位置；已有字幕檔案可直接匯入。'
        },
        {
          title: '貼上 B 站連結',
          desc: '貼上 B 站連結即匯入字幕，不下載影片，直接在應用程式內播放；掃描登入 B 站為可選項，登入後可獲取的 AI 字幕更全。'
        },
        {
          title: '回答引用到時刻',
          desc: '就這節課提問，回答中的時間戳記引用可點開，播放器隨即跳到那一刻；字幕隨播放逐句醒目標示。'
        },
        {
          title: '講義與整門課',
          desc: '支援課中檢查點自測，字幕與關鍵畫面可整理成課堂紀錄與圖文講義；多 P 合集一次匯入，按分組整理整門課。'
        }
      ]
    },

    extend: {
      title: '缺趁手的小工具？\n一句話現場做一個。',
      lede: '內建 AI 外掛工坊與自行架設 WebUI，既能按自己的學科習慣熱載入擴充功能，也能在任意瀏覽器與手機主螢幕繼續學習。',
      more: '瞭解 AI 外掛工坊',
      link: '/user-guide/plugin-workshop',
      secondaryMore: '瞭解 WebUI 與 PWA',
      secondaryLink: '/user-guide/webui-pwa',
      items: [
        {
          title: '免寫程式碼 .dspack 與 AI 外掛工坊',
          desc: '支援免寫程式碼 .dspack 學習包共享量表與工作流程；也可在外掛工坊用自然語言生成小應用程式或 AI 工具，自動編譯、試裝並一鍵熱載入。'
        },
        {
          title: '透明權限與安全模式',
          desc: '所有擴充功能按權限逐項確認後啟用；介面連續報錯自動熔斷隔離，異常時可透過安全模式一鍵恢復。'
        },
        {
          title: '自行架設 WebUI 與 PWA',
          desc: '在裝有 Node.js 24+ 的電腦或伺服器上即可啟動服務，用任意瀏覽器或手機主螢幕 PWA 遠程存取完整資料庫。'
        }
      ]
    },

    apps: {
      title: '從蒐集資料到複習，\n每一步都有對應的應用程式。',
      lede: '以下常用應用程式可單獨開啟，也可在學習桌面上並排使用。點選任一應用程式可查看使用說明。',
      items: [
        { icon: 'files', name: '資源庫', desc: '教材、筆記、題目、文件與影音統一入庫，自動建立 AI 檢索索引。', link: '/user-guide/learning-hub' },
        { icon: 'media', name: '影音', desc: '線上課程與錄音轉寫為帶時間戳記的字幕，或貼上 B 站連結匯入字幕；可邊看邊問，並生成圖文講義。', link: '/user-guide/media' },
        { icon: 'textbook', name: '教材閱讀', desc: 'PDF、Word、EPUB 雙頁閱讀與醒目標示註解，可勾選頁面直接向 AI 提問。', link: '/user-guide/reading-translation' },
        { icon: 'translation', name: '翻譯', desc: '全文翻譯與逐段雙語對照，7 種領域預設，選中文字即可翻譯。', link: '/user-guide/reading-translation' },
        { icon: 'chat', name: '對話', desc: '圍繞你的資料多輪提問，回答標註出處；支援學習空間、搜尋與匯出。', link: '/user-guide/chat' },
        { icon: 'notes', name: '筆記', desc: '支援雙鏈、標籤與公式的 Markdown 筆記，可與 AI 協同修改，並可生成卡片與心智圖。', link: '/user-guide/notes' },
        { icon: 'mindmap', name: '心智圖', desc: '一句話生成知識體系心智圖，提供大綱與畫布兩種視圖，背誦模式可用於自測。', link: '/user-guide/mindmap' },
        { icon: 'exam', name: '題目集', desc: '教材、試卷與錯題可轉為題目集：AI 錄題、九種練習模式、自動判分與解析。', link: '/user-guide/question-bank' },
        { icon: 'essay', name: '作文批改', desc: '高考、雅思、考研等作文多維評分，原文標註、逐句潤色、參考範文。', link: '/user-guide/essay' },
        { icon: 'taskDashboard', name: 'Anki 製卡', desc: '一句話將 PDF、圖片與筆記製成卡片，可匯出 APKG 或同步到 Anki。', link: '/user-guide/anki' },
        { icon: 'flashcards', name: '記憶卡', desc: '複習、製卡與範本集中在一處，內建 FSRS-6 間隔重複，不需安裝 Anki 即可每日複習。', link: '/user-guide/flashcards' },
        { icon: 'pluginWorkshop', name: '外掛工坊', desc: '匯入免寫程式碼 .dspack 學習包，或用自然語言生成並熱載入 .dstuplugin 擴充功能，隨時還原或匯出。', link: '/user-guide/plugin-workshop' },
        { icon: 'todo', name: '待辦', desc: '一句話添加任務，支援四象限、子任務、提醒與定時自動化。', link: '/user-guide/productivity' },
        { icon: 'pomodoro', name: '番茄鐘', desc: '提供嚴格模式、環境音與置頂小窗，專注時長與趨勢以圖表呈現。', link: '/user-guide/productivity' },
        { icon: 'skills', name: '技能管理', desc: '管理 59 個內建技能與自定義技能，經 MCP 連接外部工具，電腦版支援本機程式設計 CLI 協同。', link: '/user-guide/skills-mcp' },
        { icon: 'settings', name: '設定', desc: '連接 15 家模型商或本機模型，支援一鍵設定及從 CC Switch / Magpie / OpenCode / Claude Code / Codex 匯入。', link: '/user-guide/models' }
      ],
      more: '還有：',
      extras: [
        { name: '論文搜尋', link: '/user-guide/paper-search' },
        { name: '深度研究與智慧記憶', link: '/user-guide/research-memory' },
        { name: '今日與學習周報', link: '/user-guide/productivity' },
        { name: '學習桌面', link: '/user-guide/workbench' },
        { name: '資料備份與同步', link: '/user-guide/data-sync' },
        { name: 'Android 版', link: '/user-guide/mobile' },
        { name: '範本管理', link: '/user-guide/anki' },
        { name: 'WebUI 與 PWA', link: '/user-guide/webui-pwa' }
      ]
    },

    privacy: {
      title: '資料預設存在本機。',
      lede: '學習資料預設儲存在本機；AI、搜尋和同步等功能按設定存取相應服務。',
      items: [
        {
          title: '本機儲存',
          desc: '不需註冊帳號，資料、筆記和聊天記錄預設儲存在本機，可透過「設定 → 資料管理與同步」備份和遷移。'
        },
        {
          title: '資料離開本機',
          desc: '呼叫模型、外部搜尋或 MCP 時，相關請求會發給對應服務；主動開啟雲端同步（支援 AES-256-GCM 端到端加密）或 Sentry 錯誤報告（預設關閉）後，相應資料才會發送到對應服務。'
        },
        {
          title: '開放原始碼可核對',
          desc: 'AGPL-3.0-or-later 許可，與隱私相關的實現都在原始碼裡，可自行核對。'
        }
      ]
    },

    voices: {
      title: '使用者心得。',
      items: [
        { handle: '@待補充', text: '（等待填入真實用戶評價原文）' },
        { handle: '@待補充', text: '（等待填入真實用戶評價原文）' },
        { handle: '@待補充', text: '（等待填入真實用戶評價原文）' },
        { handle: '@待補充', text: '（等待填入真實用戶評價原文）' }
      ]
    },

    faq: {
      title: '常見問題',
      more: '還有問題？',
      moreLink: '前往支援中心',
      items: [
        {
          q: 'DeepStudent 收費嗎？怎麼配 AI 模型？',
          a: '軟體免費且開放原始碼（AGPL-3.0-or-later），不需註冊帳號。首次啟動貼上 API Key 即可 1 分鐘自動設定 15 家預置模型商，也支援從 CC Switch / Magpie / OpenCode / Claude Code / Codex 一鍵匯入，或不必輸入金鑰就能連接 Ollama 等本機模型。'
        },
        {
          q: '資料會上傳到雲端嗎？',
          a: '本機優先不等於所有功能都離線：資料預設留在裝置本機，只有呼叫你設定的模型、外部搜尋、MCP，或主動開啟加密雲端同步、錯誤報告（預設關閉）與更新檢查時，才會產生對應網路請求。'
        },
        {
          q: '我的資料儲存在哪裡？',
          a: 'macOS 在 ~/Library/Application Support/com.deepstudent.app/，Windows 在 %APPDATA%\\com.deepstudent.app\\，Linux 在 ~/.local/share/com.deepstudent.app/。備份建議走「設定 → 資料管理與同步」匯出，每次恢復前也會自動生成安全快照。'
        },
        {
          q: '支援哪些平台？',
          a: 'macOS（Apple Silicon / Intel）、Windows、Linux 與 Android 均提供安裝檔；也支援自行架設 WebUI & PWA，直接在任意瀏覽器或手機主螢幕存取；iOS 需自行使用 Xcode 從原始碼構建。'
        },
        {
          q: '從 0.11.x 升級到 0.20.x 資料會丟嗎？',
          a: '不會。新版本會原地掛載原有的 SQLite 與 LanceDB 資料、自動遷移設定並保留已裝外掛；不過跨大版本升級前仍建議先在「設定 → 資料管理與同步」匯出一份備份。'
        },
        {
          q: 'macOS 提示「已損壞，無法開啟」怎麼辦？',
          a: '這是 macOS 對未公證或臨時簽名應用程式的隔離提示。在終端執行 sudo xattr -r -d com.apple.quarantine "/Applications/Deep Student.app" 後重新開啟即可；應用程式名包含空格，引號不可省略，路徑不同請替換為實際路徑。'
        }
      ]
    },

    cta: {
      title: '把精力還給學習本身。',
      lede: '免費且開放原始碼、不需註冊，資料預設儲存在你自己的裝置上。'
    }
  }
}
