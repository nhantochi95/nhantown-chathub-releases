<p align="center">
  <img src="assets/banner.png" alt="ChatHub — all your chats and AI assistants in one window" width="100%">
</p>

<p align="center">
  <b>English</b> · <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="https://github.com/nhantochi95/nhantown-chathub-releases/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/nhantochi95/nhantown-chathub-releases?style=flat-square&label=latest&color=1a73e8"></a>
  <img alt="Platforms" src="https://img.shields.io/badge/platform-Windows%2010%2F11%20%C2%B7%20macOS%2014%2B-1a73e8?style=flat-square">
  <a href="https://github.com/nhantochi95/nhantown-chathub-releases/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/nhantochi95/nhantown-chathub-releases/total?style=flat-square&color=22b8ff"></a>
</p>

<p align="center">
  <a href="https://github.com/nhantochi95/nhantown-chathub-releases/releases/latest"><img alt="Download for Windows" src="https://img.shields.io/badge/Download-Windows%20(.msi)-0b4fd6?style=for-the-badge&logo=windows&logoColor=white"></a>
  &nbsp;
  <a href="https://github.com/nhantochi95/nhantown-chathub-releases/releases/download/v0.1.1/ChatHub_0.1.1_universal.dmg"><img alt="Download for macOS" src="https://img.shields.io/badge/Download-macOS%20(.dmg)-111111?style=for-the-badge&logo=apple&logoColor=white"></a>
</p>

ChatHub puts Zalo, Messenger, Telegram, WhatsApp, Gmail, Slack, ChatGPT, Claude, Gemini and more into one desktop window. Each account runs in its own isolated profile, so you can keep several accounts of the same service signed in at once. Everything stays on your computer: there is no ChatHub server in the middle.

<p align="center">
  <img src="assets/services.png" alt="Supported services" width="92%">
</p>

## Watch the video

<p align="center">
  <a href="https://nhantochi95.github.io/nhantown-chathub-releases/#video"><img src="assets/promo-thumb.jpg" alt="Watch the 37-second ChatHub video: easy, fast, private" width="88%"></a>
</p>
<p align="center"><sub>Click to play, or <a href="assets/promo.mp4">open the MP4</a>.</sub></p>

## See it in action

<p align="center">
  <img src="assets/demo.webp" alt="Adding ChatGPT, Gemini and Claude, switching accounts and changing the language" width="88%">
</p>

## Screenshots

<p align="center">
  <img src="assets/screenshot-welcome.png" alt="Welcome screen" width="88%">
</p>

| Add an account | Settings |
|---|---|
| <img src="assets/screenshot-add-account.png" alt="Add account panel"> | <img src="assets/screenshot-settings.png" alt="Settings"> |

## Features

- **30+ services, ready to add:** chat (Zalo, Messenger, Telegram, WhatsApp, Discord, Instagram), AI (ChatGPT, Claude, Gemini, Copilot, Perplexity, Grok, DeepSeek), work (Slack, Microsoft Teams, Google Chat, Lark), email and calendar, selling and social apps.
- **Any website you like:** add any `https://` address with your own name, logo and color.
- **Several accounts per service:** every account has its own login, cookies and storage.
- **Never miss a message:** unread badges in the sidebar and tray, plus desktop notifications (content can be hidden).
- **Light on memory:** background accounts use less RAM, and any account can sleep until you click it.
- **Privacy lock:** password lock on start and after you step away.
- **English and Vietnamese:** switch with the EN / VI button in Settings.
- **Updates itself:** new versions install from this page, and each one is signed and verified before it runs.

## Install

### Windows 10 / 11

1. Download `ChatHub_x.y.z_x64_en-US.msi` from the [latest release](https://github.com/nhantochi95/nhantown-chathub-releases/releases/latest).
2. Open it and follow the installer. If Windows SmartScreen shows a warning, click **More info** > **Run anyway**.

### macOS 14 or later (Apple Silicon and Intel)

1. Download `ChatHub_x.y.z_universal.dmg` from the [latest release](https://github.com/nhantochi95/nhantown-chathub-releases/releases/latest).
2. Open the `.dmg` and drag **ChatHub** into **Applications**.
3. The app is not signed by Apple, so macOS blocks the first launch with **“ChatHub” Not Opened**. Click **Done**, open **System Settings** > **Privacy & Security**, scroll down to the message about ChatHub and click **Open Anyway**, then confirm with your password. You only do this once. Right-click > Open no longer works on macOS 15 and later.
4. If **Open Anyway** does not appear, run this in Terminal once: `xattr -dr com.apple.quarantine /Applications/ChatHub.app`

## Updates

ChatHub checks this repository for new versions and offers to install them from **Settings**. Every update is signed, and the app refuses any file whose signature does not match the key built into it. You can turn the check off in Settings.

## Privacy

- No ChatHub account, no telemetry, no tracking by ChatHub itself.
- Chat traffic goes directly between your computer and each service.
- ChatHub never stores your messages. Its settings file only holds your account list and preferences.

## FAQ

**Is ChatHub an official app of Zalo, Meta, OpenAI or the other services?**
No. ChatHub opens each service's own website in its own window. All names and logos belong to their owners.

**Why does a service ask me to log in again?**
Each account has its own private profile. You log in once per account, just like in a new browser.

**Where is the source code?**
The source is private. This repository only holds installers and update files.

---

<p align="center"><sub>Found a problem? <a href="https://github.com/nhantochi95/nhantown-chathub-releases/issues/new/choose">Open an issue</a> · <a href="SECURITY.md">Security</a> · <a href="LICENSE.md">License</a></sub></p>
