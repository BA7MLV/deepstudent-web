/**
 * English copy.
 *
 * Keys mirror zh-CN.js one-to-one; anything missing here falls back to Chinese.
 * Entries carrying href / match / link / img are routing and asset data — when
 * translating, only text / title / desc / alt normally need to change.
 * Home, Quick Start (`/en/start`) and the 6-chapter English User Guide (`/en/user-guide/`)
 * are available in English; the full 21-chapter reference is in Chinese.
 * Both languages share the download page.
 *
 * House style for this page: one idea per sentence, main clause first, keep each
 * block to about two lines so it can be skimmed.
 */
import { desktopFolders } from './desktop-folders.js'

export default {
  brand: {
    title: 'Brand assets',
    archive: 'Download',
    lockup: 'Logo', mark: 'Symbol',
    black: 'Black', white: 'White',
    variant: '{asset} · {color}',
    light: 'Light', dark: 'Dark',
    colors: { paper: 'Paper', ink: 'Body text', muted: 'Secondary text', action: 'Primary button', mark: 'Logo' },
    copy: 'Copy {role} color in {theme} mode: {hex}',
    failed: 'Copy failed. Select and copy {hex} manually.'
  },
  releaseFaq: {
    question: 'Which release should I use?',
    answer: 'Use the stable version for daily study. A preview can be older than the stable version. Check the release date and back up your data before switching. Avoid opening newer data with older builds.',
    slow: 'Stable builds are available from both the mirror and GitHub. Try the other source if a download stops. Previews are available on GitHub only.'
  },
  guideShot: {
    desktop: 'Desktop',
    mobile: 'Mobile',
    switch: '{title} · Choose a device',
    alt: '{title} · {device} view',
    zoom: 'Enlarge'
  },
  changelog: {
    search: 'Search versions, dates, or changes',
    preview: 'Pre-release',
    release: 'Release notes',
    noNotes: 'No release notes were provided.',
    empty: 'No public releases yet.',
    noMatch: 'No matching releases. Try another search.',
    expand: 'Show all changes',
    collapse: 'Show less',
    pages: 'Changelog pagination',
    prev: 'Previous',
    next: 'Next',
    page: 'Page {page}',
    range: '{start}–{end} of {total} releases',
    offline: 'Offline. Loaded releases are still available.',
    fallback: 'Full history is unavailable. Showing selected releases.',
    title: 'Changelog',
    description: 'New features, improvements, and fixes in each DeepStudent release.',
    more: 'Full release notes',
    archive: 'Browse all releases',
    one: '1 change',
    count: '{count} changes'
  },
  nav: {
    repoStars: 'GitHub repository, {count} stars',
    landing: {
      features: 'Features',
      desktop: 'Study Desktop',
      changelog: 'Changelog',
      docs: 'User Guide',
      support: 'Support'
    },
    docPage: {
      changelog: 'Changelog',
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
   * have English pages. Both homepages share the Chinese download page.
   */
  links: {
    home: '/en/',
    quickStart: '/en/start',
    download: '/download',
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
    posterAlt: 'Five Anki cards made from missed calculus questions',
    delayed: 'Timed out',
    unavailable: 'Preview only',
    start: 'Try the scripted demo',
    opening: 'Loading…',
    retry: 'Retry'
  },

  home: {
    hero: {
      title: 'Study Agent Workbench',
      lede: ['Turn notes into quizzes and flashcards.', 'Open source, local first'],
      download: 'Download',
      quickStart: 'Quick start'
    },
    desktop: {
      title: 'Study Desktop',
      guide: 'Guide',
      link: '/en/user-guide/quickstart#know-your-workspace-in-30-seconds',
      art: 'workbench',
      alt: 'Chat, today’s flashcards and the calendar side by side.',
      tasks: [
        {
          icon: 'textbook', text: 'Papers', app: 'reading-translation',
          hint: 'Highlight a passage in a PDF and quote it in chat with its page number.',
          steps: [
            { title: 'Find a key passage', body: 'Look for a highlight in the PDF and read the sentences around it.' },
            { title: 'Check the source', body: 'Note the page number so you can return to the passage later.' }
          ],
          link: '/en/user-guide/quickstart#quick-scenario-2-3-minute-40-page-paper-deep-read'
        },
        {
          icon: 'media', text: 'Lectures', app: 'media',
          hint: 'Check which lectures have subtitles and pick up where you left off.',
          steps: [
            { title: 'Find a lecture', body: 'Look for a partially filled progress bar to see where you left off.' },
            { title: 'Filter by transcript', body: 'Use the transcript filter to find lectures you can review with subtitles.' }
          ],
          link: '/en/user-guide/pdf-notes-media-study-loop#_5-media-studio-lectures-subtitles-grounded-companion-q-a'
        },
        {
          icon: 'exam', text: 'Exam prep', app: 'question-bank',
          hint: 'Filter calculus questions by review status and practice the ones you missed.',
          steps: [
            { title: 'Narrow the list', body: 'Use the review filter to find questions that need another attempt.' },
            { title: 'Try one again', body: 'Pick a question you missed. Solve it again before checking the explanation.' }
          ],
          link: '/en/user-guide/quickstart#quick-scenario-1-3-minute-exam-cram-sprint'
        }
      ],
      live: {
        title: 'Live Study Desktop demo',
        left: 'Pan desktop left',
        right: 'Pan desktop right',
        close: 'Close',
        waiting: 'Select the preview to try the Study Desktop.',
        loading: 'Opening the Study Desktop…',
        delayed: 'The Study Desktop is not ready yet. You can retry.',
        try: 'Try it',
        start: 'Open Study Desktop',
        hint: 'Keep the solution in view while you review a card.',
        narrowStep: { title: 'Find Flashcards', body: 'Tap the right arrow at the top to move from chat to Flashcards.' },
        steps: [
          { title: 'Arrange the windows', body: 'Drag a title bar to place chat and flashcards side by side.' },
          { title: 'Test yourself', body: 'Start a review in Flashcards. Recall the answer before flipping the card.' },
          { title: 'Retrace the steps', body: 'Switch back to chat and scroll up to revisit the reasoning.' }
        ]
      }
    },

    preview: {
      label: 'Preview',
      ready: 'Interactive',
      hide: 'Hide instructions',
      show: 'Show instructions',
      guide: 'Open guide',
      close: 'Close preview',
      failed: 'Preview unavailable. Open guide',
      unavailable: 'The demo couldn’t load.'
    },
    features: {
      title: 'Study tools',
      preview: 'Preview {title}',
      scenes: [
        {
          tab: 'Cited Q&A',
          caption: 'Jump from a citation to the source.',
          app: 'chat',
          hint: 'Blue page references show where to check each claim in the textbook.',
          steps: [
            { title: 'Find a claim', body: 'Read the answer about data parallelism and look for a blue page number.' },
            { title: 'Follow the citation', body: 'Select the page number and check whether the answer left out any conditions.' }
          ],
          link: '/en/user-guide/chat-and-memory-v2#keep-the-source-beside-chat',
          art: 'chat',
          alt: 'Click a page citation in an answer to check the textbook.'
        },
        {
          tab: 'Mind maps',
          caption: 'Hide a branch and test your recall.',
          app: 'mindmap',
          hint: 'List the properties of eigenvalues from memory, then check them against the map.',
          steps: [
            { title: 'Test your recall', body: 'Before reading the branches, recall what the sum and product of the eigenvalues equal.' },
            { title: 'Check the map', body: 'Pan and zoom in on the properties branch to compare it with your answer.' }
          ],
          link: '/en/user-guide/pdf-notes-media-study-loop#_3-mind-maps-10-000-node-canvas-fishbone-hybrid-layouts-active-recall',
          art: 'mindmap',
          alt: 'A map of data-parallel training. Hide branches to test yourself.'
        },
        {
          tab: 'AI quizzes',
          caption: 'Turn study material into practice questions.',
          app: 'question-bank',
          icon: 'exam',
          hint: 'Open a question set to practise with the questions you generated.',
          steps: [
            { title: 'Pick a set', body: 'Open a question set and check which topics it covers.' },
            { title: 'Try a question', body: 'Work out an answer, then compare it with the explanation.' }
          ],
          link: '/en/user-guide/flashcards-exams-fsrs#_5-question-sets-and-ai-generated-questions',
          art: 'quiz',
          alt: 'AI-generated practice questions grouped by type.'
        },
        {
          tab: 'Anki cards',
          caption: 'Make flashcards from notes or PDFs.',
          app: 'anki',
          icon: 'taskDashboard',
          hint: 'Check how many cards each source produced before exporting a deck.',
          steps: [
            { title: 'Find a task', body: 'Look for the source document in the list of card creation tasks.' },
            { title: 'Check the result', body: 'Compare the task status and card count with the material you wanted to cover.' }
          ],
          link: '/en/user-guide/flashcards-exams-fsrs#_4-anki-apkg-compatibility-ankiconnect-v6',
          art: 'anki',
          alt: 'Three generated Anki cards showing questions and answers.'
        },
        {
          tab: 'Spaced review',
          caption: 'Rate your recall to plan the next review.',
          app: 'flashcards',
          hint: 'Start a review. Flip a card and rate your recall to schedule the next review.',
          steps: [
            { title: 'Start a review', body: 'Start reviewing and answer the first question from memory.' },
            { title: 'Flip the card', body: 'Compare your answer with the back of the card.' },
            { title: 'Rate your recall', body: 'Choose how hard it was to remember, then move on to the next card.' }
          ],
          link: '/en/user-guide/flashcards-exams-fsrs#review-today-s-cards',
          art: 'review',
          alt: 'Rate each flashcard to schedule its next review.'
        },
        {
          tab: 'Translation',
          caption: 'Read a translation beside the original.',
          app: 'reading-translation',
          icon: 'translation',
          hint: 'Read a passage in context before choosing a translation for a technical term.',
          steps: [
            { title: 'Find a passage', body: 'Look for a highlighted sentence in the PDF.' },
            { title: 'Check the context', body: 'Read the surrounding sentences and decide which meaning fits the term.' }
          ],
          link: '/en/user-guide/pdf-notes-media-study-loop',
          art: 'reading',
          alt: 'English source text paired with its Chinese translation.'
        }
      ]
    },

    faq: {
      title: 'Frequently asked questions',
      more: 'Still have questions?',
      moreLink: 'Ask on GitHub Discussions',
      items: [
        {
          q: 'Is DeepStudent free? How do I set up AI models?',
          a: 'DeepStudent is free and open source. No sign-up is required. Choose from 15 preset providers, add an API key where required or import existing settings. Codex uses account sign-in. Ollama runs local models. Provider fees may apply.',
          label: 'Connect a model',
          link: '/en/start#connect-a-model-for-ai-features'
        },
        {
          q: 'Does my data get uploaded to the cloud?',
          a: 'You can run chat locally. Check your embedding, OCR, speech recognition and online tool settings separately. Online services receive the content they need. Cloud sync and error reporting are opt-in. Desktop update checks run at startup by default. Change this in Settings → About.',
          label: 'See what you share',
          link: '/en/start#know-what-you-share'
        },
        {
          q: 'Where is my data stored?',
          a: 'The desktop app stores study materials on your computer by default. With self-hosted WebUI, they stay on the computer running the service. Use Settings → Data Governance & Sync to export a backup and check what you can restore.',
          folders: desktopFolders,
          label: 'Learn about local backups',
          link: '/en/user-guide/sync-backup-mobile-webui'
        },
        {
          q: 'Which platforms are supported?',
          a: 'Installers are available for macOS (Apple Silicon or Intel), Windows, Linux and Android. On iPhone or iPad, use the self-hosted WebUI in a browser or install the PWA. Building the native iOS app requires Xcode.',
          label: 'Compare installation options',
          link: '/en/start#install-and-open-deepstudent'
        },
        {
          q: 'Will upgrading from 0.11.x to 0.20.x lose my data?',
          a: 'Version 0.20.x reuses the existing data folder and migrates settings. Save a full, password-protected backup on another device first. Check your materials, notes and flashcards after upgrading before retiring old copies.',
          label: 'Back up and restore your data',
          link: '/en/user-guide/sync-backup-mobile-webui#_1-local-backups-automatic-pre-restore-safety-snapshots'
        },
        {
          q: 'macOS says the app is damaged and cannot be opened. What now?',
          a: 'Check the download source and your Mac’s chip type. Download the matching DMG again from this site or GitHub Releases. If it still fails, stop installing and send support your macOS version, the installer name and a screenshot of the warning.',
          label: 'Choose the right Mac installer',
          link: '/en/start#install-and-open-deepstudent'
        }
      ]
    }
  }
}

// 仅由可选的应用目录和流程组件导入，首页无需下载。
export const catalog = {
  home: {
    flow: {
      close: 'Close',
      steps: [
        {
          label: 'Think it through',
          statement: 'Trace an answer back to your notes.',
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
          label: 'Make it stick',
          statement: 'Turn understanding into scheduled review.',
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
    }
  }
}
