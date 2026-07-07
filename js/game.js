/* 《人类复古博物馆:2026 展区》 游戏逻辑
   状态机 + localStorage 存档 + 全量重渲染,无外部依赖 */

const SAVE_KEY = 'retro-museum-2026-save';
const SAVE_VER = 1;

/* ---------------- 状态 ---------------- */

function freshState() {
  return {
    ver: SAVE_VER,
    screen: 'intro',            // intro | hub | ending
    view: { t: 'hub' },         // hub | {t:'cabinet',id} | {t:'exhibit',id}
    modal: null,                // null | {t:'identity'|'timeline'|'keyword'|'reset'}
    startTs: null,
    reviewed: {},               // exId -> 'fix'|'keep'|'add'
    viewed: [],                 // exId[]
    clues: [],                  // clueId[]
    identityDone: false,
    timelineDone: false,
    fragmentRepaired: false,
    c6Unlocked: false,
    letterRead: false,
    kwFails: 0,
    tlPicks: [],
    flash: null,                // {where, kind:'ok'|'err', text}
    endingSeen: [],             // 已看过的普通结局 id
    trueEnding: false,
    endingPick: null,
    e2028Pick: null,            // 隐藏尾声 E-2028 的铭牌选择
  };
}

let state = load() || freshState();

function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* 隐私模式下降级为内存存档 */ }
}
function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (s.ver !== SAVE_VER) return null;
    // 字段缺失(手改存档/异常写入)时用初始值兜底,避免运行时崩溃
    const merged = Object.assign(freshState(), s);
    merged.modal = null; merged.flash = null;
    return merged;
  } catch (e) { return null; }
}
function hasSave() {
  try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; }
}

/* ---------------- 工具 ---------------- */

const $ = sel => document.querySelector(sel);
const esc = s => s; // 全部内容为本地静态文案

function addClue(id) {
  if (!id || state.clues.includes(id)) return false;
  state.clues.push(id);
  return true;
}
function hasClue(id) { return state.clues.includes(id); }
function reviewedCount() { return Object.keys(state.reviewed).length; }

/* ---------------- 目标推进 ---------------- */

function currentStage() {
  if (state.trueEnding) return 8;
  if (state.letterRead && state.viewed.includes('memo')) return 7;
  if (state.c6Unlocked) return 6;
  if (state.fragmentRepaired) return 5;
  if (state.timelineDone) return 4;
  if (state.identityDone) return 3;
  if (reviewedCount() >= 3) return 2;
  return 1;
}
function currentObjective() {
  const st = currentStage();
  if (st >= 8) return '展区已开放。感谢你的策展。';
  return DATA.objectives[st - 1].text;
}

/* ---------------- 系统日志(打字机) ---------------- */

let logTimer = null, idleTimer = null, idleIdx = 0;
function logLine(text) {
  const el = $('#syslog');
  if (!el) return;
  clearInterval(logTimer);
  clearTimeout(idleTimer);
  el.textContent = '';
  let i = 0;
  logTimer = setInterval(() => {
    el.textContent = text.slice(0, ++i);
    if (i >= text.length) {
      clearInterval(logTimer);
      idleTimer = setTimeout(nextIdleLog, 20000);
    }
  }, 18);
}
function nextIdleLog() {
  logLine(DATA.idleLogs[idleIdx++ % DATA.idleLogs.length]);
}

/* ---------------- 倒计时(纯氛围,不惩罚) ---------------- */

setInterval(() => {
  const el = $('#timer');
  if (!el || !state.startTs) return;
  if (state.trueEnding || state.screen === 'ending') { el.textContent = '状态:已开放'; return; }
  const left = 30 * 60 * 1000 - (Date.now() - state.startTs);
  if (left <= 0) { el.textContent = '开放已推迟 · 策展仍在进行'; return; }
  const m = String(Math.floor(left / 60000)).padStart(2, '0');
  const s = String(Math.floor(left % 60000 / 1000)).padStart(2, '0');
  el.textContent = `距开放 ${m}:${s}`;
}, 1000);

/* ---------------- 渲染 ---------------- */

