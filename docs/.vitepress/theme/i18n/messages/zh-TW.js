import { desktopFolders } from './desktop-folders.js'

export default {
  brand: {
    title: '品牌資源',
    archive: '下載',
    lockup: '組合標誌', mark: '圖形標誌',
    black: '黑色', white: '白色',
    variant: '{asset} · {color}',
    light: '淺色', dark: '深色',
    colors: { paper: '紙張', ink: '內文', muted: '輔助文字', action: '主要按鈕', mark: '標誌' },
    copy: '複製{theme}模式的{role}色碼 {hex}',
    failed: '複製失敗，請手動複製 {hex}'
  },
  releaseFaq: {
    question: '穩定版和測試版怎麼選？',
    answer: '日常學習請用穩定版。測試版用於提前試用功能，可能比當前穩定版更早。切換前請核對版本和釋出日期，先匯出完整備份，避免用舊版本開啟新版資料。',
    slow: '穩定版預設從中國大陸映象下載，旁邊的 GitHub 按鈕提供同一檔案。下載中斷時可以換一個來源。測試版僅透過 GitHub 釋出。'
  },
  guideShot: {
    desktop: '桌面版',
    mobile: '移動版',
    switch: '{title} · 切換裝置',
    alt: '{title} · {device}介面',
    zoom: '放大檢視'
  },
  changelog: {
    search: '搜尋版本號、日期或更新內容',
    preview: '預釋出',
    release: '版本更新',
    noNotes: '此版本未附更新說明。',
    empty: '暫無公開版本。',
    noMatch: '沒有找到匹配的版本，請嘗試其他關鍵詞。',
    expand: '展開全部更新',
    collapse: '收起更新',
    pages: '更新日誌分頁',
    prev: '上一頁',
    next: '下一頁',
    page: '第 {page} 頁',
    range: '第 {start}–{end} 條，共 {total} 個版本',
    offline: '當前離線，仍可檢視已載入的版本。',
    fallback: '完整歷史暫不可用，以下為精選版本。',
    title: '更新日誌',
    description: '按版本檢視 DeepStudent 的新功能、體驗改進和問題修復。',
    more: '完整發布說明',
    archive: '檢視全部歷史版本',
    one: '1 項更新',
    count: '{count} 項更新'
  },
  nav: {
    repoStars: 'GitHub 倉庫，{count} 顆星',
    landing: {
      features: '功能',
      desktop: '學習桌面',
      changelog: '更新日誌',
      docs: '文件',
      support: '支援'
    },
    docPage: {
      changelog: '更新日誌',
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
    primary: '主導航'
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
      xiaohongshu: '小紅書主頁',
      email: '郵箱 support@deepstudent.cn'
    },
    qrAlt: {
      qq: 'QQ 群 310134919 的二維碼',
      xiaohongshu: '小紅書主頁的二維碼'
    },
    qrHint: {
      qq: '掃碼加入 QQ 群',
      xiaohongshu: '掃碼關注小紅書'
    },
    qrOpen: '開啟連結',
    copyright: 'Copyright © 2026 DeepStudent Team. All rights reserved.'
  },

  lastAuthor: {
    label: '編輯者：',
    separator: '、'
  },

  appShell: {
    title: 'DeepStudent 實時演示',
    posterAlt: '高數錯題生成的五張 Anki 記憶卡',
    delayed: '載入超時',
    unavailable: '僅供預覽',
    start: '體驗演示（預設回覆）',
    opening: '載入中…',
    retry: '重試'
  },

  home: {
    hero: {
      title: 'AI 學習工作台',
      lede: ['把講義變成筆記、練習和記憶卡。', '開放原始碼，優先在本機儲存'],
      download: '下載',
      quickStart: '快速上手'
    },
    desktop: {
      title: '學習桌面',
      guide: '指南',
      link: '/user-guide/workbench',
      art: 'workbench',
      alt: '學習桌面並排顯示解題對話、今日記憶卡和日程。',
      tasks: [
        {
          icon: 'textbook', text: '精讀論文', app: 'reading-translation',
          hint: '在 PDF 裡標出關鍵句，引用到對話時保留頁碼。',
          steps: [
            { title: '找到關鍵句', body: '在 PDF 裡找到高亮段落，讀一讀前後兩句。' },
            { title: '核對出處', body: '記下這句所在的頁碼，方便回到原文核對。' }
          ],
          link: '/start#_3-分钟精读-40-页论文'
        },
        {
          icon: 'media', text: '線上課程伴讀', app: 'media',
          hint: '每節課都標著字幕狀態和播放進度，方便接著上次的地方看。',
          steps: [
            { title: '找一節沒看完的課', body: '檢視課程進度，找到上次停下的那一集。' },
            { title: '篩選有字幕的課', body: '切換到「已轉寫」，看看哪些課程可以配合字幕複習。' }
          ],
          link: '/user-guide/media'
        },
        {
          icon: 'exam', text: '考前衝刺', app: 'question-bank',
          hint: '篩出待複習的高數題，先練還沒掌握的部分。',
          steps: [
            { title: '縮小範圍', body: '開啟篩選，選擇「待複習」，先看需要再做一遍的題。' },
            { title: '再做一道', body: '選一道做錯的題，重新算一遍，再對照解析。' }
          ],
          link: '/start#_3-分钟考前冲刺'
        }
      ],
      live: {
        title: '學習桌面實時演示',
        left: '向左檢視桌面',
        right: '向右檢視桌面',
        close: '關閉學習桌面',
        waiting: '點開預覽，體驗學習桌面。',
        loading: '正在開啟學習桌面…',
        delayed: '學習桌面暫未就緒，可以重試。',
        try: '試用',
        start: '開啟學習桌面',
        hint: '邊看解題過程，邊用記憶卡檢驗自己記住了多少。',
        narrowStep: { title: '找到記憶卡', body: '點頂部的向右箭頭，移到對話旁的記憶卡視窗。' },
        steps: [
          { title: '擺好視窗', body: '拖動視窗頂部，把解題對話和記憶卡並排放好。' },
          { title: '試著答一題', body: '在記憶卡視窗點「開始複習」，想好答案再翻面。' },
          { title: '回看解題過程', body: '遇到記不清的地方，點回對話視窗，向上滾動檢視推導。' }
        ]
      }
    },

    preview: {
      label: '預覽',
      ready: '可直接操作',
      hide: '收起操作說明',
      show: '展開操作說明',
      guide: '檢視完整指南',
      close: '關閉預覽',
      failed: '預覽不可用，檢視指南',
      unavailable: '演示暫未就緒'
    },
    features: {
      title: '學習工具',
      preview: '預覽{title}',
      scenes: [
        {
          tab: '問答溯源',
          caption: '點選回答中的頁碼，回到教材原文。',
          app: 'chat',
          hint: '回答裡的藍色頁碼指向教材原文，方便逐條核對。',
          steps: [
            { title: '讀一段回答', body: '找出回答裡關於資料並行的解釋，留意句末的藍色頁碼。' },
            { title: '回到教材', body: '點一下頁碼，對照原文，看看回答有沒有漏掉條件。' }
          ],
          link: '/user-guide/chat',
          art: 'chat',
          alt: '回答標出教材頁碼，點選可回到原文。'
        },
        {
          tab: '心智圖自測',
          caption: '遮住心智圖分支，試著憑記憶補全。',
          app: 'mindmap',
          hint: '試著默寫特徵值的性質，再對照心智圖檢查有沒有遺漏。',
          steps: [
            { title: '先憑記憶回答', body: '不看分支，想一想特徵值的和與積分別等於什麼。' },
            { title: '展開心智圖核對', body: '拖動畫布，放大「重要性質」分支，核對自己的答案。' }
          ],
          link: '/user-guide/mindmap',
          art: 'mindmap',
          alt: '「資料並行訓練」心智圖，可遮住分支自測。'
        },
        {
          tab: '智慧出題',
          caption: '用教材和筆記生成練習題。',
          app: 'question-bank',
          icon: 'exam',
          hint: '生成的練習題可以儲存到題目集，隨時開啟練習。',
          steps: [
            { title: '選一套題', body: '開啟一個題目集，看看裡面覆蓋了哪些知識點。' },
            { title: '試做一題', body: '先獨立作答，再對照解析檢查思路。' }
          ],
          link: '/user-guide/question-bank',
          art: 'quiz',
          alt: 'AI 出題結果按題型列出生成的練習題。'
        },
        {
          tab: 'Anki 制卡',
          caption: '把筆記或 PDF 變成問答卡片。',
          app: 'anki',
          icon: 'taskDashboard',
          hint: '在制卡看板裡檢視每份資料的處理進度和生成的卡片數量。',
          steps: [
            { title: '找到制卡任務', body: '按資料名稱，在任務列表裡找到要檢查的文件。' },
            { title: '核對結果', body: '檢視任務狀態和卡片數量，判斷是否覆蓋了想複習的內容。' }
          ],
          link: '/user-guide/anki',
          art: 'anki',
          alt: '從資料中生成的三張 Anki 問答卡片。'
        },
        {
          tab: '間隔複習',
          caption: '給記憶卡評分，安排下一次複習。',
          app: 'flashcards',
          hint: '翻開記憶卡，給記憶程度打分，系統會安排下次複習。',
          steps: [
            { title: '開始複習', body: '點「開始複習」，先在心裡回答卡片上的問題。' },
            { title: '翻開卡片', body: '對照答案，看看自己記對了多少。' },
            { title: '給自己打分', body: '根據回憶的難度選一個評分，繼續下一張。' }
          ],
          link: '/user-guide/flashcards',
          art: 'review',
          alt: '按記憶程度為記憶卡評分，決定下次複習時間。'
        },
        {
          tab: '閱讀翻譯',
          caption: '對照原文和譯文，逐段精讀。',
          app: 'reading-translation',
          icon: 'translation',
          hint: '翻譯專業術語時，先在閱讀器裡核對上下文。',
          steps: [
            { title: '定位原文', body: '在 PDF 裡找到高亮的句子。' },
            { title: '結合語境', body: '讀一讀前後兩句，看看哪個譯法更符合這段話的意思。' }
          ],
          link: '/user-guide/reading-translation',
          art: 'reading',
          alt: '英文原文與中文譯文逐段對照。'
        }
      ]
    },

    faq: {
      title: '常見問題',
      more: '還有問題？',
      moreLink: '前往支援中心',
      items: [
        {
          q: 'DeepStudent 收費嗎？怎麼配 AI 模型？',
          a: 'DeepStudent 免費開放原始碼，無需註冊。內建 15 家模型服務商，可按提示填寫 API 金鑰或匯入已有配置。Codex 使用賬號授權，Ollama 可接入本地模型。第三方服務可能收費。',
          label: '檢視模型配置步驟',
          link: '/user-guide/models'
        },
        {
          q: '資料會上傳到雲端嗎？',
          a: '本機模型可以在裝置上處理對話。請另行檢查嵌入、文字識別、語音識別和聯網工具的設定。線上服務會收到處理任務所需的內容。雲同步和錯誤報告需自行開啟。桌面端預設在啟動時檢查更新，可在「設定 → 關於」調整。',
          label: '瞭解資料與隱私',
          link: '/A-Q#数据与隐私'
        },
        {
          q: '我的資料儲存在哪裡？',
          a: '桌面端預設把學習資料儲存在本機。使用自託管 WebUI 時，資料儲存在執行服務的電腦上。可從「設定 → 資料治理與同步」匯出備份，並核對可恢復範圍。',
          folders: desktopFolders,
          label: '檢視資料目錄說明',
          link: '/A-Q#我的数据保存在哪里'
        },
        {
          q: '支援哪些平臺？',
          a: 'macOS（Apple Silicon / Intel）、Windows、Linux 和 Android 均提供安裝包。iPhone 和 iPad 可以從瀏覽器訪問自託管 WebUI 或安裝 PWA。原生 iOS 版需自行用 Xcode 構建。',
          label: '檢視各平臺安裝方式',
          link: '/start#第-0-步-安装并首次打开'
        },
        {
          q: '從 0.11.x 升級到 0.20.x 資料會丟嗎？',
          a: '0.20.x 會沿用已有資料目錄並遷移設定。跨版本升級前請匯出帶密碼的完整備份，另存到其他裝置。升級後核對資料、筆記和記憶卡，再處理舊副本。',
          label: '檢視備份與恢復步驟',
          link: '/user-guide/data-sync#核心操作-本地备份与安全恢复'
        },
        {
          q: 'macOS 提示「已損壞，無法開啟」怎麼辦？',
          a: '先檢查安裝包來源和 Mac 的晶片型號，從官網下載頁或 GitHub Releases 重新下載匹配的 DMG。仍然打不開時，請暫停安裝，將系統版本、安裝包名稱和提示截圖發給支援團隊。',
          label: '選擇適合這臺 Mac 的安裝包',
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
      close: '關閉',
      steps: [
        {
          label: '想明白',
          statement: '讓它帶著你的資料把問題講透。',
          art: 'flow-think',
          alt: '回答介面截圖：小標題「怎樣接到自己的學習中」，正文引用學習檔案裡的兩條記憶 [憶1] [憶2]，末尾是一條「AI 生成」標記',
          items: [
            {
              title: '出處直達原文',
              desc: 'PDF 頁碼反鏈與影音時間戳一鍵跳回原處核對，關鍵結論有據可查。'
            },
            {
              title: '互動式講解',
              desc: '對話內直接呈現流式互動卡片、圖表與隔離沙箱演示，邊操作邊理解難點。'
            },
            {
              title: '學習空間與記憶',
              desc: '把課程資料分到不同的學習空間，在回答中核對引用的記憶，過時的條目可以修改或移除。'
            }
          ]
        },
        {
          label: '記得住',
          statement: '把理解變成按時排好的複習。',
          art: 'flow-review',
          alt: '今日複習面板顯示覆習進度、新卡和學習中的卡片，下方可開始複習。',
          items: [
            {
              title: 'FSRS-6 記憶卡複習',
              desc: '到期卡片自動排入今日進度環，按記憶程度動態調整間隔，無需安裝 Anki。'
            },
            {
              title: '錯題與今日衝刺',
              desc: '跨題目集錯題本接入 FSRS 複習計劃，考前可與記憶卡、心智圖難點合併衝刺。'
            },
            {
              title: '心智圖背誦挖空',
              desc: '在心智圖中遮住要點自測，背不出的節點可直接轉成記憶卡。'
            }
          ]
        }
      ]
    },

    apps: {
      title: '從收資料到複習，\n每一步都有對應的應用。',
      lede: '以下常用應用可單獨開啟，也可在學習桌面上並排使用。點選任一應用可檢視使用說明。',
      items: [
        { icon: 'files', name: '資料庫', desc: '匯入教材、筆記和影音，按資料夾整理，檢索已建立索引的資料。', link: '/user-guide/learning-hub' },
        { icon: 'media', name: '影音', desc: '轉寫錄音或匯入可用的 B 站字幕，邊看邊問，點選時間戳回聽。', link: '/user-guide/media' },
        { icon: 'textbook', name: '閱讀與翻譯', desc: '閱讀 PDF、Word 和 EPUB，劃詞翻譯、標註，或選中一頁提問。', link: '/user-guide/reading-translation' },
        { icon: 'browser', name: '瀏覽器', desc: '從「全部應用」啟用學習瀏覽器。邊看網頁邊記筆記，也能框選圖表提問。', link: '/user-guide/workbench' },
        { icon: 'chat', name: '對話', desc: '圍繞你的資料多輪提問，回答標註出處；支援學習空間、搜尋與匯出。', link: '/user-guide/chat' },
        { icon: 'notes', name: '筆記', desc: '用雙鏈和圖譜串起筆記。選中文字按 ⌘ / Ctrl + J 請 AI 幫忙修改。', link: '/user-guide/notes' },
        { icon: 'mindmap', name: '心智圖', desc: '在大綱和畫布中整理知識，支援魚骨圖、混合佈局和挖空自測。', link: '/user-guide/mindmap' },
        { icon: 'exam', name: '題目集', desc: '教材、試卷與錯題可轉為題目集：AI 錄題、九種練習模式、自動判分與解析。', link: '/user-guide/question-bank' },
        { icon: 'essay', name: '作文批改', desc: '高考、雅思、考研等作文多維評分，原文標註、逐句潤色、參考範文。', link: '/user-guide/essay' },
        { icon: 'taskDashboard', name: 'Anki 制卡', desc: '用 PDF、圖片和筆記制卡。可匯出 APKG，桌面端還可用 AnkiConnect 同步到本機 Anki。', link: '/user-guide/anki' },
        { icon: 'flashcards', name: '記憶卡', desc: '複習、制卡與模板集中在一處，內建 FSRS-6 間隔重複，無需安裝 Anki 即可每日複習。', link: '/user-guide/flashcards' },
        { icon: 'pluginWorkshop', name: '外掛程式工坊', desc: '匯入 .dspack 學習包，或描述需求，讓助手生成可試用、匯出的 .dstuplugin 擴充套件。', link: '/user-guide/plugin-workshop' },
        { icon: 'todo', name: '待辦', desc: '一句話新增任務，支援四象限、子任務、提醒與定時自動化。', link: '/user-guide/productivity' },
        { icon: 'pomodoro', name: '番茄鍾', desc: '提供嚴格模式、環境音與置頂小窗，專注時長與趨勢以圖表呈現。', link: '/user-guide/productivity' },
        { icon: 'skills', name: '技能管理', desc: '桌面端內建 59 個技能，還可新增自定義技能、接入 MCP 工具。', link: '/user-guide/skills-mcp' },
        { icon: 'settings', name: '設定', desc: '選擇模型服務商或本地模型，匯入已有配置，管理備份與同步。', link: '/user-guide/models' }
      ],
      more: '還有：',
      extras: [
        { name: '論文搜尋', link: '/user-guide/paper-search' },
        { name: '深度調研與智慧記憶', link: '/user-guide/research-memory' },
        { name: '今日與學習週報', link: '/user-guide/productivity' },
        { name: '學習桌面', link: '/user-guide/workbench' },
        { name: '資料備份與同步', link: '/user-guide/data-sync' },
        { name: '安卓端', link: '/user-guide/mobile' },
        { name: '模板管理', link: '/user-guide/anki' },
        { name: 'WebUI 與 PWA', link: '/user-guide/webui-pwa' }
      ]
    }
  }
}
