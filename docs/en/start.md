---
title: Quick Start
description: Install DeepStudent, open your first document, ask a question with page citations and turn the answer into a review card.
---

# Quick Start

> Start with one PDF from a course you’re taking. By the end you’ll have a note or flashcard you can check against the original page.

The [current release](https://github.com/helixnow/deep-student/releases/latest) is **v0.20.27**. The screenshots show the **v0.20.27 development preview**. Steps recorded before release are marked below.

## Install and open DeepStudent

Choose your package from [GitHub Releases](https://github.com/helixnow/deep-student/releases/latest) or the [download page with mirror links](/download).

| Platform | What to use |
|---|---|
| macOS | The `.dmg` for Apple silicon or Intel, depending on your Mac |
| Windows | The x64 `.exe` installer |
| Linux | The x86-64 AppImage or Debian package |
| Android | The ARM64 `.apk` |
| Browser, iPhone or iPad | [Self-hosted WebUI or PWA](/en/user-guide/sync-backup-mobile-webui) running on a computer or server with Node.js 24 or later |

If your operating system reports a damaged package or cannot verify the installer, check the download source and download it again from the release page. If verification still fails, stop installation and [report the issue](https://github.com/helixnow/deep-student/issues).

When the agreement appears, review the User Agreement, Privacy Policy and Content Usage Guidelines. If you agree, check the box and choose **Agree & Continue**.

On the welcome screen, choose your language and select **Import your study materials**. Choose **Get started** to open the Library. You can also start with Chat or Flashcards. Reading and taking notes work without a DeepStudent account or a model.

![Welcome screen with the language selector, AI setup and study tasks](/img/guide/start-welcome-setup-en.webp)

## Open a document

Drag a PDF into **Library** or use the file picker. Open the file, find a passage you want to understand and select the text. Choose a highlight color or add a note. For a scan without selectable text, use OCR or select a region of the page.

![Study Desktop with Chat and Flashcards open side by side](/img/guide/study-desktop-hero-en.webp)

On Study Desktop, open **All Apps** from the Dock or the magnifying glass in the status bar. You can also press `⌘K` on macOS or `Ctrl+K` on Windows and Linux. Search for a file, app or conversation. Use the top bar to switch layouts.

- **Split Read** puts your source beside a mind map.
- **Read & Note** puts Notes beside Chat.
- **Practice** pairs exercises or flashcards with a review of your mistakes.
- **Freeform** lets you place windows yourself.

For a webpage, choose **All Apps → Browser** and select **Enable Study Browser** if prompted. WebUI needs a managed remote browser for this feature. On a phone, open the drawer to switch between conversations and apps.

## Connect a model for AI features

If you already connected a model on the welcome screen, skip ahead. Otherwise open **Settings → Model Service**, or choose **Configure AI Model** in Chat. On a narrow screen you may see only a key icon. DeepStudent includes 15 preset providers. Each provider sets its own account requirements and fees.

| What you have | How to connect |
|---|---|
| A provider API key | Under **Connect an AI Service**, select **Paste Key**. Check the provider, choose it if prompted, then select **Connect & Set Up**. |
| Settings from CC Switch, Magpie, OpenCode, Claude Code or Codex | Choose **Import Tools**. On desktop, scan this computer or select a configuration file. WebUI accepts text configurations. On Android, paste configuration text or a `ccswitch://` link. Verify the service address before importing. |
| A ChatGPT account with Codex access | Select **Codex** and follow the sign-in prompt. |
| A local model server | Choose **Add Provider**, select Ollama or a compatible adapter and enter the server address. Choose **No API key required** only when the server permits it. |

![Model Service settings showing provider selection and connection options](/img/guide/models-providers-en.webp)

Check **Settings → Model Assignment** to see which model handles chat, OCR, speech recognition and embeddings. A local chat model does not change the other assignments. You can search indexed text by keyword without an embedding model.

## Ask a question and check the answer

1. In the PDF reader, select the passage and choose **Add to chat**. Check that the excerpt and page number appear in the message box. For a full paper, use **+** in Chat to attach the document from **Library**. On a wide screen, open the attachment preview and choose **Read alongside chat** to adjust the layout.
2. Ask *“What assumption does the author make in the first example? Cite the page and quote the relevant sentence.”*
3. Open the citation and check the passage. If the answer misses a detail, select a narrower passage or use **Ask about a region** on the figure.
4. Ask *“Make three question-and-answer cards from this passage. Include the source.”* Click a card to flip it, check the answer and review the save status. If needed, open **More card actions → Add to card library**. Open **Flashcards → Library** to find the cards. Use **Add to review** for cards you want to schedule.

**v0.20.27 development preview.** In the PDF reader, use **Show matching passages** to compare search hits. In conversation history, choose **Content** and select a matching message to return to it. Desktop setup shows model options first. On Android, study tasks appear first.

## Know what you share

The desktop app stores study data on your device by default and checks for updates at startup. With self-hosted WebUI, the server holds your library and model credentials. Keep the server’s sign-in URL private. Its token can be reused while valid.

Model requests can include attached text, images and document excerpts. OCR, embeddings, web search, external tools and cloud sync can contact separate services. **Check speech recognition before importing audio.** A short recording without subtitles can start transcription automatically. A remote service may receive the recording and charge for processing. [Check which files qualify](/en/user-guide/pdf-notes-media-study-loop).

On supported macOS and Windows builds, **+ → Computer use** can share a selected window with a model. Hide sensitive details first. The provider receives screenshots and accessible control text. Choose **Share view only** to start and **Stop sharing** when you finish. Closing the panel leaves sharing active. See the [window-sharing walkthrough](/en/user-guide/quickstart) for permissions and takeover controls.

Before switching devices, open **Settings → Data & Sync → Backup → Export Backup**. Leave **Use tiered backup** off, include all data and attachments, and set a backup password. Check that the result supports a full restore and keep it off the device. The v0.20.26 scheduled ZIP is unencrypted and cannot restore a device. See [Backups and sync](/en/user-guide/sync-backup-mobile-webui).

## Where to go next

- [Three short workflows for exams, reading and recovery](/en/user-guide/quickstart)
- [Chat, study spaces and memory](/en/user-guide/chat-and-memory-v2)
- [PDFs, notes, mind maps, web research and lectures](/en/user-guide/pdf-notes-media-study-loop)
- [Flashcards, exam practice and Anki](/en/user-guide/flashcards-exams-fsrs)
- [Study packs, plugins and Safe Mode](/en/user-guide/plugins-v2-and-safe-mode)
- [Android, WebUI and PWA access](/en/user-guide/sync-backup-mobile-webui)

See the [English guide index](/en/user-guide/) or the [full 21-chapter guide in Simplified Chinese](/user-guide/). Ask a question in [GitHub Discussions](https://github.com/helixnow/deep-student/discussions).