function render() {
  save();
  const app = $('#app');
  if (state.screen === 'intro') { app.innerHTML = introHTML(); return; }
  if (state.screen === 'ending') { app.innerHTML = endingHTML(); runEndingAnim(); return; }
  if (state.screen === 'e2028') { app.innerHTML = e2028HTML(); return; }
  app.innerHTML = hubShellHTML();
  const grid = $('#app-grid');
  if (grid) grid.innerHTML = appGridHTML();
  if (state.flash) state.flash = null; // flash 只显示一次
}

/* ---- 开场 ---- */

function introHTML() {
  const I = DATA.intro;
  return `
  <div class="intro">
    <div class="intro-frame">
      <div class="intro-sys">${DATA.meta.museum}</div>
      <div class="intro-boot">${I.boot.map(l => `<p>${l}</p>`).join('')}</div>
      <div class="intro-hr"></div>
      <div class="intro-welcome">${I.welcome.map(l => `<p>${l}</p>`).join('')}</div>
      <div class="intro-notice">${I.notice.map(l => `<p>· ${l}</p>`).join('')}</div>
      <div class="intro-btns">
        ${hasSave() && state.startTs ? `<button class="btn primary" data-act="continue">继续策展</button>
        <button class="btn" data-act="restart-confirm">重新开始</button>`
        : `<button class="btn primary" data-act="start">开始复核</button>`}
      </div>
      <div class="intro-motto">${I.motto}</div>
    </div>
    ${state.modal && state.modal.t === 'reset' ? resetModalHTML() : ''}
  </div>`;
}

/* ---- 主展厅外壳 ---- */

function hubShellHTML() {
  let main;
  if (state.view.t === 'cabinet') main = cabinetHTML(state.view.id);
  else if (state.view.t === 'exhibit') main = exhibitHTML(state.view.id);
  else main = hallHTML();
  return `
  <div class="topbar">
    <div class="tb-left">
      <span class="tb-zone">${DATA.meta.zoneCode}</span>
      <span class="tb-name">${state.trueEnding ? DATA.meta.zoneNameTrue : DATA.meta.zoneName}</span>
    </div>
    <div class="tb-right">
      <span id="timer" class="tb-timer"></span>
      <button class="btn small ghost" data-act="reset-open">⟲ 重置进度</button>
    </div>
  </div>
  <div class="layout">
    <main class="stage">${main}</main>
    <aside class="sidebar">${sidebarHTML()}</aside>
  </div>
  <div class="syslog-bar"><span class="syslog-led"></span><span id="syslog"></span></div>
  ${modalHTML()}`;
}

/* ---- 展厅(展柜网格) ---- */

function hallHTML() {
  return `
  <div class="hall">
    <div class="hall-head">
      <h2>展厅总览</h2>
      <p class="hall-sub">展品来源:同一台 2026 年个人设备 · 所有者:${state.identityDone ? '陈澈(「阿澈」)' : '<span class="corrupt">▓▓▓(损坏)</span>'}</p>
      <p class="hall-adj">相邻展区 —— E-2027:已开放 · ${state.trueEnding
        ? '<button class="linklike" data-act="open-e2028">E-2028:整理中 · 有一盏灯亮着</button>'
        : 'E-2028:整理中,开放时间未定'}</p>
    </div>
    <div class="cab-grid">
      ${DATA.cabinets.map(c => cabCardHTML(c)).join('')}
    </div>
  </div>`;
}

function cabLocked(c) {
  if (c.id === 'c6') return !state.c6Unlocked;
  if (c.id === 'c7') return currentStage() < 7;
  return false;
}

function cabCardHTML(c) {
  const locked = cabLocked(c);
  const done = c.exhibits.length > 0 && c.exhibits.every(e => state.reviewed[e]);
  return `
  <button class="cab-card ${locked ? 'locked' : ''}" data-act="open-cab" data-id="${c.id}">
    <div class="cab-glass"></div>
    <div class="cab-light"></div>
    <div class="cab-icon">${pixelSVG(c.icon, 72)}</div>
    <div class="cab-num">展柜 ${c.num}</div>
    <div class="cab-name">${c.name}</div>
    <div class="cab-sub">${locked ? '🔒 ' + (c.id === 'c6' ? '访问受限' : '尚未开放') : c.sub}</div>
    ${done ? '<div class="cab-done">已复核</div>' : ''}
    <div class="cab-base"></div>
  </button>`;
}

