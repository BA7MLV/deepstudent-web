export default {
  guideShot: {
    desktop: 'デスクトップ版',
    mobile: 'モバイル版',
    switch: '{title} · デバイスを切り替える',
    alt: '{title} · {device}の画面',
    zoom: '画像を選択すると拡大表示できます。'
  },
  nav: {
    landing: {
      docs: 'ガイド（中国語）',
      roadmap: 'ロードマップ',
      qa: 'よくある質問',
      support: 'サポート'
    },

    docPage: {
      docs: 'ガイド（中国語）',
      roadmap: 'ロードマップ',
      qa: 'QA',
      support: 'サポート'
    },
    download: 'ダウンロード',
    search: 'ガイドを検索',
    theme: '外観を切り替える',
    menu: 'メニュー',
    switchLanguage: '言語を切り替える',
    primary: 'メインナビゲーション'
  },

  links: {
    home: '/ja/',
    quickStart: '/en/start',
    download: 'https://github.com/helixnow/deep-student/releases/latest',
    support: 'https://github.com/helixnow/deep-student/discussions'
  },

  copyLine: {
    copy: 'コピー',
    copied: 'コピーしました',
    label: 'コマンドをコピー',
    failed: 'コピーできませんでした。コマンドを選択してコピーしてください。'
  },

  footer: {
    social: {
      github: 'GitHub リポジトリ',
      qq: 'QQ グループ 310134919',
      xiaohongshu: '小紅書のプロフィール',
      email: 'メール support@deepstudent.cn'
    },

    qrAlt: {
      qq: 'QQ グループ 310134919 の QR コード',
      xiaohongshu: '小紅書のプロフィールの QR コード'
    },

    qrHint: {
      qq: 'スキャンして QQ グループに参加',
      xiaohongshu: 'スキャンして小紅書をフォロー'
    },

    qrOpen: 'リンクを開く',

    copyright: 'Copyright © 2026 DeepStudent Team. All rights reserved.'
  },

  lastAuthor: {
    label: '編集者：',
    separator: '、'
  },

  appShell: {
    title: 'DeepStudent ライブデモ（中国語）',
    previewTitle: 'DeepStudent の画面プレビュー',
    previewDescription: '学習エージェントがチャットで資料を読み、マインドマップや練習問題、Anki カードを作成します。',

    posterAlt:
      '左にナビゲーションと会話一覧、右に微積分の誤答から作成した Anki カード 5 枚が表示されています。',

    waiting: 'デモは自動で読み込まれます。ここをクリックするとすぐに試せます。',
    delayed: 'デモの準備に時間がかかっています。再試行するか、下の機能紹介をご覧ください。',
    unavailable: 'デモを表示できないため、画面の画像を表示しています。',
    start: '今すぐ試す',
    retry: '再読み込み'
  },

  home: {
    stars: {
      idle: 'Star on GitHub',
      count: '{count} stars on GitHub'
    },

    hero: {
      title: '学びに集中。\nあとはおまかせ',

      titleStickers: [
        { at: '集中', kind: 'shot' },
        { at: 'おまかせ', kind: 'brand', side: 'after' }
      ],

      titleShot: 'flow-review',
      lede: ['ローカル保存を基本とする、オープンソースの AI 学習環境。', '学習エージェントがデスクトップ上の各アプリを直接操作します。'],
      download: '今すぐダウンロード',
      downloadMac: 'macOS 版を入手',
      downloadWin: 'Windows 版を入手',
      downloadLinux: 'Linux 版を入手',
      downloadAndroid: 'Android 版を入手',

      downloadOnComputer: 'パソコンでダウンロード',
      chooseDownload: 'ダウンロードするバージョンを選択',
      switchDownload: 'ダウンロードするバージョンを変更',

      downloadOptions: {
        'mac-arm': 'macOS（Apple Silicon）',
        'mac-x64': 'macOS（Intel）',
        'win-x64': 'Windows（x64）',
        'linux-appimage': 'Linux（AppImage）',
        'linux-deb': 'Linux（deb）',
        'linux-rpm': 'Linux（rpm）',
        'android-arm64': 'Android（ARM64）'
      },
      quickStart: 'はじめに（英語）',
      note: '無料・登録不要（AGPL-3.0）。設定はワンクリックで完了。CC Switch や Claude Code からの読み込みにも対応し、データは端末に保存します。'
    },

    desktop: {
      title: '学習用デスクトップに、アプリを並べて。',
      lede: '起動したら Dock からアプリを開き、自由に配置したり、プリセットで画面を分割したりできます。ステータスバーで今日の学習状況を確認し、AI の操作を緊急停止できます。学習スペースを切り替えると配置も元に戻ります。',
      more: '学習用デスクトップの詳細',
      link: '/user-guide/workbench',
      art: 'workbench',
      alt: '左に作成した Anki カード、中央に今日の複習、右に予定と AI 学習レポート、下部に Dock があるデスクトップ',

      live: {
        title: '学習用デスクトップのデモ（中国語）',
        narrow: 'ブラウザの幅が 1024 ピクセル以上なら直接操作できます。画像をクリックすると拡大します。',
        touch: 'タップで拡大し、左右にスワイプして全体を確認できます。直接操作するにはパソコンで開くか、スマートフォンではページ上部のデモをお試しください。',
        zoom: '拡大する',
        pan: '左右にスワイプして全体を表示',
        close: '拡大表示を閉じる',
        waiting: 'ここまでスクロールすると自動で読み込みます。今すぐ開始することもできます。',
        loading: 'デスクトップを開いています…',
        delayed: 'まだ準備ができていません。もう一度お試しください。',
        start: '今すぐ読み込む'
      }
    },

    agent: {
      title: 'ひとつの学習エージェントが、各アプリを操作。',
      lede: '一言頼むだけで、必要なアプリを開いてノートやマインドマップ、問題、カード、複習計画を作ります。時間のかかる作業も任せられます。',
      items: [
        {
          title: 'アプリに直接書き込む',
          desc: 'ノート、マインドマップ、問題集、暗記カード、タスク、作文、翻訳に専用ツールを用意。チャットでは操作しながら学べる解説やサンドボックスのデモも表示できます。'
        },
        {
          title: '長い作業を任せる',
          desc: '調査から整理、出題まで目標モードで複数のターンにわたって進めます。サブエージェントや Super セッション（試験運用）での並列処理、定期実行にも対応します。'
        },
        {
          title: '操作を一つずつ確認',
          desc: '実行レベルとリスクに応じて重要な操作の前に承認を求めます。緊急停止、ノートの差分確認、会話の巻き戻しも可能です。'
        },
        {
          title: '学習履歴や手元の CLI と連携',
          desc: 'Memory v2 は固定ルールと学習者プロフィールを分け、参照元を明示します。59 のスキル、15 社のモデル、MCP、.dspack 教材、プラグイン工房に対応。パソコンでは Claude Code、Codex、OpenCode なども呼び出せます。'
        }
      ]
    },

    flow: {
      close: '閉じる',
      steps: [
        {
          label: '手元の資料に沿った解説',
          title: '理解する',
          art: 'flow-think',
          alt: '学習への活用法を説明した回答に、学習履歴からの引用 2 件と AI 生成の表示がある画面',
          items: [
            {
              title: '出典をすぐに確認',
              desc: 'PDF の該当ページや音声・動画の引用箇所にワンクリックで戻れます。'
            },
            {
              title: '操作しながら学ぶ',
              desc: 'チャット内のカード、グラフ、独立したサンドボックスのデモを操作しながら、難しい内容を確かめられます。'
            },
            {
              title: '学習スペースと記憶',
              desc: '科目ごとに資料と長期記憶を分けて管理。複雑な問題では推論の強度を 5 段階で調整できます。'
            }
          ]
        },
        {
          label: '間隔を空けて繰り返し複習',
          title: '定着させる',
          art: 'flow-review',
          alt: '今日の進捗は 90%。複習 2 枚、新規 12 枚、学習中 4 枚の下に複習開始ボタンがある画面',
          items: [
            {
              title: 'FSRS-6 でカードを複習',
              desc: '複習の時期が来たカードを今日の予定に追加し、覚え具合に応じて間隔を調整します。Anki のインストールは不要です。'
            },
            {
              title: '間違えた問題を試験前に総複習',
              desc: '複数の問題集で間違えた問題を FSRS で管理し、カードやマップの苦手な箇所とまとめて複習できます。'
            },
            {
              title: 'マップで穴埋めテスト',
              desc: '作成したマップの要点を隠して腕試し。思い出せない項目はその場でカードにできます。'
            }
          ]
        }
      ]
    },

    features: {
      title: '読むところから覚えるまで、ひとつの画面で。',
      lede: 'チャット、マインドマップ、問題演習、カード作成、複習、読書をひとつに。エージェントが作ったマップや問題、カードは対応するアプリに直接保存されます。',
      tabsLabel: '機能紹介',
      more: '詳しく見る',
      prev: '前の機能',
      next: '次の機能',
      dot: '機能 {index}：{name}',

      scenes: [
        {
          tab: '資料に質問',
          title: '資料をもとにチャット',
          lead: '手元の資料を根拠に回答します。',
          desc: '画像、音声、ファイルで質問できます。回答には出典ページを表示。資料を中心にした閲覧、操作できる図やカード、複雑な問いに向けた深い推論にも対応します。',
          link: '/user-guide/chat',
          art: 'chat',
          alt: '教科書の 45、47、52 ページを引用した回答'
        },
        {
          tab: 'マインドマップ',
          title: 'マインドマップ',
          lead: '知識のつながりを整理。',
          desc: '一言で全体像を描き、チャットで修正できます。暗記モードでは要点を隠して理解度を確認できます。',
          link: '/user-guide/mindmap',
          art: 'mindmap',
          alt: 'データ並列学習から最適化、基本方式、同期コストへと枝分かれするマップ'
        },
        {
          tab: '問題演習',
          title: '問題集と演習',
          lead: '教材や試験用紙を練習問題に。',
          desc: '項目ごとに解答と解説付きの問題を作り、選んで問題集に追加。自動採点で習熟度を追跡できます。',
          link: '/user-guide/question-bank',
          art: 'quiz',
          alt: '学習項目のタグと選択肢、正解が付いた AI 作成の単一選択問題 2 問'
        },
        {
          tab: 'Anki カード作成',
          title: 'AI で Anki カードを作成',
          lead: '理解した内容をカードに。',
          desc: 'まとめて作ったカードの裏面を確認し、編集してライブラリに追加するか、Anki に同期できます。',
          link: '/user-guide/anki',
          art: 'anki',
          alt: '一問一答カードとページ表示の下に、作成済みの 5 枚と 3 段階の進捗が表示された画面'
        },
        {
          tab: 'カード複習',
          title: 'カード複習',
          lead: '複習もアプリの中で。',
          desc: 'FSRS-6 が複習時期の来たカードを今日の予定に追加。覚え具合を評価すると次回の日程が決まります。',
          link: '/user-guide/flashcards',
          art: 'review',
          alt: 'カード裏面の答えと、もう一度・難しい・普通・簡単の 4 段階の評価と複習間隔'
        },
        {
          tab: '資料を読む',
          title: '資料の閲覧と翻訳',
          lead: '原文を読みながら翻訳。',
          desc: 'PDF、Word、EPUB を開き、選択した語句の解説や翻訳を表示。ノートやカードに保存したり、原文と訳文を一文ずつ並べたりできます。',
          link: '/user-guide/reading-translation',
          art: 'reading',
          alt: '英語の原文と中国語訳を一文ずつ並べた対訳表'
        }
      ]
    },

    mobile: {
      title: 'パソコンで整理して、\nスマホで続きを。',
      lede: 'Android 版では片手で使いやすいメニューを採用。休み時間や通勤中にも質問や資料の確認、カードの複習ができます。',
      more: 'モバイル版の詳細',
      link: '/user-guide/mobile',
      frameTitle: 'DeepStudent Android 版のデモ（中国語）',
      items: [
        {
          title: '片手で開けるメニュー',
          desc: '左端からスワイプすると、上に現在のページの内容、下にアプリ一覧が表示されます。戻るボタンで一段ずつ戻れます。'
        },
        {
          title: 'ほかのアプリからも共有',
          desc: 'チャット、ライブラリ、音声・動画、タスク、スキル、カードに対応。ほかのアプリからの共有や教材の書き出しもできます。'
        },
        {
          title: '端末間の同期と iOS での利用',
          desc: 'WebDAV 同期（試験運用）、QR コードでのペアリング、暗号化バックアップでパソコンと連携。iPhone や iPad からは自分でホストした WebUI や PWA を利用できます。'
        }
      ]
    },

    media: {
      title: 'オンライン授業も講演も、\n一緒に学べる。',
      lede: '音声や動画を取り込むか、Bilibili のリンクを貼ると、時刻付きの字幕が得られます。字幕をもとに質問したり、講義ノートや問題を作ったり、該当箇所に戻ったりできます。',
      more: '音声・動画の詳細',
      link: '/user-guide/media',
      posterAlt: '授業別に並んだ Bilibili 動画と録音、字幕の状態、視聴の進捗、作成したカードと問題の数',
      items: [
        {
          title: '音声から字幕を作成',
          desc: '音声認識で時刻付きの字幕を作成。検索して文を選ぶと、その位置から再生します。既存の字幕ファイルも読み込めます。'
        },
        {
          title: 'Bilibili のリンクを貼り付け',
          desc: '字幕を取り込み、動画はダウンロードせずにアプリで再生します。任意で QR コードからログインすると、より多くの AI 字幕を利用できます。'
        },
        {
          title: '回答から該当場面へ',
          desc: '回答にある時刻を選ぶとその場面に移動します。再生に合わせて字幕が一文ずつ強調されます。'
        },
        {
          title: '講義ノートとコース管理',
          desc: '途中で理解度を確認し、字幕と重要な場面から授業記録や図解入りのノートを作成。シリーズを一括で取り込み、講座ごとに整理できます。'
        }
      ]
    },

    extend: {
      title: '欲しいツールを、\nその場でひとこと。',
      lede: 'AI プラグイン工房と自分でホストできる WebUI を搭載。科目に合わせて拡張機能を追加し、ブラウザやスマホのホーム画面から学習を続けられます。',
      more: 'AI プラグイン工房の詳細',
      link: '/user-guide/plugin-workshop',
      secondaryMore: 'WebUI と PWA の詳細',
      secondaryLink: '/user-guide/webui-pwa',
      items: [
        {
          title: 'コード不要の .dspack と AI プラグイン工房',
          desc: '.dspack で評価基準や手順を共有。工房では言葉でミニアプリや AI ツールを作り、自動ビルドと試用を経て、再起動せずに読み込めます。'
        },
        {
          title: '権限の確認とセーフモード',
          desc: '権限を一つずつ確認してから有効にします。画面でエラーが続くと自動で隔離し、セーフモードから復旧できます。'
        },
        {
          title: '自分でホストする WebUI と PWA',
          desc: 'Node.js 24 以降を入れたパソコンやサーバーで起動し、ブラウザやスマホの PWA からすべての資料にアクセスできます。'
        }
      ]
    },

    apps: {
      title: '資料集めから複習まで、\n各段階に合ったアプリを。',
      lede: 'アプリは単独でも、デスクトップに並べても使えます。選択すると使い方の説明（中国語）が開きます。',
      items: [
        { icon: 'files', name: 'ライブラリ', desc: '教材、ノート、問題、文書、音声・動画をまとめて保存し、AI 検索用の索引を自動作成します。', link: '/user-guide/learning-hub' },
        { icon: 'media', name: '音声・動画', desc: '講義や録音の文字起こし、Bilibili 字幕の取り込み、視聴中の質問、図解付きノートの作成ができます。', link: '/user-guide/media' },
        { icon: 'textbook', name: '教材リーダー', desc: 'PDF、Word、EPUB の見開き表示や注釈に対応。ページを選んで AI に質問できます。', link: '/user-guide/reading-translation' },
        { icon: 'translation', name: '翻訳', desc: '全文翻訳と段落ごとの対訳、7 分野の設定を用意。選択した箇所だけでも翻訳できます。', link: '/user-guide/reading-translation' },
        { icon: 'chat', name: 'チャット', desc: '資料に沿って何度でも質問でき、回答には出典を表示。学習スペース、検索、書き出しに対応します。', link: '/user-guide/chat' },
        { icon: 'notes', name: 'ノート', desc: '双方向リンク、タグ、数式に対応した Markdown ノート。AI と編集し、カードやマップも作れます。', link: '/user-guide/notes' },
        { icon: 'mindmap', name: 'マインドマップ', desc: '一言で知識を図に整理。アウトラインとキャンバスを切り替え、暗記モードで自分を試せます。', link: '/user-guide/mindmap' },
        { icon: 'exam', name: '問題集', desc: '教材、試験、間違えた問題を AI で取り込み、9 種類の練習方法と自動採点、解説で学べます。', link: '/user-guide/question-bank' },
        { icon: 'essay', name: '作文添削', desc: '大学入試や IELTS、大学院入試の作文を複数の観点から採点し、注釈、推敲案、模範解答を示します。', link: '/user-guide/essay' },
        { icon: 'taskDashboard', name: 'Anki カード作成', desc: 'PDF、画像、ノートからカードを作り、APKG で書き出すか Anki に同期できます。', link: '/user-guide/anki' },
        { icon: 'flashcards', name: '暗記カード', desc: '複習、作成、テンプレートを一か所に。FSRS-6 を内蔵し、Anki なしで毎日複習できます。', link: '/user-guide/flashcards' },
        { icon: 'pluginWorkshop', name: 'プラグイン工房', desc: '.dspack 教材を取り込んだり、言葉で .dstuplugin 拡張機能を作成したりできます。復元や書き出しにも対応します。', link: '/user-guide/plugin-workshop' },
        { icon: 'todo', name: 'タスク', desc: '一言で追加。4 象限での整理、サブタスク、リマインダー、定期実行に対応します。', link: '/user-guide/productivity' },
        { icon: 'pomodoro', name: 'ポモドーロ', desc: '厳格モード、環境音、最前面のミニウィンドウを用意。集中時間の推移をグラフで確認できます。', link: '/user-guide/productivity' },
        { icon: 'skills', name: 'スキル管理', desc: '内蔵の 59 スキルと自作スキルを管理。MCP で外部ツールと接続し、パソコンでは開発用 CLI と連携できます。', link: '/user-guide/skills-mcp' },
        { icon: 'settings', name: '設定', desc: '15 社のモデルやローカルモデルを設定。CC Switch、Magpie、OpenCode、Claude Code、Codex からも読み込めます。', link: '/user-guide/models' }
      ],
      more: 'その他の機能',
      extras: [
        { name: '論文検索', link: '/user-guide/paper-search' },
        { name: '詳細調査と記憶', link: '/user-guide/research-memory' },
        { name: '今日の予定と週間レポート', link: '/user-guide/productivity' },
        { name: '学習用デスクトップ', link: '/user-guide/workbench' },
        { name: 'バックアップと同期', link: '/user-guide/data-sync' },
        { name: 'Android 版', link: '/user-guide/mobile' },
        { name: 'テンプレート管理', link: '/user-guide/anki' },
        { name: 'WebUI と PWA', link: '/user-guide/webui-pwa' }
      ]
    },

    privacy: {
      title: 'データは標準で端末に保存。',
      lede: '教材は標準で端末に保存されます。AI、検索、同期は設定に応じて各サービスに接続します。',
      items: [
        {
          title: '端末に保存するもの',
          desc: '登録は不要です。資料、ノート、会話履歴は標準で端末に保存され、設定のデータ管理と同期からバックアップや移行ができます。'
        },
        {
          title: '外部に送信するもの',
          desc: 'モデル、外部検索、MCP を使うと各サービスにリクエストを送ります。クラウド同期（AES-256-GCM のエンドツーエンド暗号化に対応）や Sentry エラー報告（初期設定はオフ）は、有効にした場合に該当データを送信します。'
        },
        {
          title: 'ソースコードを公開',
          desc: 'AGPL-3.0-or-later で公開しているため、プライバシーに関わる処理を自分で確認できます。'
        }
      ]
    },

    voices: {
      title: '利用者の声',
      items: [
        { handle: '@未定', text: '（利用者のコメントを掲載予定）' },
        { handle: '@未定', text: '（利用者のコメントを掲載予定）' },
        { handle: '@未定', text: '（利用者のコメントを掲載予定）' },
        { handle: '@未定', text: '（利用者のコメントを掲載予定）' }
      ]
    },

    faq: {
      title: 'よくある質問',
      more: 'ほかにご質問がありますか？',
      moreLink: 'サポートへ',
      items: [
        {
          q: 'DeepStudent は有料ですか？ AI モデルの設定方法は？',
          a: '無料のオープンソースソフトウェア（AGPL-3.0-or-later）で、登録は不要です。初回起動時に API キーを貼ると、対応する 15 社の設定が約 1 分で完了します。CC Switch、Magpie、OpenCode、Claude Code、Codex からの読み込みや、キー不要の Ollama などにも対応します。'
        },
        {
          q: 'データはクラウドに送信されますか？',
          a: '資料は標準で端末に残ります。設定したモデル、外部検索、MCP を利用したときや、暗号化同期、エラー報告（初期設定はオフ）、更新確認を有効にしたときに通信が発生します。'
        },
        {
          q: 'データの保存先はどこですか？',
          a: 'macOS は ~/Library/Application Support/com.deepstudent.app/、Windows は %APPDATA%\\com.deepstudent.app\\、Linux は ~/.local/share/com.deepstudent.app/ です。設定のデータ管理と同期からバックアップを書き出せます。復元前には自動でスナップショットを作成します。'
        },
        {
          q: '対応プラットフォームは？',
          a: 'macOS（Apple Silicon / Intel）、Windows、Linux、Android のインストーラーを提供しています。自分でホストした WebUI や PWA も利用できます。iOS 版は Xcode でソースからビルドしてください。'
        },
        {
          q: '0.11.x から 0.20.x に更新するとデータは消えますか？',
          a: '既存の SQLite と LanceDB のデータをそのまま利用し、設定を自動移行してプラグインも保持します。大きな更新の前には設定のデータ管理と同期からバックアップを取ることをおすすめします。'
        },
        {
          q: 'macOS で「壊れているため開けません」と表示されたら？',
          a: '公証されていないアプリやアドホック署名のアプリで表示される場合があります。まず配布元とファイルを確認してください。公式サポートで対処方法を確認できます。'
        }
      ]
    },

    cta: {
      title: '学ぶことに、もっと時間を。',
      lede: '無料で使えるオープンソース。登録不要で、資料は標準でお使いの端末に保存されます。'
    }
  }
}
