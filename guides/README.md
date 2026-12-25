# 平台使用教學

依平台把 FreakySlides Skill 裝進你的 AI。先看 Claude 或 ChatGPT 就好。

> **實測狀態**：本專案目前只以 **DeepSeek Flash** 模型實際跑過完整流程。
> 以下各平台操作依官方功能整理，**尚未逐一實測**，請以各平台當下介面為準。

## 你只需要三件事

1. 下載 Skill：`freakyslides-skill-v1.0.0-beta.1.zip`（解壓後資料夾裡的 `SKILL.md` 是入口）。
2. 把 `SKILL.md` 給你的 AI（上傳或安裝，看平台）。
3. 貼上 Skill Builder 給你的啟動指令。

---

## Claude（一般學生推薦）

1. 解壓 ZIP，找到 `skill/SKILL.md`。
2. 打開 Claude，開一個新的對話（或 Projects）。
3. **上傳** `SKILL.md`（需要時再加上 `references/` 裡你用到的檔案，例如 `design-modes/01-classic.md`）。
4. 貼上啟動指令，送出。

Claude 也支援原生 Skill 安裝：把整個 `skill/` 資料夾命名為 `freakyslides` 上傳到 Skills 即可。

## ChatGPT

1. 解壓 ZIP，找到 `skill/SKILL.md`。
2. 打開 ChatGPT，開新對話。
3. **上傳** `SKILL.md`（需要時加上對應 reference）。
4. 貼上啟動指令，送出。

ChatGPT 沒有原生 Skill 安裝，用檔案上傳即可。

## Claude Code

```bash
cp -r skill ~/.claude/skills/freakyslides
```

然後在專案裡說：「用 FreakySlides 做一份簡報，主題是 …」。

## Codex

把 `skill/SKILL.md` 的內容放進專案的 `AGENTS.md`（或直接附上檔案），再貼上啟動指令。

## Hermes

```bash
cp -r skill ~/.hermes/skills/freakyslides
```

## 其他 AI Agent

上傳 `skill/SKILL.md`，然後說：「照這份 workflow 做」。

---

## 常見問題

**需要付錢嗎？** FreakySlides 免費開源，不收費、不用帳號。但你使用的 AI 平台可能有自己的方案與額度限制。

**需要會寫程式嗎？** 不用。你只需要上傳檔案、複製指令、貼上。

**產出什麼？** 一個 HTML 檔，用瀏覽器打開、按 F 全螢幕就能上台。也可以輸出 PDF、PPTX（圖片保真）、PNG 與講稿。

**PDF／PPTX 可以改字嗎？** 不可以。目前是圖片保真版，保留設計但不能編輯；可編輯版列入後續版本（Planned）。