/* ---- 展柜内部 ---- */

function cabinetHTML(id) {
  const c = DATA.cabinets.find(x => x.id === id);
  return `
  <div class="cab-view">
    <button class="btn small ghost" data-act="back-hall">← 返回展厅</button>
    <div class="cab-head">
      <span class="cab-head-icon">${pixelSVG(c.icon, 44)}</span>
      <div><h2>展柜 ${c.num} · ${c.name}</h2><p class="cab-desc">${c.desc}</p></div>
    </div>
    <div class="ex-grid">
      ${c.exhibits.map(eid => {
        const e = DATA.exhibits[eid];
        const r = state.reviewed[eid];
        return `<button class="ex-card" data-act="open-ex" data-id="${eid}">
          <span class="ex-icon">${pixelSVG(e.icon, 40)}</span>
          <span class="ex-name">${e.name}</span>
          <span class="ex-state ${r ? 'ok' : ''}">${r ? '已复核' : (state.viewed.includes(eid) ? '待复核' : '未查看')}</span>
        </button>`;
      }).join('')}
    </div>
  </div>`;
}

/* ---- 展品详情 ---- */

function exhibitHTML(id) {
  const e = DATA.exhibits[id];
  const c = DATA.cabinets.find(x => x.id === e.cab);
  let art = e.artifact;
  if (id === 'ai') art = aiArtifactHTML(e);
  if (id === 'folder') art = folderArtifactHTML(e);
  const r = state.reviewed[id];
  const flash = state.flash && state.flash.where === 'exhibit' ? flashHTML() : '';

  let labelBlock;
  if (r === 'fix') {
    labelBlock = `<div class="label-card human"><div class="label-tag">人工说明 · 已替换</div><p>${e.fixLabel}</p></div>
      <div class="label-card sys dimmed"><div class="label-tag">系统原说明(已停用)</div><p>${e.sysLabel}</p></div>`;
  } else if (r === 'add') {
    labelBlock = `<div class="label-card sys"><div class="label-tag">系统说明 · 保留</div><p>${e.sysLabel}</p></div>
      <div class="label-card human"><div class="label-tag">人工备注 · 已附加</div><p>${e.addLabel}</p></div>`;
  } else {
    labelBlock = `<div class="label-card sys"><div class="label-tag">系统生成说明 · 置信度 87%${r === 'keep' ? ' · 已确认保留' : ''}</div><p>${e.sysLabel}</p></div>`;
  }

  return `
  <div class="ex-view">
    <button class="btn small ghost" data-act="open-cab" data-id="${e.cab}">← 返回 展柜 ${c.num}</button>
    <h2 class="ex-title">${e.name}</h2>
    ${e.sysNote ? `<p class="sys-note">※ ${e.sysNote}</p>` : ''}
    <div class="artifact">${art}</div>
    <div class="review-panel">
      <div class="review-head">说明标签复核</div>
      ${labelBlock}
      ${flash}
      ${id === 'folder' && !state.letterRead
        ? `<p class="dim review-wait">※ 文件尚未打开。先读完里面的内容,再决定它的说明。</p>`
        : `<div class="review-btns">
        <button class="btn primary" data-act="review" data-id="${id}" data-kind="fix">修正为人工说明</button>
        <button class="btn" data-act="review" data-id="${id}" data-kind="keep">保留系统说明</button>
        <button class="btn" data-act="review" data-id="${id}" data-kind="add">附加人工备注</button>
      </div>`}
    </div>
  </div>`;
}

/* ---- AI 展品(碎片渲染) ---- */

