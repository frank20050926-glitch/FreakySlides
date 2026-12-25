// FreakySlides Skill Builder — runs entirely in the browser. No backend, no API.
(function () {
  const $ = (id) => document.getElementById(id);
  const MODES = {
    '01-classic': 'Classic', '02-cinematic': 'Cinematic', '03-scrollytelling': 'Scrollytelling',
    '04-editorial': 'Editorial', '05-data-storytelling': 'Data Storytelling',
    '06-product-keynote': 'Product Keynote', '07-creative-portfolio': 'Creative Portfolio',
    '08-interactive-experience': 'Interactive Experience',
  };
  const PLATFORM_HINT = {
    claude: 'Claude：在對話或 Projects 上傳 skill/SKILL.md（或解壓後的資料夾），再貼上指令。',
    chatgpt: 'ChatGPT：在對話中上傳 skill/SKILL.md 與需要的 references，再貼上指令。',
    'claude-code': 'Claude Code：把 skill/ 放到 ~/.claude/skills/freakyslides，再貼上指令。',
    codex: 'Codex：把 skill/SKILL.md 內容放進 AGENTS.md 或專案文件，再貼上指令。',
    hermes: 'Hermes：把 skill/ 放到 ~/.hermes/skills/freakyslides，再貼上指令。',
    generic: '通用 Agent：上傳 skill/SKILL.md，然後說「照這份 workflow 做」。',
  };

  // Tabs
  document.querySelectorAll('.tab').forEach((t) => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((x) => x.setAttribute('aria-selected', 'false'));
      t.setAttribute('aria-selected', 'true');
      const name = t.dataset.tab;
      $('panel-quick').hidden = name !== 'quick';
      $('panel-custom').hidden = name !== 'custom';
    });
  });

  // Quick start prompt
  function quickPrompt() {
    const p = $('q-platform').value;
    return `使用 FreakySlides Skill 幫我做一份簡報。

請先讀 skill/SKILL.md，並依 Quick 模式執行：
1. 問我 3 個問題（主題、幾分鐘、交付格式）
2. 依 8 個階段產出 HTML 簡報
3. 用 assets/starter.html 當起點
4. 交付前自己渲染檢查

我的平台：${p}`;
  }
  function refreshQuick() {
    $('q-out').textContent = quickPrompt();
    $('q-hint').textContent = PLATFORM_HINT[$('q-platform').value] || '';
  }
  $('q-platform').addEventListener('change', refreshQuick);

  // Customize prompt + brief
  function customText() {
    const v = (id) => $(id).value;
    const formats = [...$('c-formats').selectedOptions].map((o) => o.value);
    const mode = v('c-mode');
    const brief = [
      `# Project Brief — FreakySlides`,
      `主題：${v('c-topic') || '（未填）'}`,
      `需求：${v('c-need') || '（未填）'}`,
      `時間：${v('c-min')} 分鐘`,
      `語言：${v('c-lang')}`,
      `設計模式：${MODES[mode] || mode}（references/design-modes/${mode}.md）`,
      `美術風格：${v('c-style')}`,
      `導覽：${v('c-nav')}`,
      `動態：${v('c-motion')}`,
      `製作模式：${v('c-prod')}`,
      `交付格式：${formats.join('、') || 'HTML'}`,
      `特殊需求：${v('c-note') || '無'}`,
    ].join('\n');
    const prompt = `使用 FreakySlides Skill 幫我做一份簡報。

${brief}

請依 skill/SKILL.md 的 8 階段流程執行，使用 references/design-modes/${mode}.md 的規範。
每頁一個核心訊息；交付前實際渲染並檢查。`;
    return { brief, prompt };
  }
  function refreshCustom() {
    const { brief, prompt } = customText();
    $('c-out').textContent = prompt;
    const mode = $('c-mode').value;
    $('c-chips').innerHTML =
      `<span class="chip">SKILL.md</span>` +
      `<span class="chip">design-modes/${mode}</span>` +
      `<span class="chip">layout.md</span><span class="chip">typography.md</span>` +
      `<span class="chip">color.md</span><span class="chip">motion.md</span>` +
      `<span class="chip">delivery.md</span>`;
  }
  ['c-topic','c-need','c-min','c-lang','c-mode','c-style','c-nav','c-motion','c-prod','c-note']
    .forEach((id) => { const el = $(id); if (el) el.addEventListener('input', refreshCustom); });
  $('c-formats').addEventListener('change', refreshCustom);

  // Copy (with fallback)
  async function copy(text, btn) {
    const old = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = '已複製 ✓';
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove();
      btn.textContent = '已複製 ✓';
    }
    setTimeout(() => { btn.textContent = old; }, 1600);
  }
  $('q-copy').addEventListener('click', () => copy(quickPrompt(), $('q-copy')));
  $('c-copy').addEventListener('click', () => copy(customText().prompt, $('c-copy')));

  // Design Library → Builder
  document.addEventListener('fs:choose-mode', (e) => {
    const slug = e.detail && e.detail.slug;
    if (!slug) return;
    const sel = $('c-mode');
    if (sel && [...sel.options].some((o) => o.value === slug)) sel.value = slug;
    document.querySelectorAll('.tab').forEach((x) => x.setAttribute('aria-selected', x.dataset.tab === 'custom'));
    $('panel-quick').hidden = true;
    $('panel-custom').hidden = false;
    refreshCustom();
    $('builder').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  refreshQuick(); refreshCustom();
})();
