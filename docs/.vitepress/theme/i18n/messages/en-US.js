/**
 * English copy.
 *
 * Keys mirror zh-CN.js one-to-one; anything missing here falls back to Chinese.
 * Entries carrying href / match / link / img are routing and asset data — when
 * translating, only text / title / desc / alt normally need to change.
 * Home, Quick Start (`/en/start`) and the 6-chapter English User Guide (`/en/user-guide/`)
 * are available in English; full 21-chapter reference docs remain Chinese-only and
 * say "(Chinese)"; download and support go to GitHub (see `links`).
 *
 * House style for this page: one idea per sentence, main clause first, keep each
 * block to about two lines so it can be skimmed.
 */
export default {
  guideShot: {
    desktop: 'Desktop',
    mobile: 'Mobile',
    switch: '{title} · Choose a device',
    alt: '{title} · {device} view',
    zoom: 'Select the image to enlarge it.'
  },
  nav: {
    landing: {
      docs: 'User Guide',
      roadmap: 'Roadmap',
      qa: 'Q&A',
      support: 'Support'
    },
    docPage: {
      docs: 'User Guide',
      roadmap: 'Roadmap (ZH)',
      qa: 'QA (ZH)',
      support: 'Support'
    },
    download: 'Download',
    search: 'Search docs',
    theme: 'Toggle appearance',
    menu: 'Menu',
    switchLanguage: 'Switch language',
    primary: 'Primary navigation'
  },

  /**
   * Home, Quick Start (`/en/start`) and the 6-chapter English User Guide (`/en/user-guide/`)
   * have English pages. Download and support remain Chinese-only, so English visitors go to
   * GitHub Releases and Discussions instead.
   */
  links: {
    home: '/en/',
    quickStart: '/en/start',
    download: 'https://github.com/helixnow/deep-student/releases/latest',
    support: 'https://github.com/helixnow/deep-student/discussions'
  },

  copyLine: {
    copy: 'Copy',
    copied: 'Copied',
    label: 'Copy command',
    failed: 'Copy failed. Please select and copy the command manually.'
  },

  footer: {
    /** Accessible name and tooltip. The corner shows icons only */
    social: {
      github: 'GitHub repository',
      qq: 'QQ group 310134919',
      xiaohongshu: 'Xiaohongshu profile',
      email: 'Email support@deepstudent.cn'
    },
    /** Alt text for the QR popovers. "QR code" alone is useless to a screen
     *  reader hearing two of them in a row — say which is which. */
    qrAlt: {
      qq: 'QR code for QQ group 310134919',
      xiaohongshu: 'QR code for the Xiaohongshu profile'
    },
    /** The line under the code. State the action, not the object. */
    qrHint: {
      qq: 'Scan to join the QQ group',
      xiaohongshu: 'Scan to follow on Xiaohongshu'
    },
    /** Touch-only exit: the first tap is intercepted to reveal the code */
    qrOpen: 'Open link',
    /** Legal notice: kept in English across locales, not translated */
    copyright: 'Copyright © 2026 DeepStudent Team. All rights reserved.'
  },

  lastAuthor: {
    label: 'Editors: ',
    separator: ', '
  },

  appShell: {
    title: 'DeepStudent live demo',
    previewTitle: 'DeepStudent v0.20.27 interactive demo',
    previewDescription: 'Try sample sessions with preset replies. Switch conversations in the sidebar or start a review below the generated cards.',
    /** Alt text for the real-UI screenshot in the shell; it is the same interface the demo shows */
    posterAlt:
      'The DeepStudent app: navigation and conversations on the left, and on the right the chat “Calculus Mistakes → Anki Cards”, where the agent has generated 5 cards.',
    /**
     * These three only surface when the picture will not move again: not started yet,
     * timed out, or not embeddable. Loading is deliberately silent — the shell is
     * already showing this screenshot; see AppShell.vue.
     */
    waiting: 'The live demo loads automatically. Start it here instead.',
    delayed: 'The live demo is not ready yet. Retry or explore the features below.',
    unavailable: 'The live demo cannot be embedded here. This is a screenshot of the interface.',
    start: 'Try it now',
    retry: 'Reload demo'
  },

  home: {
    stars: {
      idle: 'Star on GitHub',
      count: '{count} stars on GitHub'
    },

    hero: {
      title: 'Just focus on learning.\nLeave the rest to me',
      /* 贴纸位置：英文按词锚定，规则同 zh-CN.js —— 截图贴在要「专心」的那件事前，标收在句末 */
      titleStickers: [
        { at: 'learning', kind: 'shot' },
        { at: 'me', kind: 'brand', side: 'after' }
      ],
      titleShot: 'flow-review',
      /* 第二行前面靠这个尾随空格和第一行断开；移动端 <br> 生效时它会被折叠掉 */
      lede: ['An open-source, local-first AI learning workbench. ', 'Your study agent turns course materials into notes, practice questions and flashcards.'],
      download: 'Download',
      downloadMac: 'Download for macOS',
      downloadWin: 'Download for Windows',
      downloadLinux: 'Download for Linux',
      downloadAndroid: 'Download for Android',
      downloadOnComputer: 'Get it on your computer',
      chooseDownload: 'Choose a download',
      switchDownload: 'Switch download version',
      downloadOptions: {
        'mac-arm': 'macOS (Apple Silicon)',
        'mac-x64': 'macOS (Intel)',
        'win-x64': 'Windows (x64)',
        'linux-appimage': 'Linux (AppImage)',
        'linux-deb': 'Linux (deb)',
        'linux-rpm': 'Linux (rpm)',
        'android-arm64': 'Android (ARM64)'
      },
      quickStart: 'Quick start',
      note: 'Free & open source (AGPL-3.0), no sign-up, 1-minute API setup or import from CC Switch / Claude Code / Codex, data stays local'
    },

    /**
     * Study desktop: what the desktop app opens to (desktop.workbenchMode defaults to true in the app).
     * art maps to docs/public/features/<art>-light|dark.webp, a 1440 × 900 full-screen shot
     */
    desktop: {
      title: 'Study with your apps side by side.',
      lede: 'Open a textbook, notes and chat from the Dock. Choose Split Read, Read & Note or Practice for a split view, or arrange windows yourself in Freeform.',
      more: 'About the Study Desktop (Chinese)',
      link: '/user-guide/workbench',
      art: 'workbench',
      alt: 'Screenshot of the Study Desktop: a chat window with freshly generated Anki cards, today’s flashcard review in the middle, agenda and AI study briefing widgets on the right, and the Dock below',
      live: {
        title: 'Live Study Desktop demo',
        narrow: 'Widen your browser window to at least 1024 pixels to try this desktop live, or tap the picture to see it full size.',
        touch: 'Tap the picture to see it full size and swipe across the desktop. Open this page on a computer to try it live, or scroll up to the demo at the top to try the app on your phone.',
        zoom: 'View full size',
        pan: 'Swipe to see the whole desktop',
        close: 'Close',
        waiting: 'It loads when you scroll here. You can also start it now.',
        loading: 'Opening the Study Desktop…',
        delayed: 'The Study Desktop is not ready yet. You can retry.',
        start: 'Load now'
      }
    },

    agent: {
      title: 'A study agent for your own material.',
      lede: 'Try “Write five practice questions from this chapter and hide the answers.” After you answer, ask the agent to explain your mistakes and make flashcards.',
      items: [
        {
          title: 'Start with a source',
          desc: 'Select a chart in the built-in browser or attach pages from a PDF. Save the explanation as a note and turn it into a mind map.'
        },
        {
          title: 'Work in stages',
          desc: 'Use goal mode to research a topic, outline it and draft questions over several turns. Experimental subagents can compare sources in parallel.'
        },
        {
          title: 'Choose what to share',
          desc: 'On supported desktops, select a window before the agent can inspect it. Editing and mouse or keyboard input require separate permission. Take over or stop sharing at any time.'
        },
        {
          title: 'Reuse your preferences',
          desc: 'Set preferences by subject and see which memories shaped a reply. On desktop, connect MCP tools or use local coding tools like Claude Code, Codex and OpenCode.'
        }
      ]
    },

    /**
     * Core learning loop pair (Think it through / Make it stick): StepFlow.vue renders
     * both cards directly, each opening a sheet with its screenshot and three points.
     */
    flow: {
      close: 'Close',
      steps: [
        {
          label: 'Works through your own materials',
          title: 'Think it through',
          art: 'flow-think',
          alt: 'An answer titled “Applying This to Your Routine” cites two memories from your learning profile, Mem1 and Mem2.',
          items: [
            {
              title: 'Go back to the source',
              desc: 'Follow a page reference in a PDF or a timestamp in a recording to check the explanation.'
            },
            {
              title: 'Interactive explanations',
              desc: 'Streamed interactive cards, charts and isolated sandbox demos render right in chat so you can explore hard concepts hands-on.'
            },
            {
              title: 'Study Spaces and memory',
              desc: 'Organize course materials in Study Spaces, inspect the memories cited in a reply and correct outdated entries.'
            }
          ]
        },
        {
          label: 'Turns it into scheduled review',
          title: 'Make it stick',
          art: 'flow-review',
          alt: 'The review dashboard shows progress, new cards and cards in learning, with a button to begin reviewing.',
          items: [
            {
              title: 'FSRS-6 flashcard review',
              desc: 'Review the cards due today and rate your recall. FSRS schedules the next review without requiring Anki.'
            },
            {
              title: 'Mistake book and daily sprint',
              desc: 'Cross-set mistakes feed into your FSRS review schedule and merge with flashcards and weak mind-map nodes for pre-exam sprints.'
            },
            {
              title: 'Mind-map cloze recall',
              desc: 'Hide key points on any mind map to quiz yourself, and turn any node you miss straight into a flashcard.'
            }
          ]
        }
      ]
    },

    features: {
      title: 'From reading to remembering, in one window.',
      lede: 'Ask about a passage in a textbook, organize the answer in a mind map and test yourself with questions or flashcards.',
      tabsLabel: 'Feature scenes',
      more: 'Learn more (Chinese)',
      prev: 'Previous scene',
      next: 'Next scene',
      dot: 'Scene {index}: {name}',
      scenes: [
        {
          tab: 'Material chat',
          title: 'Learning from your own material',
          lead: 'Answers grounded in your own materials.',
          desc: 'Select a passage or attach an image or file. Follow page references back to the source, or ask for a visual explanation.',
          link: '/user-guide/chat',
          art: 'chat',
          alt: 'Screenshot of the chat view: an answer citing textbook pages 45, 47 and 52'
        },
        {
          tab: 'Mind maps',
          title: 'Mind maps',
          lead: 'Organize knowledge into structure.',
          desc: 'Switch between outline and canvas, map causes with a fishbone diagram and mix layouts by branch. Hide key ideas to test yourself and make cards from missed nodes.',
          link: '/user-guide/mindmap',
          art: 'mindmap',
          alt: 'Screenshot of a mind map: “Data-parallel training” branching into optimization, the basic paradigm and the cost of synchronization'
        },
        {
          tab: 'Practice',
          title: 'Exam sets and practice',
          lead: 'Turn textbooks and exam papers into exam sets you can drill.',
          desc: 'Generate questions from a topic or source. When you get a draft, choose what to save. Review explanations and track progress by topic.',
          link: '/user-guide/question-bank',
          art: 'quiz',
          alt: 'Screenshot of AI-generated questions: two tagged multiple-choice drafts with options and answers'
        },
        {
          tab: 'Anki cards',
          title: 'Anki card generation',
          lead: 'Turn understanding into cards.',
          desc: 'Make and edit cards in chat. Review in the app or export an APKG file. To sync with Anki on desktop, enable AnkiConnect in Settings → App experience → General and test the connection.',
          link: '/user-guide/anki',
          art: 'anki',
          alt: 'A vertical list of calculus flashcards in chat. Each card flips in place to reveal its answer.'
        },
        {
          tab: 'Flashcard review',
          title: 'Flashcard review',
          lead: 'Reviews happen in the same app.',
          desc: 'Built-in FSRS-6 spaced repetition queues the cards due today; rate how well you remembered and the next review is rescheduled to match.',
          link: '/user-guide/flashcards',
          art: 'review',
          alt: 'Screenshot of a review session: the answer side of a card above Again, Hard, Good and Easy with their intervals'
        },
        {
          tab: 'Reading',
          title: 'Reading and translation',
          lead: 'Read the original, translate as you go.',
          desc: 'Highlight text in a PDF, Word document or EPUB. Ask for an explanation, save a note or compare the translation with the original.',
          link: '/user-guide/reading-translation',
          art: 'reading',
          alt: 'Screenshot of bilingual reading: an English source table aligned sentence by sentence with its Chinese translation'
        }
      ]
    },

    /** Mobile app: live Android demo and cross-device sync */
    mobile: {
      title: 'Organize on your computer,\nkeep going on your phone.',
      lede: 'The Android app is the same app with a one-handed drawer layout, so you can ask questions, look things up and review flashcards between classes or on the go.',
      more: 'Learn about the mobile app',
      link: '/en/user-guide/sync-backup-mobile-webui',
      frameTitle: 'Live demo of the DeepStudent Android interface',
      items: [
        {
          title: 'Drawer navigation',
          desc: 'Swipe in from the left edge: the top of the drawer holds the current page, the bottom launches apps; the system Back button steps back one level at a time.'
        },
        {
          title: 'Share from other apps',
          desc: 'Share handouts to DeepStudent and save them in your Library. Watch lectures, practice and review flashcards on your phone.'
        },
        {
          title: 'Cross-device sync & iOS access',
          desc: 'Android supports experimental WebDAV sync. Scan a QR code or paste the pairing code, then enter the six-digit PIN. On iPhone or iPad, use the self-hosted WebUI.'
        }
      ]
    },

    /** Media (standalone app, guide chapter 19), backed by real light and dark UI posters */
    media: {
      title: 'Find the exact moment\nin a lecture.',
      lede: 'Transcribe a recording or import available Bilibili subtitles. Ask questions, make handouts and jump back to the explanation by clicking a timestamp.',
      more: 'Learn about Media',
      link: '/en/user-guide/pdf-notes-media-study-loop',
      posterAlt: 'Screenshot of Media: course-grouped online lectures and local recordings with subtitle status, watch progress and linked flashcards and questions',
      items: [
        {
          title: 'Transcribed subtitles',
          desc: 'Import subtitles or transcribe recordings. With speech recognition enabled, short audio clips may transcribe automatically. Remote transcription sends audio to the provider and may incur charges.'
        },
        {
          title: 'Paste a Bilibili link',
          desc: 'Paste a link to play the video and import available subtitles. Some tracks require sign-in. If there are no subtitles, you can transcribe a local recording instead.'
        },
        {
          title: 'Answers cite the moment',
          desc: 'Ask about the lecture and each timestamp in the answer opens the player at that moment; subtitles highlight line by line as it plays.'
        },
        {
          title: 'Handouts and whole courses',
          desc: 'Group related lectures into a course. Test your understanding at checkpoints and turn captions and key frames into illustrated handouts.'
        }
      ]
    },

    /** Extensions and self-hosting: AI Plugin Workshop and WebUI / PWA */
    extend: {
      title: 'Need a custom study tool?\nTry the Plugin Workshop.',
      lede: 'Describe a tool, try the plugin your agent drafts and decide whether to install it. To keep studying on other devices, host the WebUI on your computer.',
      more: 'Learn about AI Plugin Workshop',
      link: '/en/user-guide/plugins-v2-and-safe-mode',
      secondaryMore: 'Learn about WebUI & PWA',
      secondaryLink: '/en/user-guide/sync-backup-mobile-webui',
      items: [
        {
          title: 'Zero-code .dspack & AI Plugin Workshop',
          desc: 'Share zero-code .dspack Study Packs for rubrics and workflows, or describe a mini app or AI tool in plain language to compile, test and hot-load in one click.'
        },
        {
          title: 'Clear permissions and safe mode',
          desc: 'Check the source and permissions, and back up important files before installing. Safe mode pauses user plugins. Changes they have already made to your data remain.'
        },
        {
          title: 'Self-hosted WebUI & PWA',
          desc: 'Host the WebUI with Node.js 24+. Only the host computer can connect by default. To install the PWA on a phone, set up HTTPS and use a supported browser.'
        }
      ]
    },

    /**
     * All apps (HomeApps.vue): ordered by collect, read, ask, organise, practise, remember, plan and extend.
     * icon maps to docs/public/apps/<icon>.svg (the app's own illustrations),
     * link is its guide chapter (in Chinese). extras are capabilities without their own grid tile
     */
    apps: {
      title: 'An app for every step, from collecting to reviewing.',
      lede: 'Open any of these study apps on its own or side by side on the Study Desktop. Each links to its guide (in Chinese).',
      items: [
        { icon: 'files', name: 'Library', desc: 'Organize textbooks, notes and recordings in folders and search indexed files.', link: '/user-guide/learning-hub' },
        { icon: 'media', name: 'Media', desc: 'Transcribe recordings, import available Bilibili subtitles and jump to cited timestamps.', link: '/user-guide/media' },
        { icon: 'textbook', name: 'Reading & Translation', desc: 'Open PDFs, Word documents and EPUBs. Translate selections, annotate or ask about a page.', link: '/user-guide/reading-translation' },
        { icon: 'browser', name: 'Browser', desc: 'Enable the browser in All Apps. Take notes beside a web page or select a chart to ask about it.', link: '/user-guide/workbench' },
        { icon: 'chat', name: 'Chat', desc: 'Ask follow-up questions about your materials and get cited answers; group, search and export chats.', link: '/user-guide/chat' },
        { icon: 'notes', name: 'Notes', desc: 'Connect notes with backlinks and a graph. Select text and press ⌘ / Ctrl + J to edit with AI.', link: '/user-guide/notes' },
        { icon: 'mindmap', name: 'Mind Map', desc: 'Switch between outline and canvas, combine branch layouts or hide topics for recall practice.', link: '/user-guide/mindmap' },
        { icon: 'exam', name: 'Exam Sets', desc: 'Turn textbooks, exams and mistakes into exam sets with AI entry, nine practice modes and auto grading.', link: '/user-guide/question-bank' },
        { icon: 'essay', name: 'Essay Review', desc: 'Scores across several criteria, inline marks, sentence-by-sentence polishing and model essays.', link: '/user-guide/essay' },
        { icon: 'taskDashboard', name: 'Anki Cards', desc: 'Make cards from PDFs, images and notes. Export an APKG file or use AnkiConnect on desktop to sync with Anki.', link: '/user-guide/anki' },
        { icon: 'flashcards', name: 'Flashcards', desc: 'Review, card making and templates in one place, with built-in FSRS-6 spaced repetition so you can review daily without installing Anki.', link: '/user-guide/flashcards' },
        { icon: 'pluginWorkshop', name: 'Plugin Workshop', desc: 'Import .dspack study packs or describe a tool to create, test and export a .dstuplugin extension.', link: '/user-guide/plugin-workshop' },
        { icon: 'todo', name: 'Todo', desc: 'Create tasks, set reminders and group work by urgency and importance.', link: '/user-guide/productivity' },
        { icon: 'pomodoro', name: 'Pomodoro', desc: 'Strict mode, ambient sounds, a floating mini timer, and charts of your focus time and trends.', link: '/user-guide/productivity' },
        { icon: 'skills', name: 'Skills', desc: 'Use 59 built-in skills on desktop, add your own or connect MCP tools.', link: '/user-guide/skills-mcp' },
        { icon: 'settings', name: 'Settings', desc: 'Choose a provider or local model, import settings and manage backups and sync.', link: '/user-guide/models' }
      ],
      more: 'Also (Chinese guides):',
      extras: [
        { name: 'Paper search', link: '/user-guide/paper-search' },
        { name: 'Deep research & memory', link: '/user-guide/research-memory' },
        { name: 'Today & weekly report', link: '/user-guide/productivity' },
        { name: 'Study Desktop', link: '/user-guide/workbench' },
        { name: 'Backup & sync', link: '/user-guide/data-sync' },
        { name: 'Android app', link: '/user-guide/mobile' },
        { name: 'Card templates', link: '/user-guide/anki' },
        { name: 'WebUI & PWA', link: '/user-guide/webui-pwa' }
      ]
    },

    privacy: {
      title: 'Data is stored on your machine by default.',
      lede: 'Choose a model, decide what to share and turn on cloud sync only if you need it.',
      items: [
        {
          title: 'Local storage',
          desc: 'No DeepStudent account is required. The app keeps files and chats on your device. With the self-hosted WebUI, the server stores your files and model credentials.'
        },
        {
          title: 'When data leaves your machine',
          desc: 'The selected model receives the content needed to answer. If you let the agent inspect a window, it also receives screenshots and control details. Hide sensitive information first.'
        },
        {
          title: 'Open source, verifiable',
          desc: 'AGPL-3.0-or-later licensed. The privacy-related implementation lives in the source and can be checked by anyone.'
        }
      ]
    },

    /** TODO: replace with real user quotes (suggested sources: GitHub Discussions, QQ group, social posts) */
    voices: {
      title: 'From the people who use it.',
      items: [
        { handle: '@TBD', text: '(real user quote to be added)' },
        { handle: '@TBD', text: '(real user quote to be added)' },
        { handle: '@TBD', text: '(real user quote to be added)' },
        { handle: '@TBD', text: '(real user quote to be added)' }
      ]
    },

    faq: {
      title: 'Frequently asked questions',
      more: 'Still have questions?',
      moreLink: 'Ask on GitHub Discussions',
      items: [
        {
          q: 'Is DeepStudent free? How do I set up AI models?',
          a: 'DeepStudent is free and open source. Choose from 15 preset providers, add an API key where required or import existing settings. Codex uses account sign-in. Ollama runs local models. Provider fees may apply.'
        },
        {
          q: 'Does my data get uploaded to the cloud?',
          a: 'You can run chat locally. Check your embedding, speech recognition and online tool settings separately. Online services receive the content they need. Cloud sync and error reporting are opt-in. Desktop update checks run at startup by default. Change this in Settings → About.'
        },
        {
          q: 'Where is my data stored?',
          a: 'macOS: ~/Library/Application Support/com.deepstudent.app/, Windows: %APPDATA%\\com.deepstudent.app\\, Linux: ~/.local/share/com.deepstudent.app/. Use Settings → Data Governance & Sync to export a backup and check what can be restored.'
        },
        {
          q: 'Which platforms are supported?',
          a: 'Installers are available for macOS (Apple Silicon / Intel), Windows, Linux and Android. On iPhone or iPad, use the self-hosted WebUI in a browser or install the PWA. Building the native iOS app requires Xcode.'
        },
        {
          q: 'Will upgrading from 0.11.x to 0.20.x lose my data?',
          a: 'Version 0.20.x reuses the existing data folder and migrates settings. Save a full, password-protected backup on another device first. Check your materials, notes and cards after upgrading before retiring old copies.'
        },
        {
          q: 'macOS says the app is damaged and cannot be opened. What now?',
          a: 'Check the download source and your Mac’s chip type. Download the matching DMG again from this site or GitHub Releases. If it still fails, send support your macOS version, the installer name and a screenshot of the warning.'
        }
      ]
    },

    cta: {
      title: 'Ready to focus on learning?',
      lede: 'Free and open source. No sign-up required. Your materials stay on your device by default.'
    }
  }
}