function aiArtifactHTML(e) {
  const frags = e.fragments.map((f, i) => {
    if (f.damaged && !state.fragmentRepaired) {
      const canRepair = state.timelineDone;
      return `<div class="frag damaged">
        <div class="frag-head">片段 ${i + 1} · <span class="corrupt">▓▓/▓▓ ▓▓:▓▓</span> · 数据损坏</div>
        <div class="frag-body corrupt-block">▓▓▓▓ ▓▓ ▓▓▓▓▓▓ ▓▓▓ ▓▓▓▓ ▓▓▓▓▓▓▓▓</div>
        ${canRepair
          ? `<button class="btn primary" data-act="repair-frag">尝试修复(交叉索引可用)</button>`
          : `<button class="btn" disabled>尝试修复(缺少交叉索引:先修复时间线)</button>`}
      </div>`;
    }
    return `<div class="frag">
      <div class="frag-head">片段 ${i + 1} · ${f.date}${f.damaged ? ' · <em class="ok-text">已修复</em>' : ''}</div>
      <div class="chat-thread ai-thread">
        ${f.lines.map(([who, text]) => `<div class="msg ${who === 'me' ? 'me' : 'ai'}"><p>${text}</p></div>`).join('')}
      </div>
    </div>`;
  }).join('');
  return `<div class="ai-frags"><p class="dim frag-sort">碎片排序方式:按数据完整度</p>${frags}</div>`;
}

/* ---- 未命名文件夹展品 ---- */

function folderArtifactHTML(e) {
  if (!state.letterRead) {
    return `<div class="folder-art">
      <p class="folder-meta">${e.letterMeta}</p>
      <button class="btn primary" data-act="open-letter">打开文件</button>
    </div>`;
  }
  return `<div class="folder-art">
    <p class="folder-meta">${e.letterMeta}</p>
    <div class="letter">${e.letter.map(l => `<p>${l}</p>`).join('')}</div>
  </div>`;
}

/* ---- 侧栏 ---- */

function sidebarHTML() {
  const st = currentStage();
  const tasks = [];
  if (st >= 2 && !state.identityDone)
    tasks.push(`<button class="task-btn" data-act="modal" data-id="identity">▶ 档案重建</button>`);
  if (st >= 3 && !state.timelineDone)
    tasks.push(`<button class="task-btn" data-act="modal" data-id="timeline">▶ 时间线修复</button>`);

  const clueItems = state.clues.map(id => {
    const c = DATA.clues[id];
    return `<li><span class="clue-tag t-${c.tag}">${c.tag}</span>${c.text}<span class="clue-src">${c.src}</span></li>`;
  }).join('');

  return `
  <div class="side-box obj-box">
    <div class="side-head">当前目标</div>
    <p class="obj-text">${currentObjective()}</p>
    <div class="obj-prog">策展进度 ${Math.min(st, 7)}/7 · 已复核 ${reviewedCount()} 件</div>
    ${tasks.join('')}
  </div>
  <div class="side-box clue-box">
    <div class="side-head">已发现线索 <span class="dim">(${state.clues.length})</span></div>
    ${state.clues.length ? `<ul class="clue-list">${clueItems}</ul>` : '<p class="dim clue-empty">尚无线索。复核展品时会自动记录。</p>'}
  </div>`;
}

/* ---- 弹窗 ---- */

function modalHTML() {
  if (!state.modal) return '';
  const t = state.modal.t;
  if (t === 'identity') return identityModalHTML();
  if (t === 'timeline') return timelineModalHTML();
  if (t === 'keyword') return keywordModalHTML();
  if (t === 'reset') return resetModalHTML();
  return '';
}

function flashHTML() {
  if (!state.flash) return '';
  return `<p class="flash ${state.flash.kind}">${state.flash.text}</p>`;
}

function identityModalHTML() {
  const P = DATA.identity;
  const enough = P.needClues.every(hasClue) && P.needAnyClues.some(hasClue);
  const flash = state.flash && state.flash.where === 'modal' ? flashHTML() : '';
  return `
  <div class="modal-mask" data-act="modal-close">
    <div class="modal" data-stop="1">
      <div class="modal-head">${P.title}</div>
      ${enough ? `
        <p class="modal-prompt">${P.prompt}</p>
        <div class="opt-col">
          ${P.options.map(o => `<button class="btn opt" data-act="pick-identity" data-id="${o}">${o}</button>`).join('')}
        </div>` : `
        <p class="modal-prompt">${P.insufficient}</p>`}
      ${flash}
      <div class="modal-foot"><button class="btn small ghost" data-act="modal-close">关闭</button></div>
    </div>
  </div>`;
}

