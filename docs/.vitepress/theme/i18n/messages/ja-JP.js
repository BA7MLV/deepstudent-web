import { desktopFolders } from './desktop-folders.js'

export default {
  brand: {
    title: 'ブランド素材',
    archive: 'ダウンロード',
    lockup: '横組みロゴ', mark: 'シンボル',
    black: '黒', white: '白',
    variant: '{asset}・{color}',
    light: 'ライト', dark: 'ダーク',
    colors: { paper: '背景', ink: '本文', muted: '補足テキスト', action: '主要ボタン', mark: 'ロゴ' },
    copy: '{theme}モードの{role}の色 {hex} をコピー',
    failed: 'コピーできませんでした。{hex} を手動でコピーしてください。'
  },
  releaseFaq: {
    question: '安定版とテスト版の違いは？',
    answer: '普段の学習には安定版がおすすめです。新機能を試せるテスト版は、安定版より古い場合があります。切り替える前にバージョンと公開日を確認し、完全バックアップを作成してください。新しいデータを古い版で開かないでください。',
    slow: '安定版は中国国内のミラーと GitHub から同じファイルを入手できます。中断したら別の配布元をお試しください。テスト版は GitHub のみで配布しています。'
  },
  guideShot: {
    desktop: 'デスクトップ版',
    mobile: 'モバイル版',
    switch: '{title} · 端末を切り替える',
    alt: '{title} · {device}の画面',
    zoom: '拡大表示'
  },
  changelog: {
    search: 'バージョン、日付、更新内容で検索',
    preview: 'プレリリース',
    release: 'アップデート',
    noNotes: 'このバージョンにはリリースノートがありません。',
    empty: '公開済みのバージョンはありません。',
    noMatch: '該当するバージョンがありません。別のキーワードをお試しください。',
    expand: 'すべて表示',
    collapse: '折りたたむ',
    pages: '更新履歴のページ切り替え',
    prev: '前へ',
    next: '次へ',
    page: '{page} ページ目',
    range: '全 {total} 件中 {start}～{end} 件',
    offline: 'オフラインです。読み込み済みの履歴を表示しています。',
    fallback: '全履歴を取得できないため、主なリリースを表示しています。',
    title: '更新履歴',
    description: 'DeepStudent の新機能、改善点、不具合の修正をバージョン別に紹介します。',
    more: 'リリースノート全文',
    archive: 'すべてのバージョンを見る',
    one: '更新 1 件',
    count: '更新 {count} 件'
  },
  nav: {
    repoStars: 'GitHub リポジトリ、スター {count} 件',
    landing: {
      features: '機能',
      desktop: '学習デスクトップ',
      changelog: '更新履歴',
      docs: 'ドキュメント',
      support: 'サポート'
    },
    docPage: {
      changelog: '更新履歴',
      docs: 'ドキュメント',
      roadmap: 'ロードマップ',
      qa: 'QA',
      support: 'サポート'
    },
    download: 'ダウンロード',
    search: 'ドキュメントを検索',
    theme: '外観を切り替える',
    menu: 'メニュー',
    switchLanguage: '言語を切り替える',
    primary: 'メインナビゲーション'
  },

  links: {
    home: '/ja/',
    quickStart: '/start',
    download: '/download',
    support: '/support'
  },

  copyLine: {
    copy: 'コピー',
    copied: 'コピーしました',
    label: 'コマンドをコピー',
    failed: 'コピーできませんでした。コマンドを選択して手動でコピーしてください。'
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
    title: 'DeepStudent 体験デモ',
    posterAlt: '微積分の誤答から作成した Anki カード 5 枚',
    delayed: '読み込みがタイムアウトしました',
    unavailable: 'プレビューのみ',
    start: 'デモを試す（回答は固定）',
    opening: '読み込み中…',
    retry: '再試行'
  },

  home: {
    hero: {
      title: '学習 AI ワークスペース',
      lede: ['講義資料からノート、演習問題、暗記カードを作成。', 'オープンソースで、端末内の保存を優先'],
      download: 'ダウンロード',
      quickStart: 'はじめ方'
    },
    desktop: {
      title: '学習デスクトップ',
      guide: 'ガイド',
      link: '/user-guide/workbench',
      art: 'workbench',
      alt: '解説チャット、今日の暗記カード、予定を並べた学習デスクトップ。',
      tasks: [
        {
          icon: 'textbook', text: '論文を精読', app: 'reading-translation',
          hint: 'PDF の重要な文をマークすると、チャットに引用したときにページ番号が残ります。',
          steps: [
            { title: '重要な文を探す', body: 'PDF のハイライト部分とその前後を読んでみましょう。' },
            { title: '出典を確認', body: '原文に戻れるよう、ページ番号を控えておきます。' }
          ],
          link: '/start#_3-分钟精读-40-页论文'
        },
        {
          icon: 'media', text: '動画で学ぶ', app: 'media',
          hint: '字幕の有無と再生位置がわかるので、前回の続きから学べます。',
          steps: [
            { title: '視聴途中の講義を探す', body: '進捗を見て、前回中断した回を探します。' },
            { title: '字幕付きの講義に絞る', body: '「已转写」を選ぶと、字幕で復習できる講義がわかります。' }
          ],
          link: '/user-guide/media'
        },
        {
          icon: 'exam', text: '試験直前の復習', app: 'question-bank',
          hint: '復習が必要な微積分の問題に絞り、苦手なところから練習します。',
          steps: [
            { title: '範囲を絞る', body: 'フィルターで「待复习」を選び、解き直す問題を確認します。' },
            { title: 'もう一度解く', body: '間違えた問題を一つ選び、計算し直してから解説と照らし合わせます。' }
          ],
          link: '/start#_3-分钟考前冲刺'
        }
      ],
      live: {
        title: '学習デスクトップのデモ',
        left: '左側を見る',
        right: '右側を見る',
        close: '学習デスクトップを閉じる',
        waiting: 'プレビューを開いて学習デスクトップを試せます。',
        loading: '学習デスクトップを開いています…',
        delayed: 'まだ準備ができていません。もう一度お試しください。',
        try: '試す',
        start: '学習デスクトップを開く',
        hint: '解き方を確認しながら、暗記カードで理解度を確かめましょう。',
        narrowStep: { title: '暗記カードを探す', body: '上部の右矢印で、チャットの隣にあるカードの画面に移動します。' },
        steps: [
          { title: 'ウィンドウを並べる', body: '上端をドラッグして解説とカードを横に並べます。' },
          { title: '一問答えてみる', body: '「开始复习」を押し、答えを考えてからカードをめくります。' },
          { title: '解き方を振り返る', body: '思い出せないときはチャットに戻り、上にスクロールして式の導出を確認します。' }
        ]
      }
    },

    preview: {
      label: 'プレビュー',
      ready: '操作できます',
      hide: '操作手順を隠す',
      show: '操作手順を表示',
      guide: 'ガイドを読む',
      close: 'プレビューを閉じる',
      failed: 'プレビューを開けません。ガイドを見る',
      unavailable: 'デモの準備中です'
    },
    features: {
      title: '学習ツール',
      preview: '{title}をプレビュー',
      scenes: [
        {
          tab: '出典の確認',
          caption: '回答のページ番号を押すと教材の該当箇所に戻れます。',
          app: 'chat',
          hint: '青いページ番号から、回答の根拠を一つずつ確認できます。',
          steps: [
            { title: '回答を読む', body: 'データ並列処理の説明を探し、文末の青いページ番号に注目します。' },
            { title: '教材に戻る', body: '番号を押し、原文にある条件が回答から抜けていないか確認します。' }
          ],
          link: '/user-guide/chat',
          art: 'chat',
          alt: '教材の該当ページへのリンクが付いた回答。'
        },
        {
          tab: 'マップで自習',
          caption: '枝を隠して、内容を思い出してみましょう。',
          app: 'mindmap',
          hint: '固有値の性質を書き出し、マップで抜けがないか確認します。',
          steps: [
            { title: '記憶を頼りに答える', body: '枝を見ずに、固有値の和と積がそれぞれ何に等しいか考えます。' },
            { title: 'マップで答え合わせ', body: 'キャンバスを動かし、「重要性质」の枝を拡大して確認します。' }
          ],
          link: '/user-guide/mindmap',
          art: 'mindmap',
          alt: '枝を隠して復習できるデータ並列学習のマインドマップ。'
        },
        {
          tab: '問題作成',
          caption: '教材やノートから練習問題を作成できます。',
          app: 'question-bank',
          icon: 'exam',
          hint: '作った問題は問題集に保存して、いつでも解き直せます。',
          steps: [
            { title: '問題集を選ぶ', body: '問題集を開いて出題範囲を確認します。' },
            { title: '一問解いてみる', body: '自分で解いてから、解説と考え方を比べます。' }
          ],
          link: '/user-guide/question-bank',
          art: 'quiz',
          alt: 'AI が作成した問題を形式別に並べた画面。'
        },
        {
          tab: 'Anki カード作成',
          caption: 'ノートや PDF を一問一答カードに。',
          app: 'anki',
          icon: 'taskDashboard',
          hint: '資料ごとに作成の進み具合とカードの枚数を確認できます。',
          steps: [
            { title: '作成タスクを探す', body: '一覧から資料名で目的のタスクを探します。' },
            { title: '結果を確認', body: '進捗と枚数を見て、復習したい内容がそろっているか確かめます。' }
          ],
          link: '/user-guide/anki',
          art: 'anki',
          alt: '資料から作成した Anki カード 3 枚。'
        },
        {
          tab: '間隔反復',
          caption: 'カードの評価に応じて次の復習日が決まります。',
          app: 'flashcards',
          hint: 'カードをめくって覚え具合を評価すると、次の復習が予定に入ります。',
          steps: [
            { title: '復習を始める', body: '「开始复习」を押し、頭の中で答えを考えます。' },
            { title: 'カードをめくる', body: '答えを見て、どこまで覚えていたか確認します。' },
            { title: '自己評価する', body: '思い出しやすさに合わせて評価し、次のカードに進みます。' }
          ],
          link: '/user-guide/flashcards',
          art: 'review',
          alt: '覚え具合を評価して次回の復習日を決める画面。'
        },
        {
          tab: '対訳で読む',
          caption: '原文と訳文を段落ごとに読み比べます。',
          app: 'reading-translation',
          icon: 'translation',
          hint: '専門用語を訳すときは、リーダーで文脈を確認しましょう。',
          steps: [
            { title: '原文を探す', body: 'PDF のハイライトされた文を探します。' },
            { title: '文脈を確認', body: '前後の文を読んで、段落の意味に合う訳を選びます。' }
          ],
          link: '/user-guide/reading-translation',
          art: 'reading',
          alt: '英語の原文と中国語訳を段落ごとに並べた画面。'
        }
      ]
    },

    faq: {
      title: 'よくある質問',
      more: 'ほかにご質問がありますか？',
      moreLink: 'サポートへ',
      items: [
        {
          q: '利用料金は？ AI モデルの設定方法は？',
          a: 'DeepStudent は無料のオープンソースソフトで、登録は不要です。15 社のモデル提供元に対応し、API キーを入力するか既存の設定を読み込めます。Codex はアカウント認証、Ollama はローカルモデルに対応しています。外部サービスには料金がかかる場合があります。',
          label: 'モデルの設定手順',
          link: '/user-guide/models'
        },
        {
          q: 'データはクラウドに送信されますか？',
          a: 'ローカルモデルなら端末内で会話を処理できます。埋め込み、文字認識、音声認識、ネット検索は個別に設定をご確認ください。外部サービスには処理に必要な内容が送信されます。クラウド同期とエラー報告は任意です。デスクトップ版の起動時の更新確認は設定の「概要」で変更できます。',
          label: 'データとプライバシー',
          link: '/A-Q#数据与隐私'
        },
        {
          q: 'データの保存先は？',
          a: 'デスクトップ版では標準で端末内に保存します。自分でホストする WebUI ではサーバーを動かすパソコンに保存します。設定のデータ管理と同期からバックアップを作成し、復元できる範囲をご確認ください。',
          folders: desktopFolders,
          label: '保存先の詳細',
          link: '/A-Q#我的数据保存在哪里'
        },
        {
          q: '対応端末は？',
          a: 'macOS（Apple Silicon / Intel）、Windows、Linux、Android 向けに配布しています。iPhone と iPad では自分でホストする WebUI をブラウザで開くか、PWA をインストールできます。iOS ネイティブ版は Xcode でのビルドが必要です。',
          label: '端末別のインストール方法',
          link: '/start#第-0-步-安装并首次打开'
        },
        {
          q: '0.11.x から 0.20.x に更新するとデータは消えますか？',
          a: '0.20.x は既存のデータフォルダーを引き継ぎ、設定を移行します。更新前にパスワード付きの完全バックアップを別の端末に保存してください。古いコピーを削除する前に、資料、ノート、カードを確認しましょう。',
          label: 'バックアップと復元の手順',
          link: '/user-guide/data-sync#核心操作-本地备份与安全恢复'
        },
        {
          q: 'Mac で「壊れているため開けません」と表示されたら？',
          a: '配布元と Mac のチップを確認し、公式サイトか GitHub Releases から対応する DMG を再度入手してください。開けない場合はインストールを中止し、OS のバージョン、ファイル名、警告画面の画像をサポートにお送りください。',
          label: 'この Mac に合うファイルを選ぶ',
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
      close: '閉じる',
      steps: [
        {
          label: '理解する',
          statement: '手元の資料をもとに、疑問をじっくり解説。',
          art: 'flow-think',
          alt: '学習履歴を 2 件引用し、AI 生成と明記した回答画面。',
          items: [
            {
              title: '出典をすぐ確認',
              desc: 'PDF のページ番号や動画・音声のタイムスタンプから元の箇所に戻れます。'
            },
            {
              title: '操作しながら学ぶ',
              desc: 'チャット内のカードやグラフ、独立した環境で動くデモを操作しながら理解を深めます。'
            },
            {
              title: '学習スペースとメモリ',
              desc: '科目ごとに資料を整理し、回答に使われた記憶を確認できます。古い情報は編集や削除が可能です。'
            }
          ]
        },
        {
          label: '定着させる',
          statement: '理解した内容を、適切なタイミングで復習。',
          art: 'flow-review',
          alt: '今日の進捗と新規・学習中のカードを表示する復習画面。',
          items: [
            {
              title: 'FSRS-6 で復習',
              desc: '期限が来たカードが今日の予定に入り、覚え具合に応じて間隔が変わります。Anki は不要です。'
            },
            {
              title: '誤答と直前対策',
              desc: '複数の問題集の誤答を FSRS で管理し、試験前にカードやマップの苦手な箇所とまとめて復習できます。'
            },
            {
              title: 'マップで穴埋め',
              desc: '要点を隠して自分でテスト。覚えにくい項目はその場でカードにできます。'
            }
          ]
        }
      ]
    },

    apps: {
      title: '資料集めから復習まで、\n目的に合わせて選べるアプリ。',
      lede: '各アプリは単独でも、学習デスクトップに並べても使えます。選択すると使い方が開きます。',
      items: [
        { icon: 'files', name: 'ライブラリ', desc: '教材、ノート、動画、音声をフォルダーで整理し、索引を作成した資料を検索できます。', link: '/user-guide/learning-hub' },
        { icon: 'media', name: '動画・音声', desc: '録音の文字起こしや Bilibili の字幕の取り込みに対応。質問したり、時間を指定して聞き直したりできます。', link: '/user-guide/media' },
        { icon: 'textbook', name: '読書と翻訳', desc: 'PDF、Word、EPUB で選択した語句を翻訳し、注釈を付けたりページについて質問したりできます。', link: '/user-guide/reading-translation' },
        { icon: 'browser', name: 'ブラウザ', desc: 'アプリ一覧から有効にすると、ウェブを見ながらメモを取り、図を囲んで質問できます。', link: '/user-guide/workbench' },
        { icon: 'chat', name: 'チャット', desc: '資料について続けて質問し、出典を確認できます。学習スペース、検索、書き出しにも対応。', link: '/user-guide/chat' },
        { icon: 'notes', name: 'ノート', desc: '双方向リンクとグラフでノートを整理。文章を選択し ⌘ / Ctrl + J で AI に修正を依頼できます。', link: '/user-guide/notes' },
        { icon: 'mindmap', name: 'マインドマップ', desc: 'アウトラインとキャンバスで整理。特性要因図、混合レイアウト、穴埋めに対応。', link: '/user-guide/mindmap' },
        { icon: 'exam', name: '問題集', desc: '教材や試験、誤答を AI で問題集に変換。9 種類の練習モードと自動採点、解説を利用できます。', link: '/user-guide/question-bank' },
        { icon: 'essay', name: '作文添削', desc: '大学入試や IELTS、大学院入試の作文を多角的に採点。原文へのコメント、文ごとの推敲、模範解答を確認できます。', link: '/user-guide/essay' },
        { icon: 'taskDashboard', name: 'Anki カード作成', desc: 'PDF、画像、ノートからカードを作成し、APKG に書き出せます。デスクトップでは AnkiConnect で Anki と同期できます。', link: '/user-guide/anki' },
        { icon: 'flashcards', name: '暗記カード', desc: '作成、テンプレート、復習をまとめて管理。FSRS-6 を内蔵し、Anki がなくても毎日復習できます。', link: '/user-guide/flashcards' },
        { icon: 'pluginWorkshop', name: 'プラグイン工房', desc: '.dspack を読み込むか、希望を伝えて試用・書き出し可能な .dstuplugin を作成できます。', link: '/user-guide/plugin-workshop' },
        { icon: 'todo', name: 'タスク', desc: '一文で追加でき、四象限、サブタスク、リマインダー、定期実行に対応。', link: '/user-guide/productivity' },
        { icon: 'pomodoro', name: 'ポモドーロ', desc: '集中モード、環境音、最前面表示に対応。集中時間の推移をグラフで確認できます。', link: '/user-guide/productivity' },
        { icon: 'skills', name: 'スキル管理', desc: 'デスクトップ版には 59 個のスキルを搭載。独自のスキルや MCP ツールも追加できます。', link: '/user-guide/skills-mcp' },
        { icon: 'settings', name: '設定', desc: 'モデル提供元やローカルモデルを選び、既存の設定を読み込み、バックアップと同期を管理できます。', link: '/user-guide/models' }
      ],
      more: 'その他：',
      extras: [
        { name: '論文検索', link: '/user-guide/paper-search' },
        { name: '詳細調査とメモリ', link: '/user-guide/research-memory' },
        { name: '今日の予定と学習週報', link: '/user-guide/productivity' },
        { name: '学習デスクトップ', link: '/user-guide/workbench' },
        { name: 'バックアップと同期', link: '/user-guide/data-sync' },
        { name: 'Android 版', link: '/user-guide/mobile' },
        { name: 'テンプレート管理', link: '/user-guide/anki' },
        { name: 'WebUI と PWA', link: '/user-guide/webui-pwa' }
      ]
    }
  }
}
