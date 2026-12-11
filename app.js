/* 菜谱盲盒 v3.0 · 一桌菜 */
(function () {
  'use strict';

  const RB = window.RB;
  const $ = function (s, r) { return (r || document).querySelector(s); };
  const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STORE_KEY = 'recipe_blindbox_v3';
  const AI_LIMIT = 20;

  const DEFAULT_FRIDGE = [
    { name: '鸡蛋', qty: 6, unit: '个' },
    { name: '番茄', qty: 4, unit: '个' },
    { name: '鸡胸肉', qty: 300, unit: 'g' },
    { name: '西兰花', qty: 2, unit: '颗' },
    { name: '洋葱', qty: 2, unit: '个' },
    { name: '土豆', qty: 4, unit: '个' },
    { name: '牛奶', qty: 500, unit: 'ml' },
    { name: '面条', qty: 2, unit: '把' },
    { name: '米饭', qty: 2, unit: '碗' },
    { name: '南瓜', qty: 300, unit: 'g' }
  ];

  const state = {
    fridge: DEFAULT_FRIDGE.map(function (i) { return Object.assign({}, i); }),
    profile: null,
    planMode: 'single',
    meal: '晚餐',
    people: 4,
    types: ['中式炒菜', '汤/炖菜'],
    count: 3,
    taste: '不限',
    maxTime: null,
    avoid: [],
    seed: 3,
    table: null,
    cart: [],
    ledger: [],
    lastCheckedAt: Date.now(),
    pendingChange: null,
    dayPlan: { date: '', meals: {} },
    dayResult: null,
    nutritionMode: 'meal',
    status: 'idle',
    dirty: false
  };

  const stageEl = $('#stage');
  const toastEl = $('#toast');
  const drawer = $('#drawer');
  const scrim = $('#scrim');
  const aboutModal = $('#aboutModal');
  const fridgeModal = $('#fridgeModal');
  const nutritionModal = $('#nutritionModal');
  const ganttModal = $('#ganttModal');
  let toastTimer = null;
  let thinkTimer = null;
  let lastFocus = null;

  /* ---------- 基础 ---------- */

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function emojiOf(n) { return RB.EMOJI[n] || '🥣'; }
  function toast(m) {
    toastEl.textContent = m;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function ensureDayPlan() {
    if (!state.dayPlan || state.dayPlan.date !== todayKey() || !state.dayPlan.meals) {
      state.dayPlan = { date: todayKey(), meals: {} };
    }
  }

  function normalizeFridge(items) {
    const map = new Map();
    (items || []).forEach(function (raw) {
      if (!raw || !raw.name) return;
      if (/时间|分钟|小时|快一点|简单|方便|健康|减脂|低卡|少油|少盐|清淡|随便|看着办|人|道菜/.test(raw.name)) return;
      const item = RB.makeFridgeItem(raw.name, raw.qty, raw.unit);
      if (map.has(item.name)) {
        const old = map.get(item.name);
        if (old.unit === item.unit) old.qty = Math.round((old.qty + item.qty) * 100) / 100;
        else { old.qty = item.qty; old.unit = item.unit; }
      } else {
        item.custom = !!raw.custom;
        map.set(item.name, item);
      }
    });
    return Array.from(map.values());
  }

  function findFridge(name) {
    for (let i = 0; i < state.fridge.length; i++) if (state.fridge[i].name === name) return state.fridge[i];
    return null;
  }

  function addFridgeItem(raw, mode) {
    const item = RB.makeFridgeItem(raw.name, raw.qty, raw.unit);
    const existing = findFridge(item.name);
    if (existing) {
      if (mode === 'set') { existing.qty = item.qty; existing.unit = item.unit; }
      else if (existing.unit === item.unit) existing.qty = Math.round((existing.qty + item.qty) * 100) / 100;
      else { existing.qty = Math.max(existing.qty, item.qty); existing.unit = item.unit; }
      if (raw.custom) existing.custom = true;
      return { item: existing, added: false };
    }
    item.custom = !!raw.custom;
    state.fridge.push(item);
    return { item: item, added: true };
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        fridge: state.fridge, meal: state.meal, people: state.people,
        profile: state.profile, planMode: state.planMode, types: state.types, count: state.count, taste: state.taste,
        maxTime: state.maxTime, avoid: state.avoid, seed: state.seed, cart: state.cart,
        ledger: state.ledger, lastCheckedAt: state.lastCheckedAt,
        dayPlan: state.dayPlan
      }));
    } catch (e) { /* ignore */ }
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (!d) return;
      if (Array.isArray(d.fridge)) state.fridge = normalizeFridge(d.fridge).slice(0, 40);
      if (d.profile && RB.PROFILES[d.profile]) state.profile = d.profile;
      if (d.planMode === 'day' || d.planMode === 'single') state.planMode = d.planMode;
      if (RB.MEALS.indexOf(d.meal) !== -1) state.meal = d.meal;
      if (typeof d.people === 'number') state.people = Math.max(1, Math.min(6, d.people));
      if (typeof d.count === 'number') state.count = Math.max(1, Math.min(4, d.count));
      if (Array.isArray(d.types)) state.types = d.types.filter(function (t) { return RB.CUISINES.indexOf(t) !== -1; });
      if (['不限', '咸鲜', '清淡', '香辣', '酸甜'].indexOf(d.taste) !== -1) state.taste = d.taste;
      if (d.maxTime === null || typeof d.maxTime === 'number') state.maxTime = d.maxTime;
      if (Array.isArray(d.avoid)) {
        state.avoid = d.avoid.filter(function (a) { return typeof a === 'string' && a.trim().length > 0 && a.length <= 8; });
      }
      if (typeof d.seed === 'number') state.seed = d.seed;
      if (Array.isArray(d.ledger)) {
        state.ledger = d.ledger.filter(function (x) { return x && typeof x.type === 'string'; }).slice(0, 60);
      }
      if (typeof d.lastCheckedAt === 'number' && d.lastCheckedAt > 0) state.lastCheckedAt = d.lastCheckedAt;
      if (d.dayPlan && d.dayPlan.date && d.dayPlan.meals) state.dayPlan = d.dayPlan;
      if (Array.isArray(d.cart)) {
        state.cart = d.cart.filter(function (c) { return c && c.name && typeof c.price === 'number'; }).map(function (c) {
          return { name: c.name, qty: c.qty || '1 份', price: c.price, from: c.from || '' };
        });
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------- 冰箱 ---------- */

  function daysSince(ts) {
    return Math.max(0, Math.floor((Date.now() - (ts || Date.now())) / 86400000));
  }

  function timeLabel(ts) {
    const d = new Date(ts || Date.now());
    const now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return sameDay ? ('今天 ' + hh + ':' + mm) : ((d.getMonth() + 1) + '-' + d.getDate() + ' ' + hh + ':' + mm);
  }

  function renderFridgeSummary() {
    const days = daysSince(state.lastCheckedAt);
    const checked = days <= 0 ? '今天已盘点' : (days === 1 ? '昨天盘点' : days + ' 天前盘点');
    $('#fridgeSummaryText').textContent = state.fridge.length + ' 样 · ' + checked;
    $('#fridgeModalCount').textContent = state.fridge.length;
    $('#fridgeLastChecked').textContent = days <= 0 ? '今天' : (days === 1 ? '昨天' : days + ' 天前');
    $('#fridgeStaleDays').textContent = days;
    $('#fridgeStrip').classList.toggle('stale', days >= 3);
    $('#staleBanner').hidden = days < 3;
    if (days >= 3) {
      $('#staleText').textContent = '冰箱已 ' + days + ' 天未盘点，配菜前建议先确认库存是否变化。';
    }
  }

  function recordLedger(type, name, before, after, unit, note) {
    state.ledger.unshift({
      type: type,
      name: name || '',
      before: before == null ? null : before,
      after: after == null ? null : after,
      delta: (before != null && after != null) ? Math.round((after - before) * 100) / 100 : null,
      unit: unit || '',
      note: note || '',
      ts: Date.now()
    });
    state.ledger = state.ledger.slice(0, 60);
    state.lastCheckedAt = Date.now();
    save();
    renderFridgeSummary();
    renderLedger();
  }

  function renderLedger() {
    const el = $('#ledgerList');
    if (!el) return;
    if (!state.ledger.length) {
      el.innerHTML = '<div class="ledger-empty">还没有变动记录。点 −/＋ 记变动，直接改数字记最终额。</div>';
      return;
    }
    el.innerHTML = state.ledger.slice(0, 10).map(function (x) {
      let ico = '·', cls = 'check', text = '';
      if (x.type === 'delta') {
        const plus = (x.delta || 0) >= 0;
        ico = plus ? '+' : '−'; cls = plus ? 'plus' : 'minus';
        text = '<b>' + esc(x.name) + '</b> ' + (plus ? '+' : '−') + esc(RB.formatQty(Math.abs(x.delta || 0), x.unit)) +
          ' <span style="color:var(--muted)">余额 ' + esc(RB.formatQty(x.after, x.unit)) + '</span>';
      } else if (x.type === 'set') {
        ico = '='; cls = 'set';
        text = '<b>' + esc(x.name) + '</b> 盘点为 ' + esc(RB.formatQty(x.after, x.unit)) +
          ' <span style="color:var(--muted)">（原 ' + esc(RB.formatQty(x.before, x.unit)) + '）</span>';
      } else if (x.type === 'remove') {
        ico = '−'; cls = 'minus';
        text = '<b>' + esc(x.name) + '</b> 移除 ' + esc(RB.formatQty(Math.abs(x.delta || x.before || 0), x.unit));
      } else if (x.type === 'init') {
        ico = '初'; cls = 'check';
        text = '初始演示库存';
      } else if (x.type === 'clear') {
        ico = '清'; cls = 'minus';
        text = '清空冰箱';
      } else {
        ico = '✓'; cls = 'check';
        text = '确认库存没有变化';
      }
      return '<div class="ledger-item"><span class="l-ico ' + cls + '">' + ico + '</span>' +
        '<span class="l-main">' + text + '</span><span class="l-time">' + timeLabel(x.ts) + '</span></div>';
    }).join('');
  }

  function queueChange(change) {
    state.pendingChange = change;
    renderFridge();
    renderChangeBar();
  }

  function renderChangeBar() {
    const bar = $('#changeBar');
    if (!bar) return;
    const c = state.pendingChange;
    if (!c) { bar.hidden = true; return; }
    bar.hidden = false;
    let text = '';
    if (c.type === 'delta') {
      text = c.name + '：' + RB.formatQty(c.before, c.unit) + ' → ' + RB.formatQty(c.after, c.unit);
    } else if (c.type === 'set') {
      text = c.name + '：盘点为 ' + RB.formatQty(c.after, c.unit) + '（原 ' + RB.formatQty(c.before, c.unit) + '）';
    } else if (c.type === 'add') {
      text = '入库 ' + c.name + '：' + RB.formatQty(c.before, c.unit) + ' → ' + RB.formatQty(c.after, c.unit);
    } else if (c.type === 'remove') {
      text = '移除 ' + c.name + '（当前 ' + RB.formatQty(c.before, c.unit) + '）';
    } else if (c.type === 'clear') {
      text = '清空冰箱（当前 ' + state.fridge.length + ' 样）';
    }
    $('#changeText').textContent = text;
  }

  function confirmChange() {
    const c = state.pendingChange;
    if (!c) return;
    if (c.type === 'clear') {
      recordLedger('clear', '', null, null, '', '清空冰箱');
      state.fridge = [];
      state.table = null;
      state.status = 'idle';
      renderStage();
    } else if (c.type === 'remove') {
      recordLedger('remove', c.name, c.before, 0, c.unit);
      state.fridge = state.fridge.filter(function (x) { return x.name !== c.name; });
    } else if (c.type === 'add') {
      let item = findFridge(c.name);
      if (item) {
        item.qty = c.after;
        item.unit = c.unit;
      } else {
        const res = addFridgeItem({ name: c.name, qty: c.after, unit: c.unit, custom: c.custom }, 'set');
        item = res.item;
      }
      if (c.custom) item.custom = true;
      recordLedger('delta', c.name, c.before, c.after, c.unit);
    } else {
      const item = findFridge(c.name);
      if (item) {
        item.qty = c.after;
        recordLedger(c.type, c.name, c.before, c.after, c.unit);
      }
    }
    state.pendingChange = null;
    state.dirty = true;
    renderFridge();
    renderChangeBar();
    refreshTableEval();
    updateCta();
    save();
    toast('已确认冰箱变动');
  }

  function cancelChange() {
    if (!state.pendingChange) return;
    state.pendingChange = null;
    renderFridge();
    renderChangeBar();
    toast('已取消，库存未改变');
  }

  function renderFridge() {
    const wrap = $('#fridgeList');
    if (!state.fridge.length) {
      wrap.innerHTML = '<span class="empty-line">冰箱还是空的，先加几样食材 →</span>';
    } else {
      wrap.innerHTML = state.fridge.map(function (item) {
        const step = RB.unitStep(item.unit);
        const pending = state.pendingChange && state.pendingChange.name === item.name;
        const shownQty = pending && state.pendingChange.after != null ? state.pendingChange.after : item.qty;
        return '<div class="fridge-item' + (item.custom ? ' custom' : '') + (pending ? ' pending' : '') + '" data-name="' + esc(item.name) + '">' +
          '<span class="fi-emoji">' + emojiOf(item.name) + '</span>' +
          '<span class="fi-name" title="' + esc(item.name) + '">' + esc(item.name) + '</span>' +
          '<div class="qty">' +
            '<button class="qty-btn" data-qty-dec aria-label="减少 ' + esc(item.name) + '">−</button>' +
            '<input class="qty-input" data-qty-input type="number" inputmode="decimal" value="' + shownQty + '" min="' + RB.minQty(item.unit) + '" step="any" aria-label="' + esc(item.name) + '数量">' +
            '<span class="qty-unit">' + esc(item.unit) + '</span>' +
            '<button class="qty-btn" data-qty-inc aria-label="增加 ' + esc(item.name) + '">＋</button>' +
          '</div>' +
          '<button class="fi-remove" data-remove="' + esc(item.name) + '" aria-label="移除 ' + esc(item.name) + '">✕</button>' +
        '</div>';
      }).join('');
    }
    $('#fridgeCount').textContent = state.fridge.length + ' 样';
    $('#clearFridgeBtn').hidden = state.fridge.length === 0;
    renderFridgeSummary();
    updateCta();
  }

  function renderQuick() {
    const list = [
      ['鸡蛋', '🥚'], ['番茄', '🍅'], ['土豆', '🥔'], ['鸡胸肉', '🍗'],
      ['牛肉', '🥩'], ['虾仁', '🦐'], ['豆腐', '🫘'], ['西兰花', '🥦'],
      ['洋葱', '🧅'], ['米饭', '🍚'], ['面条', '🍜'], ['生菜', '🥬']
    ];
    $('#quickGrid').innerHTML = list.map(function (x) {
      return '<button class="quick-btn" data-add="' + x[0] + '"><span class="e">' + x[1] + '</span><span>' + x[0] + '</span></button>';
    }).join('');
  }

  function renderCustomUnits() {
    $('#customUnit').innerHTML = RB.UNIT_OPTIONS.map(function (u) {
      return '<option value="' + esc(u[0]) + '">' + esc(u[1]) + '</option>';
    }).join('');
  }

  /* ---------- 控件 ---------- */

  function renderControls() {
    $('#profileChips').innerHTML = Object.keys(RB.PROFILES).map(function (k) {
      const p = RB.PROFILES[k];
      const on = state.profile === k;
      return '<button class="profile-chip' + (on ? ' active' : '') + '" data-profile="' + k + '" aria-pressed="' + on + '">' +
        esc(p.label) + '<small>' + esc(p.sub) + '</small></button>';
    }).join('');
    $('#profileHint').textContent = state.profile ? RB.PROFILES[state.profile].desc : '不指定：推荐更通用；选择只影响权重，不改后面的选项';
    const isDayStatus = state.planMode === 'day';
    $('#mealSeg').innerHTML = RB.MEALS.map(function (m) {
      return '<button class="seg-btn' + (!isDayStatus && state.meal === m ? ' active' : '') + '" data-meal="' + m + '">' + m + '</button>';
    }).join('') + '<button class="seg-btn day-seg' + (isDayStatus ? ' active' : '') + '" data-day-plan="1">配三餐</button>';
    $('#countSeg').innerHTML = [1, 2, 3, 4].map(function (n) {
      return '<button class="seg-btn' + (state.count === n ? ' active' : '') + '" data-count="' + n + '">' + n + ' 道</button>';
    }).join('');
    $('#typeChips').innerHTML = RB.CUISINES.map(function (t) {
      const on = state.types.indexOf(t) !== -1;
      return '<button class="type-chip' + (on ? ' active' : '') + '" data-type="' + esc(t) + '" aria-pressed="' + on + '">' + esc(t) + '</button>';
    }).join('');
    $('#peopleValue').textContent = state.people;
    $('#tasteSel').value = state.taste;
    $('#timeSel').value = state.maxTime ? String(state.maxTime) : 'any';
    const fixedAvoid = RB.AVOIDS.map(function (a) {
      const on = state.avoid.indexOf(a) !== -1;
      return '<button class="avoid-chip" data-avoid="' + esc(a) + '" aria-pressed="' + on + '">' + esc(a) + '</button>';
    });
    const customAvoid = state.avoid.filter(function (a) { return RB.AVOIDS.indexOf(a) === -1; }).map(function (a) {
      return '<button class="avoid-chip custom" data-avoid="' + esc(a) + '" aria-pressed="true">' + esc(a) + '</button>';
    });
    $('#avoidChips').innerHTML = fixedAvoid.concat(customAvoid).join('');
    $('#avoidCount').textContent = state.avoid.length ? '(' + state.avoid.length + ')' : '';
    updateCta();
  }

  function updateCta() {
    const box = $('#tableBtn');
    box.disabled = state.fridge.length === 0;
    const typeText = state.types.length ? state.types.join(' + ') : '不限类型';
    $('#tableHint').textContent = state.planMode === 'day'
      ? '早 + 午 + 晚 · 按营养限制'
      : (state.dirty ? '条件已更新 · 重新配一餐' : state.people + ' 人 · ' + state.meal + ' · ' + state.count + ' 道 · ' + typeText);
  }

  function setBusy(busy) {
    $('#statusText').textContent = busy ? '正在配菜…' : 'AI 已就绪';
    $('#pulse').classList.toggle('busy', busy);
  }

  function setAIState(mode) {
    const el = $('#aiState');
    el.classList.remove('online', 'local');
    if (mode === 'online') { el.textContent = 'AI 已连接'; el.classList.add('online'); }
    else if (mode === 'local') { el.textContent = '本地规则'; el.classList.add('local'); }
    else { el.textContent = 'AI 检查中'; }
  }

  function scrollToStage() {
    if (window.innerWidth > 1100) return;
    const top = stageEl.getBoundingClientRect().top + window.pageYOffset - 76;
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  /* ---------- 一桌菜 ---------- */

  function startPlan() {
    if (state.planMode === 'day') generateDay();
    else generateTable(false);
  }

  function generateTable(quick) {
    if (!state.fridge.length) { toast('先往冰箱里放点食材吧'); return; }
    state.planMode = 'single';
    clearTimeout(thinkTimer);
    state.status = 'thinking';
    state.dirty = false;
    setBusy(true);
    updateCta();
    renderStage();
    scrollToStage();
    thinkTimer = setTimeout(function () {
      state.seed = (state.seed || 0) + 1;
      const table = RB.buildTable(state);
      if (!table.dishes.length) {
        state.table = null;
        state.status = 'empty';
        setBusy(false);
        renderStage();
        return;
      }
      state.table = table;
      state.status = 'result';
      setBusy(false);
      renderStage();
      requestExplain(table);
      save();
      if (window.innerWidth > 1100) {
        // desktop stays in place
      }
    }, quick ? 450 : 700);
  }

  function refreshTableEval() {
    if (!state.table) return;
    state.table.dishes.forEach(function (d) {
      d.ev = RB.evaluate(d.scaled, state);
    });
    state.table.evaluation = RB.evaluateTable(state.table.dishes, state);
    renderStage();
  }

  function swapDish(index) {
    if (!state.table) return;
    const next = RB.swapTableDish(state.table, index, state);
    state.table = next;
    state.dirty = false;
    renderStage();
    requestExplain(next);
    save();
  }

  function reshuffle() {
    if (!state.table) { generateTable(true); return; }
    if (state.dirty) { generateTable(true); return; }
    state.table = RB.reshuffleTable(state.table, state);
    state.dirty = false;
    renderStage();
    requestExplain(state.table);
    save();
  }

  function generateDay() {
    if (!state.fridge.length) { toast('先往冰箱里放点食材吧'); return; }
    state.planMode = 'day';
    clearTimeout(thinkTimer);
    state.status = 'day-thinking';
    setBusy(true);
    $('#statusText').textContent = '正在配三餐…';
    renderStage();
    scrollToStage();
    thinkTimer = setTimeout(function () {
      state.seed = (state.seed || 0) + 1;
      const day = RB.buildDayPlan(state);
      state.dayResult = day;
      state.status = day.tables.length ? 'day-result' : 'empty';
      setBusy(false);
      renderStage();
      save();
    }, 950);
  }

  function adoptDay() {
    if (!state.dayResult) return;
    ensureDayPlan();
    state.dayResult.tables.forEach(function (t) {
      const n = RB.tableNutrition(t);
      state.dayPlan.meals[t.meal] = Object.assign({}, n, {
        meal: t.meal,
        dishes: t.dishes.map(function (d) { return d.recipe.name; }),
        ts: Date.now()
      });
    });
    save();
    toast('已把三餐写入今天，可在营养统计里看全天');
    renderStage();
  }

  function dayRings(day) {
    const stats = RB.nutritionRows(day.nutrition, 'day', day.people, state.profile);
    const rings =
      ringHTML('cal', day.nutrition.caloriesPerPerson / 2000 * 100, Math.round(day.nutrition.caloriesPerPerson), 'kcal', '热量/人') +
      ringHTML('protein', day.nutrition.proteinPerPerson / 60 * 100, Math.round(day.nutrition.proteinPerPerson), 'g', '蛋白/人') +
      ringHTML('oil', stats.oil.intake / Math.max(1, stats.oil.max) * 100, stats.oil.intake, 'g', '油') +
      ringHTML('salt', stats.salt.intake / Math.max(0.1, stats.salt.max) * 100, stats.salt.intake, 'g', '盐');
    const bars = stats.rows.map(function (r) {
      return '<div class="inline-group-row ' + r.status + '"><span>' + esc(r.label) + '</span>' +
        '<i><b style="width:' + Math.max(2, Math.min(100, r.percent)) + '%"></b></i>' +
        '<small>' + r.intake + '/' + r.max + 'g</small></div>';
    }).join('');
    return { rings: rings, bars: bars, stats: stats };
  }

  function renderDayHTML(day) {
    if (!day || !day.tables.length) {
      return '<div class="day-empty">按当前冰箱和条件，凑不出完整的三餐。先补几样食材，或放宽类型/道数。</div>';
    }
    const wr = dayRings(day);
    const meals = day.tables.map(function (t) {
      const n = RB.tableNutrition(t);
      const dishes = t.dishes.map(function (d) {
        return '<span class="day-dish">' + d.recipe.emoji + ' ' + esc(d.recipe.name) +
          ' <em>' + esc(RB.ROLE_LABELS[d.recipe.role] || d.recipe.role) + '</em></span>';
      }).join('') + (t.rice ? '<span class="day-dish">🍚 米饭 <em>默认</em></span>' : '');
      return '<div class="day-meal"><div class="day-meal-head"><b>' + esc(t.meal) + '</b>' +
        '<span>' + t.dishes.length + ' 道 · 每人约 ' + n.caloriesPerPerson + ' kcal ' +
          '<button class="day-gantt" data-day-gantt="' + day.tables.indexOf(t) + '">⏱ 工序</button></span></div>' +
        '<div class="day-dish-list">' + dishes + '</div></div>';
    }).join('');
    const adopted = ['早餐', '午餐', '晚餐'].every(function (m) { return !!state.dayPlan.meals[m]; });
    return '<div class="day-result">' +
      '<div class="day-hero"><h2>今天三餐 · ' + day.people + ' 人</h2>' +
        '<p>按冰箱、忌口、所选类型和营养限制组合；早餐 2 道以内，午/晚按你选的道数，优先选更接近营养目标的一组。</p>' +
        '<div class="day-hero-actions"><button class="primary" data-action="day-adopt">' + (adopted ? '重新写入今天' : '采用这份三餐') + '</button>' +
          '<button data-action="day-again">换一份</button></div></div>' +
      '<div class="day-nutrition"><div class="day-nutrition-title"><b>全天营养</b><span>膳食宝塔 · 油盐上限</span></div>' +
        '<div class="ring-row">' + wr.rings + '</div>' +
        '<div class="inline-group-bars">' + wr.bars + '</div></div>' +
      meals +
    '</div>';
  }

  function syncMealTabs() {
    const isDay = state.planMode === 'day';
    $$('#mealSeg [data-meal]').forEach(function (b) {
      b.classList.toggle('active', !isDay && b.getAttribute('data-meal') === state.meal);
    });
    const d = $('#mealSeg [data-day-plan]');
    if (d) d.classList.toggle('active', isDay);
  }

  function renderStage() {
    syncMealTabs();
    const title = $('#stageTitle');
    if (title) title.textContent = (state.planMode === 'day' || state.status === 'day-thinking' || state.status === 'day-result') ? '今天三餐' : '这一餐';
    if (state.status === 'thinking') {
      stageEl.innerHTML = '<div class="v3-thinking"><div class="box">🍽</div><h3>正在配这一餐…</h3><p>先看食材和人数，再按荤素/汤/主食搭配</p></div>';
      return;
    }
    if (state.status === 'day-thinking') {
      stageEl.innerHTML = '<div class="v3-thinking"><div class="box">🗓</div><h3>正在配三餐…</h3><p>先按早餐/午餐/晚餐算营养，再在冰箱里选最接近的一桌</p></div>';
      return;
    }
    if (state.status === 'day-result') {
      stageEl.innerHTML = renderDayHTML(state.dayResult);
      return;
    }
    if (state.status === 'empty' || (state.status === 'result' && !state.table)) {
      stageEl.innerHTML = '<div class="v3-empty"><div class="big">🥲</div><h3>这一餐暂时配不出来</h3><p>可能忌口太多，或所选类型没有合适的菜。放宽一个条件再试试。</p></div>';
      return;
    }
    if (state.status !== 'result' || !state.table) {
      const isDayIdle = state.planMode === 'day';
      stageEl.innerHTML = '<div class="table-idle">' +
        '<div class="plates"><div class="plate p1">🥦</div><div class="plate p2">🍲</div><div class="plate p3">🍚</div></div>' +
        '<h3>' + (isDayIdle ? '今天三餐，交给 AI 搭配' : '这一餐，交给 AI 搭配') + '</h3>' +
        '<p>' + (isDayIdle ? '先选人数、类型和道数，再点“开始配餐”。<br>会一次给出早/午/晚，并按营养限制优化。' : '左边选餐次、人数、想吃的类型和道数。<br>系统会按冰箱当前库存，配一餐荤素/汤/主食。') + '</p>' +
        '<button class="idle-cta" data-action="generate" style="margin-top:18px">🍽 开始配餐</button>' +
      '</div>';
      return;
    }
    stageEl.innerHTML = renderTableHTML(state.table);
  }

  function ringHTML(cls, pct, main, unit, label) {
    const raw = Math.round(pct || 0);
    const p = Math.max(0, Math.min(100, raw));
    return '<div class="ring-item">' +
      '<div class="ring ' + cls + (raw > 100 ? ' over' : '') + '" style="--p:' + p + '">' +
        '<span><b>' + esc(main) + '</b><small>' + esc(unit) + '</small></span>' +
      '</div>' +
      '<small class="nutrition-ring-label">' + esc(label) + '</small>' +
    '</div>';
  }

  function renderInlineNutrition(t) {
    const n = RB.tableNutrition(t);
    if (!n) return '';
    const stats = RB.nutritionRows(n, 'meal', t.people, state.profile);
    const share = RB.MEAL_SHARE[t.meal] || 0.35;
    const calTarget = 2000 * share;
    const proteinTarget = 60 * share;
    const rings =
      ringHTML('cal', n.caloriesPerPerson / calTarget * 100, Math.round(n.caloriesPerPerson), 'kcal', '热量/人') +
      ringHTML('protein', n.proteinPerPerson / proteinTarget * 100, Math.round(n.proteinPerPerson), 'g', '蛋白/人') +
      ringHTML('oil', stats.oil.intake / Math.max(1, stats.oil.max) * 100, stats.oil.intake, 'g', '油') +
      ringHTML('salt', stats.salt.intake / Math.max(0.1, stats.salt.max) * 100, stats.salt.intake, 'g', '盐');
    const bars = stats.rows.map(function (r) {
      return '<div class="inline-group-row ' + r.status + '">' +
        '<span>' + esc(r.label) + '</span>' +
        '<i><b style="width:' + Math.max(2, Math.min(100, r.percent)) + '%"></b></i>' +
        '<small>' + r.intake + '/' + r.max + 'g</small>' +
      '</div>';
    }).join('');
    const dayCount = Object.keys(state.dayPlan.meals).length;
    return '<div class="inline-nutrition">' +
      '<div class="inline-nutrition-head"><b>这一餐营养</b><span>膳食宝塔 · 油盐上限 · 估算</span></div>' +
      '<div class="ring-row">' + rings + '</div>' +
      '<div class="inline-group-bars">' + bars + '</div>' +
      '<div class="inline-nutrition-foot">' +
        '<span>' + (dayCount ? '今天已记录 ' + dayCount + ' 餐' : '还没记入今天') + '</span>' +
        '<div><button data-action="record-meal">＋ 记入今天</button>' +
        '<button data-action="nutrition">今天汇总</button></div>' +
      '</div>' +
    '</div>';
  }

  function renderTableHTML(t) {
    const ev = t.evaluation;
    const types = t.types.length ? t.types.join(' + ') : '不限类型';
    const dishHtml = t.dishes.map(function (d, i) {
      const r = d.recipe;
      const scaled = d.scaled;
      const role = RB.ROLE_LABELS[r.role] || r.role;
      const ing = scaled.ingredients.filter(function (x) { return x.main; }).map(function (x) {
        const short = d.ev && d.ev.short && d.ev.short.some(function (s) { return s.n === x.n; });
        return '<span class="' + (short ? 'miss' : '') + '">' + esc(x.n) + ' ' + esc(x.q) + '</span>';
      }).join('');
      const steps = r.steps.map(function (s) {
        return '<div>' + esc(s) + '<small>' + esc(RB.stepCue(s)) + '</small></div>';
      }).join('');
      const refs = RB.refLinks(r.name).map(function (l) {
        return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + l.icon + ' ' + esc(l.label) + '</a>';
      }).join('');
      return '<article class="dish-card" data-cuisine="' + esc(r.cuisine) + '" data-role="' + esc(r.role) + '">' +
        '<div class="dish-head">' +
          '<span class="dish-emoji">' + r.emoji + '</span>' +
          '<div class="dish-title-wrap"><div class="dish-name">' + esc(r.name) + '</div>' +
            '<div class="dish-sub"><span class="role-tag ' + esc(r.role) + '">' + esc(role) + '</span> ' +
              r.time + ' 分钟 · ' + r.calories + ' kcal/份 · ' + scaled.servings + ' 人份</div></div>' +
          '<button class="dish-swap" data-swap="' + i + '">↻ 换一个</button>' +
        '</div>' +
        '<details class="dish-details">' +
          '<summary>食材与做法 <span>点击展开</span></summary>' +
          '<div class="dish-ing">' + ing + '</div>' +
          '<div class="dish-steps">' + steps + '</div>' +
          '<div class="dish-ref">' + refs + '</div>' +
        '</details>' +
      '</article>';
    }).join('');

    const localLines = (t._aiLines || RB.explainTableLocal(t)).map(function (x) {
      return '<p>' + esc(x) + '</p>';
    }).join('');
    const aiBadge = t._aiOnline ? 'DeepSeek' : '本地规则';
    const shop = ev.shopping;
    const total = shop.reduce(function (s, x) { return s + RB.priceOf(x.n); }, 0);
    const summary = shop.length
      ? '<div class="summary-line"><b>还差 ' + shop.length + ' 样</b><small>演示估算 ¥' + total + '</small></div>' +
        '<div class="summary-note">已覆盖 ' + ev.matched.length + '/' + (ev.matched.length + shop.length) + ' 样 · ' +
          '缺：' + shop.map(function (x) { return esc(x.n) + ' ' + esc(x.shopQty); }).join('、') + '</div>' +
        '<button class="shopping-btn" data-action="add-cart">🛒 把缺口加入购物清单 <span>→</span></button>'
      : '<div class="summary-line"><b>食材和数量都够了</b><small>现在就能开做</small></div>' +
        '<div class="summary-note">每人约 ' + ev.perPersonCalories + ' kcal · 蛋白 ' + ev.perPersonProtein + 'g</div>' +
        '<button class="shopping-btn" data-action="open-cart">🛒 查看购物清单 <span>→</span></button>';

    return '<div class="table-wrap">' +
      '<div class="table-top"><div><p class="table-kicker">AI 配好的一餐</p>' +
        '<h2 class="table-title">' + esc(t.meal) + ' · ' + t.people + ' 人 · ' + t.dishes.length + ' 道</h2>' +
        '<p class="table-meta">' + esc(types) + ' · 每人约 ' + ev.perPersonCalories + ' kcal · 蛋白 ' + ev.perPersonProtein + 'g</p>' +
        (t.dishes.length < t.count ? '<p class="table-note">按类型/人数只保留 ' + t.dishes.length + ' 道，避免重复主食</p>' : '') + '</div>' +
        '<div class="table-actions"><button class="table-btn primary" data-action="whole">↻ 换一餐</button>' +
          '<button class="table-btn" data-action="gantt">⏱ 工序</button>' +
          '<button class="table-btn" data-action="generate">重新配</button></div></div>' +
      '<div class="ai-box"><div class="ai-box-head"><b>✨ AI 搭配理由</b><span id="aiBadge">' + aiBadge + '</span></div>' +
        '<div class="ai-lines" id="aiLines">' + localLines + '</div></div>' +
      '<div class="dish-list">' + dishHtml + '</div>' +
      (t.rice ? '<div class="rice-side"><span>🍚 米饭</span><em>默认搭配炒菜 · ' + t.rice.qty + ' 碗</em></div>' : '') +
      renderInlineNutrition(t) +
      '<div class="table-summary">' + summary + '</div>' +
    '</div>';
  }

  /* ---------- AI ---------- */

  function aiKey() {
    const d = new Date();
    return 'rb_v3_ai_' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function aiCount() {
    try { return parseInt(localStorage.getItem(aiKey()) || '0', 10) || 0; } catch (e) { return 0; }
  }
  function bumpAI() {
    try { localStorage.setItem(aiKey(), String(aiCount() + 1)); } catch (e) { /* ignore */ }
  }

  async function callAI(path, payload) {
    if (aiCount() >= AI_LIMIT) throw new Error('daily_limit');
    const ctrl = new AbortController();
    const timer = setTimeout(function () { ctrl.abort(); }, 8000);
    try {
      const res = await fetch(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal
      });
      bumpAI();
      if (!res.ok) throw new Error('status_' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function requestExplain(t) {
    const local = RB.explainTableLocal(t);
    t._aiLines = local;
    t._aiOnline = false;
    const payload = {
      meal: t.meal,
      people: t.people,
      dishes: t.dishes.map(function (d) {
        return {
          name: d.recipe.name,
          role: RB.ROLE_LABELS[d.recipe.role] || d.recipe.role,
          cuisine: d.recipe.cuisine,
          time: d.recipe.time,
          calories: d.recipe.calories
        };
      }),
      missing: t.evaluation.shopping.map(function (x) { return x.n; }),
      perPersonCalories: t.evaluation.perPersonCalories,
      perPersonProtein: t.evaluation.perPersonProtein
    };
    callAI('/api/explain', payload).then(function (data) {
      const lines = Array.isArray(data.bullets) ? data.bullets : (data.text ? String(data.text).split('\n') : []);
      if (!lines.length) throw new Error('bad_response');
      t._aiLines = lines.slice(0, 3);
      t._aiOnline = true;
      if (state.table === t) {
        const linesEl = $('#aiLines');
        if (linesEl) linesEl.innerHTML = t._aiLines.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
        const badge = $('#aiBadge');
        if (badge) badge.textContent = 'DeepSeek';
        setAIState('online');
      }
    }).catch(function () {
      setAIState('local');
      if (state.table === t) {
        const badge = $('#aiBadge');
        if (badge) badge.textContent = '本地规则';
      }
    });
  }

  function parseNL(text) {
    const local = RB.parseTableQuery(text, state);
    const apply = function (data) {
      if (data.meal && RB.MEALS.indexOf(data.meal) !== -1) state.meal = data.meal;
      if (data.people && data.people >= 1 && data.people <= 6) state.people = parseInt(data.people, 10);
      if (data.count && data.count >= 1 && data.count <= 4) state.count = parseInt(data.count, 10);
      if (data.maxTime && data.maxTime >= 5 && data.maxTime <= 180) state.maxTime = parseInt(data.maxTime, 10);
      if (data.taste && ['不限', '咸鲜', '清淡', '香辣', '酸甜'].indexOf(data.taste) !== -1) state.taste = data.taste;
      if (Array.isArray(data.types) && data.types.length) {
        const valid = data.types.filter(function (t) { return RB.CUISINES.indexOf(t) !== -1; });
        if (valid.length) state.types = valid;
      }
      const items = Array.isArray(data.fridgeItems) ? data.fridgeItems : (Array.isArray(data.ingredients) ? data.ingredients : []);
      items.forEach(function (it) { if (it && it.name) addFridgeItem(it, 'set'); });
      if (Array.isArray(data.avoid)) {
        data.avoid.forEach(function (a) {
          if (typeof a === 'string' && a.trim() && state.avoid.indexOf(a.trim()) === -1) {
            state.avoid.push(a.trim().slice(0, 8));
          }
        });
      }
      renderFridge();
      renderControls();
      state.dirty = true;
      updateCta();
      save();
      toast('AI 已识别：' + state.people + ' 人 · ' + state.meal + ' · ' + state.count + ' 道' +
        (state.types.length ? ' · ' + state.types.join('/') : ''));
      generateTable(true);
    };

    callAI('/api/parse', { text: text, current: { meal: state.meal, people: state.people, count: state.count, types: state.types } })
      .then(function (data) { apply(data); })
      .catch(function () { setAIState('local'); apply(local); });
  }

  /* ---------- 购物清单 ---------- */

  function addToCart(name, qty, from) {
    const existing = state.cart.filter(function (c) { return c.name === name; })[0];
    if (existing) { if (from) existing.from = from; return; }
    state.cart.push({ name: name, qty: qty || '1 份', price: RB.priceOf(name), from: from || '' });
  }

  function updateBadges() {
    $('#cartBadge').textContent = state.cart.length;
    $('#cartBadge').hidden = state.cart.length === 0;
    $('#cartTabCount').textContent = state.cart.length;
  }

  function addShopping() {
    if (!state.table) return;
    const shop = state.table.evaluation.shopping;
    if (!shop.length) { openDrawer(); return; }
    shop.forEach(function (x) { addToCart(x.n, x.shopQty, state.table.meal); });
    updateBadges();
    save();
    toast('已加入 ' + shop.length + ' 样食材');
    setTimeout(openDrawer, 250);
  }

  function currentNutrition() {
    return state.table ? RB.tableNutrition(state.table) : null;
  }

  function dayNutrition() {
    ensureDayPlan();
    return RB.sumDayNutrition(state.dayPlan.meals, state.people);
  }

  function openNutrition(mode) {
    ensureDayPlan();
    state.nutritionMode = mode || 'meal';
    renderNutrition();
    nutritionModal.hidden = false;
    document.body.style.overflow = 'hidden';
    lastFocus = document.activeElement;
  }

  function closeNutrition() {
    nutritionModal.hidden = true;
    if (!drawer.classList.contains('open') && aboutModal.hidden && fridgeModal.hidden) {
      document.body.style.overflow = '';
    }
  }

  function nutritionRowHTML(label, row, sub) {
    const pct = Math.max(2, Math.min(100, row.percent || 0));
    return '<div class="nutrition-row ' + row.status + '">' +
      '<div class="nutrition-row-head"><b>' + esc(label) + '</b><span>' + row.intake + 'g / ' +
        (row.max <= 0 ? '0' : (row.min === row.max ? row.max : row.min + '–' + row.max)) + 'g</span></div>' +
      '<div class="nutrition-bar"><i style="width:' + pct + '%"></i></div>' +
      (sub ? '<div class="nutrition-sub">' + sub + '</div>' : '') +
    '</div>';
  }

  function renderNutrition() {
    const body = $('#nutritionBody');
    const isDay = state.nutritionMode === 'day';
    ensureDayPlan();
    const n = isDay ? dayNutrition() : currentNutrition();
    if ((isDay && Object.keys(state.dayPlan.meals).length === 0) || (!isDay && (!n || !state.table))) {
      body.innerHTML = '<div class="nutrition-empty"><div style="font-size:30px">📊</div><p>' +
        (isDay ? '今天还没有记录任何一餐。<br>回到“这一餐”，点“把这餐记入今天”。' : '先配一餐，再看营养统计。<br>系统会按食材和烹饪方式估算膳食宝塔与油盐。') +
        '</p></div>';
      return;
    }
    const people = isDay ? state.people : n.people;
    const stats = RB.nutritionRows(n, isDay ? 'day' : 'meal', people, state.profile);
    const mealCount = Object.keys(state.dayPlan.meals).length;
    const head = isDay
      ? '今天 · 已记录 ' + mealCount + ' 餐'
      : (n.meal + ' · ' + people + ' 人');
    const cal = isDay ? n.totalCalories : n.totalCalories;
    const protein = isDay ? n.totalProtein : n.totalProtein;
    const per = isDay ? n.caloriesPerPerson : n.caloriesPerPerson;
    const perProtein = isDay ? n.proteinPerPerson : n.proteinPerPerson;
    const rows = stats.rows.map(function (r) {
      return nutritionRowHTML(r.label, r, r.sub);
    }).join('');
    const oil = stats.oil, salt = stats.salt;
    const mealNames = ['早餐', '午餐', '晚餐'];
    const mealChips = mealNames.map(function (m) {
      const done = !!state.dayPlan.meals[m];
      return '<button type="button" class="' + (done ? 'done' : '') + '">' + m + (done ? ' ✓' : '') + '</button>';
    }).join('');
    const actions = isDay
      ? '<div class="nutrition-actions"><button class="ghost" data-nutrition-tab="meal">回到这一餐</button></div>'
      : '<div class="nutrition-actions"><button data-nutrition-record>＋ 把这餐记入今天（' + esc(state.meal) + '）</button>' +
        '<button class="ghost" data-nutrition-tab="day">看今天的汇总</button></div>';
    body.innerHTML =
      '<div class="nutrition-headline"><b>' + esc(head) + '</b><span>合计 ' + Math.round(cal) + ' kcal · 蛋白 ' + Math.round(protein) + 'g</span></div>' +
      '<div class="nutrition-sub" style="margin:-4px 0 10px">每人约 ' + Math.round(per) + ' kcal · 蛋白 ' + Math.round(perProtein) + 'g · 油盐为估算</div>' +
      '<div class="nutrition-meals">' + mealChips + '</div>' +
      '<div class="nutrition-pyramid-title">膳食宝塔 · 分层看这一餐</div>' +
      '<div class="nutrition-levels">' + rows + '</div>' +
      '<div class="nutrition-oil">' +
        nutritionRowHTML('油（限制）', oil) +
        nutritionRowHTML('盐（限制）', salt) +
      '</div>' +
      actions;
  }

  function recordMeal() {
    if (!state.table) return;
    const n = currentNutrition();
    if (!n) return;
    ensureDayPlan();
    const meal = state.table.meal || state.meal;
    state.dayPlan.meals[meal] = Object.assign({}, n, {
      meal: meal,
      dishes: state.table.dishes.map(function (d) { return d.recipe.name; }),
      ts: Date.now()
    });
    state.nutritionMode = 'day';
    save();
    renderNutrition();
    toast('已把「' + meal + '」记入今天');
  }

  function openGantt(table) {
    const t = table || state.table;
    if (!t || !t.dishes.length) return;
    state.ganttTable = t;
    renderGantt(t);
    ganttModal.hidden = false;
    document.body.style.overflow = 'hidden';
    lastFocus = document.activeElement;
  }

  function closeGantt() {
    ganttModal.hidden = true;
    if (!drawer.classList.contains('open') && aboutModal.hidden && fridgeModal.hidden && nutritionModal.hidden) {
      document.body.style.overflow = '';
    }
  }

  function renderGantt(t) {
    const g = RB.buildGantt(t);
    const total = Math.max(10, Math.ceil(g.total / 10) * 10);
    const tickStep = total > 60 ? 10 : 5;
    const ticks = [];
    for (let m = 0; m <= total; m += tickStep) {
      ticks.push('<span style="left:' + (m / total * 100) + '%"' + (m === total ? ' class="last"' : '') + '>' + m + (m === total ? ' 分' : '') + '</span>');
    }
    const nums = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧'];
    const groups = [];
    if (t.rice) {
      groups.push({ name: '米饭', emoji: '🍚', tasks: g.tasks.filter(function (x) { return x.dishIndex === -1; }) });
    }
    t.dishes.forEach(function (d, i) {
      groups.push({
        name: d.recipe.name, emoji: d.recipe.emoji,
        tasks: g.tasks.filter(function (x) { return x.dishIndex === i; })
      });
    });

    const chartRows = [];
    const stepBlocks = [];
    groups.forEach(function (grp) {
      const bars = grp.tasks.map(function (x) {
        const left = x.start / total * 100;
        const width = Math.max(1.8, x.dur / total * 100);
        const short = x.step.replace(/[。；;，,]/g, '').slice(0, 9);
        const label = (nums[x.stepIndex] || '') + short;
        return '<div class="gantt-task" style="left:' + left + '%;width:' + width + '%;background:' + x.color + '" ' +
          'title="' + esc(x.dish + ' · ' + x.step + '（' + x.start + '–' + x.end + ' 分钟，' + g.laneLabels[x.resource] + '）') + '">' +
          esc(label) + '</div>';
      }).join('');
      const detail = grp.tasks.map(function (x) {
        return '<div class="gantt-step">' +
          '<span class="gantt-num" style="background:' + x.color + '">' + (nums[x.stepIndex] || '') + '</span>' +
          '<span class="gantt-step-text">' + esc(x.step) + '</span>' +
          '<span class="gantt-step-meta">' + x.start + '–' + x.end + '′ · ' + esc(g.laneLabels[x.resource]) + '</span>' +
        '</div>';
      }).join('');
      const sum = grp.tasks.reduce(function (s, x) { return s + x.dur; }, 0);
      chartRows.push('<div class="gantt-dish-row">' +
        '<div class="gantt-dish-label"><b>' + grp.emoji + ' ' + esc(grp.name) + '</b><small>' + grp.tasks.length + ' 步 · 约 ' + Math.round(sum) + ' 分钟</small></div>' +
        '<div class="gantt-dish-track">' + bars + '</div>' +
      '</div>');
      stepBlocks.push('<div class="gantt-step-group"><b>' + grp.emoji + ' ' + esc(grp.name) + '</b>' + detail + '</div>');
    });

    const legend = Object.keys(g.laneLabels).map(function (k) {
      return '<span><i style="background:' + g.resourceColors[k] + '"></i>' + esc(g.laneLabels[k]) + '</span>';
    }).join('');

    $('#ganttBody').innerHTML =
      '<div class="gantt-summary">' +
        '<div class="gantt-stat good"><b>' + Math.round(g.total) + ' 分钟</b><span>并行后总耗时</span></div>' +
        '<div class="gantt-stat"><b>' + Math.round(g.sequential) + ' 分钟</b><span>一道一道做的顺序耗时</span></div>' +
        '<div class="gantt-stat good"><b>省 ' + Math.round(g.saved) + ' 分钟</b><span>可重叠出来的时间</span></div>' +
      '</div>' +
      '<div class="gantt-legend">' + legend + '</div>' +
      '<div class="gantt-help">行 = 菜品 · 色块 = 工序 · 颜色 = 占用资源</div>' +
      '<div class="gantt-chart"><div class="gantt-inner">' +
        '<div class="gantt-axis">' + ticks.join('') + '</div>' +
        chartRows.join('') +
      '</div></div>' +
      '<div class="gantt-steps">' + stepBlocks.join('') + '</div>' +
      '<div class="gantt-tips"><b>时间最小化顺序：</b>先把米饭/炖汤/需要腌制的东西上火；等待时切配其他菜；灶台只做必须连续加热的步骤；最后统一收汁/装盘。</div>';
  }

  function openFridge() {
    renderFridge();
    renderLedger();
    renderFridgeSummary();
    fridgeModal.hidden = false;
    document.body.style.overflow = 'hidden';
    lastFocus = document.activeElement;
  }

  function closeFridge() {
    if (state.pendingChange) { state.pendingChange = null; renderFridge(); renderChangeBar(); }
    fridgeModal.hidden = true;
    if (!drawer.classList.contains('open') && aboutModal.hidden) document.body.style.overflow = '';
  }

  function openDrawer() {
    renderDrawer();
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('show'); drawer.classList.add('open'); });
    drawer.setAttribute('aria-hidden', 'false');
    lastFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { drawer.focus({ preventScroll: true }); }, 100);
  }
  function closeDrawer() {
    scrim.classList.remove('show');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(function () { scrim.hidden = true; }, 260);
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function renderDrawer() {
    updateBadges();
    if (!state.cart.length) {
      $('#drawerBody').innerHTML = '<div class="drawer-empty"><div class="big">🛒</div><h4>购物清单是空的</h4><p>配好一餐后，点“把缺口加入购物清单”，这里会集中显示还差什么。</p></div>';
      $('#drawerFoot').innerHTML = '';
      return;
    }
    const total = state.cart.reduce(function (s, c) { return s + c.price; }, 0);
    $('#drawerBody').innerHTML = '<div class="cart-list">' + state.cart.map(function (c) {
      return '<div class="cart-item">' +
        '<span class="ci-emoji">' + emojiOf(c.name) + '</span>' +
        '<div><span class="ci-name">' + esc(c.name) + '</span><span class="ci-from">' + esc(c.from || '手动添加') + '</span></div>' +
        '<span class="ci-qty">' + esc(c.qty) + '</span><span class="ci-price">¥' + c.price + '</span>' +
      '</div>';
    }).join('') + '</div>';
    $('#drawerFoot').innerHTML = '<div class="drawer-total"><span>预计 ' + state.cart.length + ' 样 · 演示估算</span><b>¥' + total + '</b></div>' +
      '<button class="btn-dark" id="goFresh">🛵 去生鲜 App 一键买齐</button>' +
      '<div class="drawer-subactions"><button class="btn-ghost" id="clearCart">清空清单</button></div>' +
      '<p class="drawer-note">演示：真实版本会跳转合作生鲜平台，按成交抽佣；推荐排序不受佣金影响。</p>';
  }

  /* ---------- 事件 ---------- */

  function bind() {
    $('#profileChips').addEventListener('click', function (e) {
      const b = e.target.closest('[data-profile]'); if (!b) return;
      const key = b.getAttribute('data-profile');
      const p = RB.PROFILES[key]; if (!p) return;
      /* 档案只影响推荐权重，不覆盖用户已经选好的人数/餐次/类型/道数 */
      state.profile = state.profile === key ? null : key;
      state.dirty = true;
      renderControls();
      updateCta();
      save();
      toast(state.profile ? ('已选「' + p.label + '」：只影响推荐权重') : '已取消用户档案');
    });

    $('#mealSeg').addEventListener('click', function (e) {
      const dayBtn = e.target.closest('[data-day-plan]');
      if (dayBtn) {
        state.planMode = 'day';
        state.status = 'idle';
        state.dirty = true;
        renderControls();
        renderStage();
        save();
        return;
      }
      const b = e.target.closest('[data-meal]'); if (!b) return;
      state.meal = b.getAttribute('data-meal');
      state.planMode = 'single';
      if (state.status === 'day-result' || state.status === 'day-thinking') state.status = 'idle';
      state.dirty = true; renderControls(); renderStage(); save();
    });
    $('#countSeg').addEventListener('click', function (e) {
      const b = e.target.closest('[data-count]'); if (!b) return;
      state.count = parseInt(b.getAttribute('data-count'), 10);
      state.dirty = true; renderControls(); save();
    });
    $('#typeChips').addEventListener('click', function (e) {
      const b = e.target.closest('[data-type]'); if (!b) return;
      const t = b.getAttribute('data-type');
      const i = state.types.indexOf(t);
      if (i === -1) state.types.push(t); else state.types.splice(i, 1);
      state.dirty = true; renderControls(); save();
    });
    $('#peopleMinus').addEventListener('click', function () {
      if (state.people <= 1) return;
      state.people -= 1;
      state.dirty = true;
      renderControls();
      if (state.table) {
        state.table.people = state.people;
        state.table.dishes.forEach(function (d) {
          d.scaled = RB.scaleRecipe(d.recipe, state.people);
          d.ev = RB.evaluate(d.scaled, state);
        });
        state.table.evaluation = RB.evaluateTable(state.table.dishes, state);
        renderStage();
      }
      save();
    });
    $('#peoplePlus').addEventListener('click', function () {
      if (state.people >= 6) return;
      state.people += 1;
      state.dirty = true;
      renderControls();
      if (state.table) {
        state.table.people = state.people;
        state.table.dishes.forEach(function (d) {
          d.scaled = RB.scaleRecipe(d.recipe, state.people);
          d.ev = RB.evaluate(d.scaled, state);
        });
        state.table.evaluation = RB.evaluateTable(state.table.dishes, state);
        renderStage();
      }
      save();
    });
    $('#tasteSel').addEventListener('change', function (e) {
      state.taste = e.target.value; state.dirty = true; updateCta(); save();
    });
    $('#timeSel').addEventListener('change', function (e) {
      state.maxTime = e.target.value === 'any' ? null : parseInt(e.target.value, 10);
      state.dirty = true; updateCta(); save();
    });
    $('#avoidChips').addEventListener('click', function (e) {
      const b = e.target.closest('[data-avoid]'); if (!b) return;
      const a = b.getAttribute('data-avoid');
      const i = state.avoid.indexOf(a);
      if (i === -1) state.avoid.push(a); else state.avoid.splice(i, 1);
      state.dirty = true; renderControls(); save();
    });
    $('#avoidForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const input = $('#avoidInput');
      const raw = input.value.trim();
      if (!raw) { input.focus(); return; }
      const value = raw.slice(0, 8);
      if (state.avoid.indexOf(value) === -1) state.avoid.push(value);
      state.dirty = true;
      renderControls();
      save();
      input.value = '';
      toast('已加入忌口：' + value);
    });

    $('#tableBtn').addEventListener('click', startPlan);

    $('#quickGrid').addEventListener('click', function (e) {
      const b = e.target.closest('[data-add]'); if (!b) return;
      const name = b.getAttribute('data-add');
      if (findFridge(name)) { toast('冰箱里已经有' + name + '，可以直接改数量'); return; }
      queueChange({ type: 'add', name: name, before: 0, after: RB.defaultQty(name), unit: RB.defaultUnit(name), custom: false });
    });
    $('#fridgeList').addEventListener('click', function (e) {
      const row = e.target.closest('.fridge-item'); if (!row) return;
      const name = row.getAttribute('data-name');
      const item = findFridge(name); if (!item) return;
      const before = item.qty;
      if (e.target.closest('[data-qty-dec]')) {
        const step = RB.unitStep(item.unit);
        if (item.qty <= RB.minQty(item.unit)) return;
        const after = Math.max(RB.minQty(item.unit), Math.round((item.qty - step) * 100) / 100);
        queueChange({ type: 'delta', name: name, before: before, after: after, unit: item.unit });
      } else if (e.target.closest('[data-qty-inc]')) {
        const after = Math.round((item.qty + RB.unitStep(item.unit)) * 100) / 100;
        queueChange({ type: 'delta', name: name, before: before, after: after, unit: item.unit });
      } else if (e.target.closest('[data-remove]')) {
        queueChange({ type: 'remove', name: name, before: before, after: 0, unit: item.unit });
      }
    });
    $('#fridgeList').addEventListener('change', function (e) {
      const input = e.target.closest('[data-qty-input]'); if (!input) return;
      const row = input.closest('.fridge-item'); if (!row) return;
      const item = findFridge(row.getAttribute('data-name')); if (!item) return;
      let q = parseFloat(input.value);
      if (!isFinite(q) || q <= 0) q = item.qty;
      const before = item.qty;
      const after = Math.max(RB.minQty(item.unit), Math.round(q * 100) / 100);
      if (after !== before) queueChange({ type: 'set', name: item.name, before: before, after: after, unit: item.unit });
      else renderFridge();
    });
    $('#fridgeList').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.closest('[data-qty-input]')) { e.preventDefault(); e.target.blur(); }
    });
    $('#customForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const nameInput = $('#customName');
      const raw = nameInput.value.trim();
      if (!raw) { toast('先写个食材名吧'); nameInput.focus(); return; }
      if (/时间|分钟|小时|快一点|简单|方便|健康|减脂|低卡|少油|少盐|清淡|随便|看着办/.test(raw)) {
        toast('这是要求，不是食材；请在上方条件里设置');
        nameInput.focus();
        return;
      }
      const known = RB.normalizeIngredient(raw);
      const name = known || raw.slice(0, 10);
      const qty = parseFloat($('#customQty').value) || 1;
      const unit = $('#customUnit').value || '份';
      const existing = findFridge(name);
      let before = 0, after = qty, useUnit = unit;
      if (existing) {
        if (existing.unit === unit) { before = existing.qty; after = Math.round((before + qty) * 100) / 100; useUnit = existing.unit; }
        else { before = 0; after = qty; useUnit = unit; }
      }
      queueChange({ type: 'add', name: name, before: before, after: after, unit: useUnit, custom: !known });
      nameInput.value = ''; $('#customQty').value = 1; nameInput.focus();
    });
    $('#nlForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const input = $('#nlText');
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      parseNL(text);
      input.value = '';
    });
    $('#clearFridgeBtn').addEventListener('click', function () {
      if (!state.fridge.length) return;
      queueChange({ type: 'clear', name: '', before: null, after: null, unit: '' });
    });
    $('#fridgeOpenBtn').addEventListener('click', openFridge);
    $('#changeConfirm').addEventListener('click', confirmChange);
    $('#changeCancel').addEventListener('click', cancelChange);
    $('#staleCheck').addEventListener('click', openFridge);
    $('#confirmStock').addEventListener('click', function () {
      recordLedger('check', '', null, null, '');
      renderFridgeSummary();
      toast('已确认：冰箱没有变化');
      closeFridge();
    });

    stageEl.addEventListener('click', function (e) {
      const dg = e.target.closest('[data-day-gantt]');
      if (dg && state.dayResult) {
        const idx = parseInt(dg.getAttribute('data-day-gantt'), 10);
        if (state.dayResult.tables[idx]) openGantt(state.dayResult.tables[idx]);
        return;
      }
      const b = e.target.closest('[data-action]');
      const sw = e.target.closest('[data-swap]');
      if (sw) { swapDish(parseInt(sw.getAttribute('data-swap'), 10)); return; }
      if (!b) return;
      const a = b.getAttribute('data-action');
      if (a === 'generate') startPlan();
      else if (a === 'whole') reshuffle();
      else if (a === 'add-cart') addShopping();
      else if (a === 'open-cart') openDrawer();
      else if (a === 'nutrition') openNutrition('meal');
      else if (a === 'record-meal') recordMeal();
      else if (a === 'day-again') generateDay();
      else if (a === 'day-adopt') adoptDay();
      else if (a === 'gantt') openGantt(state.table);

    });

    $('#cartBtn').addEventListener('click', openDrawer);
    $('#drawerClose').addEventListener('click', closeDrawer);
    scrim.addEventListener('click', closeDrawer);
    $('#drawer').addEventListener('click', function (e) {
      if (e.target.closest('#goFresh')) {
        const total = state.cart.reduce(function (s, c) { return s + c.price; }, 0);
        toast('演示：将跳转生鲜平台，结算 ¥' + total);
      }
      if (e.target.closest('#clearCart')) {
        state.cart = []; updateBadges(); renderDrawer(); save(); toast('购物清单已清空');
      }
    });

    $('#nutritionModal').addEventListener('click', function (e) {
      const tab = e.target.closest('[data-nutrition-tab]');
      if (tab) {
        state.nutritionMode = tab.getAttribute('data-nutrition-tab');
        renderNutrition();
        return;
      }
      if (e.target.closest('[data-nutrition-record]')) recordMeal();
    });

    $('#aboutBtn').addEventListener('click', function () {
      aboutModal.hidden = false; document.body.style.overflow = 'hidden'; lastFocus = document.activeElement;
    });
    $$('[data-close]').forEach(function (el) {
      el.addEventListener('click', function () {
        const id = el.getAttribute('data-close');
        if (id === 'fridgeModal') { closeFridge(); return; }
        if (id === 'nutritionModal') { closeNutrition(); return; }
        if (id === 'ganttModal') { closeGantt(); return; }
        const modal = id ? $('#' + id) : null;
        if (modal) modal.hidden = true;
        if (!drawer.classList.contains('open') && aboutModal.hidden && fridgeModal.hidden && nutritionModal.hidden) {
          document.body.style.overflow = '';
        }
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!ganttModal.hidden) { closeGantt(); }
      else if (!nutritionModal.hidden) { closeNutrition(); }
      else if (!fridgeModal.hidden) { closeFridge(); }
      else if (!aboutModal.hidden) { aboutModal.hidden = true; document.body.style.overflow = ''; }
      else if (drawer.classList.contains('open')) closeDrawer();
    });

    $('#hardReset') && $('#hardReset').addEventListener('click', function () {
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      location.reload();
    });
  }

  function init() {
    load();
    ensureDayPlan();
    if (!state.ledger.length) {
      state.ledger = [{ type: 'init', name: '', before: null, after: null, delta: null, unit: '', note: '', ts: Date.now() }];
      state.lastCheckedAt = Date.now();
    }
    $('#recipeTotal').textContent = RB.RECIPES.length;
    setAIState('unknown');
    renderQuick();
    renderCustomUnits();
    renderFridge();
    renderLedger();
    renderControls();
    renderStage();
    updateBadges();
    bind();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