function timelineModalHTML() {
  const P = DATA.timeline;
  const enough = P.needClues.every(hasClue);
  const flash = state.flash && state.flash.where === 'modal' ? flashHTML() : '';
  if (!enough) {
    return `
    <div class="modal-mask" data-act="modal-close">
      <div class="modal" data-stop="1">
        <div class="modal-head">${P.title}</div>
        <p class="modal-prompt">${P.insufficient}</p>
        <div class="modal-foot"><button class="btn small ghost" data-act="modal-close">关闭</button></div>
      </div>
    </div>`;
  }
  const picks = state.tlPicks;
  const slots = P.events.map((_, i) => {
    const ev = picks[i] ? P.events.find(e => e.id === picks[i]) : null;
    return `<div class="tl-slot ${ev ? 'filled' : ''}">${i + 1}. ${ev ? ev.text : '——'}</div>`;
  }).join('');
  const cards = P.events.map(ev => {
    const used = picks.includes(ev.id);
    return `<button class="btn tl-card" data-act="tl-pick" data-id="${ev.id}" ${used ? 'disabled' : ''}>${ev.text}</button>`;
  }).join('');
  return `
  <div class="modal-mask" data-act="modal-close">
    <div class="modal wide" data-stop="1">
      <div class="modal-head">${P.title}</div>
      <p class="modal-prompt">${P.prompt}</p>
      <div class="tl-slots">${slots}</div>
      <div class="tl-cards">${cards}</div>
      ${flash}
      <div class="modal-foot">
        <button class="btn" data-act="tl-clear">清空重排</button>
        <button class="btn primary" data-act="tl-check" ${picks.length === P.events.length ? '' : 'disabled'}>校验时间线</button>
        <button class="btn small ghost" data-act="modal-close">关闭</button>
      </div>
    </div>
  </div>`;
}

function keywordModalHTML() {
  const P = DATA.keyword;
  const flash = state.flash && state.flash.where === 'modal' ? flashHTML() : '';
  let hint = '';
  if (state.kwFails >= 4) hint = `<p class="kw-hint">${P.hint2}</p>`;
  else if (state.kwFails >= 2) hint = `<p class="kw-hint">${P.hint1}</p>`;
  return `
  <div class="modal-mask" data-act="modal-close">
    <div class="modal" data-stop="1">
      <div class="modal-head">${P.title}</div>
      <p class="modal-prompt">${P.prompt}</p>
      <div class="kw-row">
        <input id="kw-input" class="kw-input" type="text" maxlength="16" placeholder="输入关键词…" autocomplete="off">
        <button class="btn primary" data-act="kw-submit">解密</button>
      </div>
      ${flash}${hint}
      <div class="modal-foot"><button class="btn small ghost" data-act="modal-close">关闭</button></div>
    </div>
  </div>`;
}

function resetModalHTML() {
  return `
  <div class="modal-mask" data-act="modal-close">
    <div class="modal" data-stop="1">
      <div class="modal-head">重置进度</div>
      <p class="modal-prompt">将清除全部策展记录(存档、线索、已解锁展柜)。确定吗?</p>
      <div class="modal-foot">
        <button class="btn danger" data-act="reset-confirm">确认重置</button>
        <button class="btn" data-act="modal-close">取消</button>
      </div>
    </div>
  </div>`;
}

/* ---- 结局 ---- */

function endingHTML() {
  const E = DATA.ending;
  // 选择界面
  if (!state.endingPick) {
    return `
    <div class="ending choose">
      <div class="ending-frame">
        <div class="intro-sys">${DATA.meta.museum}</div>
        <h2 class="ending-title">结局展厅 · 最终展区说明</h2>
        <p class="ending-prompt">${E.prompt}</p>
        <div class="plaque-col">
          ${E.options.map(o => `<button class="plaque" data-act="ending-pick" data-id="${o.id}"><span class="plaque-pin"></span>${o.text}</button>`).join('')}
        </div>
        <button class="btn small ghost" data-act="ending-back">← 返回展厅(再看看)</button>
      </div>
    </div>`;
  }
  // 普通结局(全程只「保留系统说明」时替换为冷结局:一致率 100%)
  if (state.endingPick !== 3) {
    const allKeep = reviewedCount() > 0 && countKind('fix') === 0 && countKind('add') === 0;
    const n = allKeep ? E.cold : (state.endingPick === 1 ? E.normal1 : E.normal2);
    const opt = E.options.find(o => o.id === state.endingPick);
    return `
    <div class="ending normal">
      <div class="ending-frame">
        <div class="plaque engraved">${opt.text}</div>
        <div class="ending-lines">${n.lines.map(l => `<p>${l}</p>`).join('')}</div>
        <p class="ending-foot blink-slow">${E.normalFoot}</p>
        <div class="intro-btns">
          <button class="btn primary" data-act="ending-rewrite">重新撰写展区说明</button>
          <button class="btn" data-act="ending-back">返回展厅</button>
        </div>
      </div>
    </div>`;
  }
  // 真结局(逐行揭示)
  const stats = `你复核了 ${reviewedCount()} 件展品 · 修正 ${countKind('fix')} · 保留 ${countKind('keep')} · 附注 ${countKind('add')}`;
  return `
  <div class="ending true">
    <div class="ending-frame" id="true-seq">
      ${DATA.ending.trueLines.map((l, i) => {
        if (l.t === 'plaque') return `<div class="t-line plaque engraved" data-i="${i}">${l.text}</div>`;
        if (l.t === 'sys') return `<div class="t-line t-sys" data-i="${i}">${l.text}</div>`;
        if (l.t === 'rename') return `<div class="t-line t-rename" data-i="${i}">
            <div class="rename-old">${l.old}</div>
            <div class="rename-new">${l.neo}</div>
          </div>`;
        if (l.t === 'quote') return `<div class="t-line t-quote" data-i="${i}">${l.text.split('\n').map(x => `<p>${x}</p>`).join('')}</div>`;
        if (l.t === 'small') return `<div class="t-line t-small" data-i="${i}">${l.text.split('\n').map(x => `<p>${x}</p>`).join('')}</div>`;
        return '';
      }).join('')}
      <div class="t-line t-stats" data-i="99">${stats}</div>
      <div class="t-line intro-btns" data-i="100">
        <button class="btn primary" data-act="reset-open">重新参观(重置进度)</button>
        <button class="btn" data-act="ending-back">留在展厅</button>
      </div>
    </div>
    <div class="fireflies"><i></i><i></i><i></i><i></i><i></i></div>
    ${modalHTML()}
  </div>`;
}

function countKind(k) { return Object.values(state.reviewed).filter(v => v === k).length; }

/* ---- 隐藏尾声:E-2028 ---- */

function e2028HTML() {
  const P = DATA.epilogue;
  const body = state.e2028Pick
    ? `${state.e2028Pick !== 3 ? `<div class="plaque engraved">${P.options.find(o => o.id === state.e2028Pick).text}</div>` : `<div class="plaque engraved blank-plaque">&nbsp;</div>`}
       <div class="ending-lines">${P.replies[state.e2028Pick].map(l => `<p>${l}</p>`).join('')}</div>
       <div class="intro-btns"><button class="btn" data-act="e2028-back">回到 E-2026</button></div>`
    : `<div class="ending-lines">${P.lines.map(l => `<p>${l}</p>`).join('')}</div>
       <div class="plaque-col">
         ${P.options.map(o => `<button class="plaque" data-act="e2028-pick" data-id="${o.id}"><span class="plaque-pin"></span>${o.text}</button>`).join('')}
       </div>
       <button class="btn small ghost" data-act="e2028-back">← 先回去想想</button>`;
  return `
  <div class="ending e2028">
    <div class="ending-frame">
      <div class="intro-sys">${DATA.meta.museum}</div>
      <h2 class="ending-title">E-2028 · 未开放</h2>
      ${body}
    </div>
  </div>`;
}

let endingAnimPlayed = false; // 播放过一次后,再渲染(如打开重置确认弹窗)直接全部显示,不重播
function runEndingAnim() {
  if (state.endingPick !== 3) return;
  const lines = document.querySelectorAll('#true-seq .t-line');
  if (endingAnimPlayed) { lines.forEach(el => el.classList.add('show')); return; }
  lines.forEach((el, idx) => {
    setTimeout(() => el.classList.add('show'), 600 + idx * 1400);
  });
  setTimeout(() => { endingAnimPlayed = true; }, 600 + lines.length * 1400);
}

/* ---------------- 行为 ---------------- */

/* 返回本次新增线索的文案列表(渲染后再统一写日志,避免被重渲染覆盖) */
function onView(exId) {
  if (!state.viewed.includes(exId)) state.viewed.push(exId);
  return (DATA.exhibits[exId].clues || []).filter(addClue).map(c => DATA.clues[c].text);
}

const REVIEW_LOGS = {
  fix: '已替换为人工说明。系统不反对。',
  keep: '系统说明已确认保留。系统表示欣慰。',
  add: '人工备注已附加。',
};

document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (!el) {
    return;
  }
  // 点击弹窗内部空白不触发遮罩层的关闭(但弹窗内的「关闭」按钮仍有效)
  if (el.dataset.act === 'modal-close' && el.classList.contains('modal-mask') && ev.target.closest('[data-stop]')) return;

  const act = el.dataset.act;
  const id = el.dataset.id;

  switch (act) {
    case 'start':
      state = freshState();
      state.screen = 'hub';
      state.startTs = Date.now();
      render();
      logLine('复核已开始。请从任意展柜入手。系统对你的判断保留意见,但会执行。');
      return;
    case 'continue':
      state.screen = state.trueEnding || state.endingPick ? 'ending' : 'hub';
      if (state.screen === 'hub') { render(); logLine('欢迎回来,策展员。展品都没有动过。它们很擅长等。'); }
      else render();
      return;
    case 'restart-confirm':
    case 'reset-open':
      state.modal = { t: 'reset' };
      render();
      return;
    case 'reset-confirm':
      try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
      state = freshState();
      endingAnimPlayed = false;
      render();
      return;
    case 'modal-close':
      state.modal = null;
      state.flash = null;
      render();
      return;
    case 'modal':
      state.modal = { t: id };
      render();
      return;

    case 'open-cab': {
      const cab = DATA.cabinets.find(c => c.id === id);
      if (cabLocked(cab)) {
        if (id === 'c6') {
          // 交叉索引(时间线→片段修复)完成前不开放解密,防止拿到目录名后直接跳关
          if (currentStage() < 5) { logLine('展柜 06 加密强度过高:当前交叉索引不完整,请先完成前序归档任务。'); return; }
          state.modal = { t: 'keyword' }; render(); return;
        }
        if (id === 'c7') {
          if (state.c6Unlocked && !state.letterRead) logLine('结局展厅未开放:展柜 06 的「未命名文件夹」尚未打开阅读。');
          else if (state.c6Unlocked && !state.viewed.includes('memo')) logLine('结局展厅未开放:展柜 06 的「私人备忘录」尚未查看。');
          else logLine('结局展厅未开放:请先完成全部异常数据归档。');
          return;
        }
      }
      if (id === 'c7') { state.screen = 'ending'; state.endingPick = null; render(); return; }
      state.view = { t: 'cabinet', id };
      render();
      return;
    }
    case 'open-ex': {
      state.view = { t: 'exhibit', id };
      const added = onView(id);
      render();
      if (added.length) logLine(`线索已记录:${added.join(' / ')}`);
      checkC7Unlock();
      return;
    }
    case 'back-hall':
      state.view = { t: 'hub' };
      render();
      return;

    case 'review': {
      const kind = el.dataset.kind;
      const before = currentStage();
      state.reviewed[id] = kind;
      render();
      logLine(REVIEW_LOGS[kind]);
      if (before === 1 && currentStage() === 2)
        setTimeout(() => logLine('已复核 3 件展品。检测到身份字段损坏——侧栏已开放「档案重建」。'), 1500);
      checkC7Unlock();
      return;
    }

    case 'pick-identity': {
      if (id === DATA.identity.answer) {
        state.identityDone = true;
        state.modal = null;
        addClue('id_done');
        render();
        logLine(DATA.identity.success);
      } else {
        state.flash = { where: 'modal', kind: 'err', text: DATA.identity.wrong };
        render();
      }
      return;
    }

    case 'tl-pick':
      state.tlPicks.push(id);
      render();
      return;
    case 'tl-clear':
      state.tlPicks = [];
      state.flash = null;
      render();
      return;
    case 'tl-check': {
      const ok = DATA.timeline.correct.every((e, i) => state.tlPicks[i] === e);
      if (ok) {
        state.timelineDone = true;
        state.modal = null;
        render();
        logLine(DATA.timeline.success);
      } else {
        state.tlPicks = [];
        state.flash = { where: 'modal', kind: 'err', text: DATA.timeline.wrong };
        render();
      }
      return;
    }

    case 'repair-frag': {
      el.disabled = true;
      el.textContent = '修复中……';
      const sAtRepair = state; // 若 1.2s 内被重置,丢弃结果,避免污染新存档
      setTimeout(() => {
        if (sAtRepair !== state) return;
        state.fragmentRepaired = true;
        addClue('k_name');
        render();
        logLine('片段 5 已修复。系统重新阅读了这段对话,没有发表评论。');
      }, 1200);
      return;
    }

    case 'kw-submit': {
      const input = $('#kw-input');
      const v = (input ? input.value : '').trim().toLowerCase();
      if (DATA.keyword.answers.map(a => a.toLowerCase()).includes(v) && v) {
        state.c6Unlocked = true;
        state.modal = null;
        state.view = { t: 'cabinet', id: 'c6' };
        render();
        logLine(DATA.keyword.success);
      } else {
        state.kwFails++;
        state.flash = { where: 'modal', kind: 'err', text: DATA.keyword.wrong };
        render();
        const inp = $('#kw-input');
        if (inp) { inp.value = input ? input.value : ''; inp.focus(); }
      }
      return;
    }

    case 'open-letter':
      state.letterRead = true;
      render();
      logLine('文件已打开。系统尝试归类。失败。');
      checkC7Unlock();
      return;

    case 'ending-pick': {
      const pick = Number(id);
      state.endingPick = pick;
      if (pick === 3) state.trueEnding = true;
      else if (!state.endingSeen.includes(pick)) state.endingSeen.push(pick);
      render();
      return;
    }
    case 'ending-rewrite':
      state.endingPick = null;
      render();
      return;
    case 'open-e2028':
      state.screen = 'e2028';
      render();
      return;
    case 'e2028-pick':
      state.e2028Pick = Number(id);
      render();
      return;
    case 'e2028-back':
      state.screen = 'hub';
      state.view = { t: 'hub' };
      render();
      logLine(state.e2028Pick ? 'E-2028 的整理进度:1/∞。系统认为这是个开始。' : '你回到了 E-2026。隔壁的灯还亮着。');
      return;
    case 'ending-back':
      state.screen = 'hub';
      state.view = { t: 'hub' };
      state.endingPick = state.trueEnding ? state.endingPick : null;
      render();
      logLine(state.trueEnding ? '展区已开放。你随时可以再看看他留下的东西。' : '你回到了展厅。展区说明仍待刻印。');
      return;
  }
});

// 关键词输入框支持回车提交
document.addEventListener('keydown', ev => {
  if (ev.isComposing || ev.keyCode === 229) return; // 输入法组合中的回车是"上屏",不是提交
  if (ev.key === 'Enter' && ev.target && ev.target.id === 'kw-input') {
    const btn = document.querySelector('[data-act="kw-submit"]');
    if (btn) btn.click();
  }
});

function checkC7Unlock() {
  if (currentStage() === 7 && !state._c7Announced) {
    state._c7Announced = true;
    setTimeout(() => logLine('全部异常数据已归档。结局展厅已开放——请撰写最终展区说明。'), 1600);
    save();
  }
}

/* ---------------- 启动 ---------------- */

render();
if (state.screen === 'hub') logLine('欢迎回来,策展员。展品都没有动过。它们很擅长等。');
