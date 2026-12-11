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
    status: 'idle',
    dirty: false
  };

  const stageEl = $('#stage');
  const toastEl = $('#toast');
  const drawer = $('#drawer');
  const scrim = $('#scrim');
  const aboutModal = $('#aboutModal');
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

  function normalizeFridge(items) {
    const map = new Map();
    (items || []).forEach(function (raw) {
      if (!raw || !raw.name) return;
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
        types: state.types, count: state.count, taste: state.taste,
        maxTime: state.maxTime, avoid: state.avoid, seed: state.seed, cart: state.cart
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
      if (RB.MEALS.indexOf(d.meal) !== -1) state.meal = d.meal;
      if (typeof d.people === 'number') state.people = Math.max(1, Math.min(6, d.people));
      if (typeof d.count === 'number') state.count = Math.max(1, Math.min(4, d.count));
      if (Array.isArray(d.types)) state.types = d.types.filter(function (t) { return RB.CUISINES.indexOf(t) !== -1; });
      if (['不限', '咸鲜', '清淡', '香辣', '酸甜'].indexOf(d.taste) !== -1) state.taste = d.taste;
      if (d.maxTime === null || typeof d.maxTime === 'number') state.maxTime = d.maxTime;
      if (Array.isArray(d.avoid)) state.avoid = d.avoid.filter(function (a) { return RB.AVOIDS.indexOf(a) !== -1; });
      if (typeof d.seed === 'number') state.seed = d.seed;
      if (Array.isArray(d.cart)) {
        state.cart = d.cart.filter(function (c) { return c && c.name && typeof c.price === 'number'; }).map(function (c) {
          return { name: c.name, qty: c.qty || '1 份', price: c.price, from: c.from || '' };
        });
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------- 冰箱 ---------- */

  function renderFridge() {
    const wrap = $('#fridgeList');
    if (!state.fridge.length) {
      wrap.innerHTML = '<span class="empty-line">冰箱还是空的，先加几样食材 →</span>';
    } else {
      wrap.innerHTML = state.fridge.map(function (item) {
        const step = RB.unitStep(item.unit);
        return '<div class="fridge-item' + (item.custom ? ' custom' : '') + '" data-name="' + esc(item.name) + '">' +
          '<span class="fi-emoji">' + emojiOf(item.name) + '</span>' +
          '<span class="fi-name" title="' + esc(item.name) + '">' + esc(item.name) + '</span>' +
          '<div class="qty">' +
            '<button class="qty-btn" data-qty-dec aria-label="减少 ' + esc(item.name) + '">−</button>' +
            '<input class="qty-input" data-qty-input type="number" inputmode="decimal" value="' + item.qty + '" min="' + RB.minQty(item.unit) + '" step="any" aria-label="' + esc(item.name) + '数量">' +
            '<span class="qty-unit">' + esc(item.unit) + '</span>' +
            '<button class="qty-btn" data-qty-inc aria-label="增加 ' + esc(item.name) + '">＋</button>' +
          '</div>' +
          '<button class="fi-remove" data-remove="' + esc(item.name) + '" aria-label="移除 ' + esc(item.name) + '">✕</button>' +
        '</div>';
      }).join('');
    }
    $('#fridgeCount').textContent = state.fridge.length + ' 样';
    $('#clearFridgeBtn').hidden = state.fridge.length === 0;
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
    $('#mealSeg').innerHTML = RB.MEALS.map(function (m) {
      return '<button class="seg-btn' + (state.meal === m ? ' active' : '') + '" data-meal="' + m + '">' + m + '</button>';
    }).join('');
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
    $('#avoidChips').innerHTML = RB.AVOIDS.map(function (a) {
      const on = state.avoid.indexOf(a) !== -1;
      return '<button class="avoid-chip" data-avoid="' + esc(a) + '" aria-pressed="' + on + '">' + esc(a) + '</button>';
    }).join('');
    $('#avoidCount').textContent = state.avoid.length ? '(' + state.avoid.length + ')' : '';
    updateCta();
  }

  function updateCta() {
    const box = $('#tableBtn');
    box.disabled = state.fridge.length === 0;
    const typeText = state.types.length ? state.types.join(' + ') : '不限类型';
    $('#tableHint').textContent = state.dirty
      ? '条件已更新 · 重新配一桌'
      : state.people + ' 人 · ' + state.meal + ' · ' + state.count + ' 道 · ' + typeText;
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

  function generateTable(quick) {
    if (!state.fridge.length) { toast('先往冰箱里放点食材吧'); return; }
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

  function renderStage() {
    if (state.status === 'thinking') {
      stageEl.innerHTML = '<div class="v3-thinking"><div class="box">🍽</div><h3>正在配这一桌…</h3><p>先看食材和人数，再按荤素/汤/主食搭配</p></div>';
      return;
    }
    if (state.status === 'empty' || (state.status === 'result' && !state.table)) {
      stageEl.innerHTML = '<div class="v3-empty"><div class="big">🥲</div><h3>这一桌暂时配不出来</h3><p>可能忌口太多，或所选类型没有合适的菜。放宽一个条件再试试。</p></div>';
      return;
    }
    if (state.status !== 'result' || !state.table) {
      stageEl.innerHTML = '<div class="table-idle">' +
        '<div class="plates"><div class="plate p1">🥦</div><div class="plate p2">🍲</div><div class="plate p3">🍚</div></div>' +
        '<h3>今晚这一桌，交给 AI 搭配</h3>' +
        '<p>左边选餐次、人数、想吃的类型和道数。<br>系统会在你的食材里配一桌荤素/汤/主食。</p>' +
        '<div class="hint-row"><span>4 人 3 菜</span><span>早餐放宽结构</span><span>合并购物清单</span></div>' +
        '<button class="idle-cta" data-action="generate" style="margin-top:18px">🍽 配一桌菜</button>' +
      '</div>';
      return;
    }
    stageEl.innerHTML = renderTableHTML(state.table);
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
      return '<article class="dish-card">' +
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
      '<div class="table-top"><div><p class="table-kicker">AI 配好的一桌</p>' +
        '<h2 class="table-title">' + esc(t.meal) + ' · ' + t.people + ' 人 · ' + t.count + ' 道</h2>' +
        '<p class="table-meta">' + esc(types) + ' · 每人约 ' + ev.perPersonCalories + ' kcal · 蛋白 ' + ev.perPersonProtein + 'g</p></div>' +
        '<div class="table-actions"><button class="table-btn primary" data-action="whole">↻ 换一桌</button>' +
          '<button class="table-btn" data-action="generate">重新配</button></div></div>' +
      '<div class="ai-box"><div class="ai-box-head"><b>✨ AI 搭配理由</b><span id="aiBadge">' + aiBadge + '</span></div>' +
        '<div class="ai-lines" id="aiLines">' + localLines + '</div></div>' +
      '<div class="dish-list">' + dishHtml + '</div>' +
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
      if (Array.isArray(data.types) && data.types.length) {
        const valid = data.types.filter(function (t) { return RB.CUISINES.indexOf(t) !== -1; });
        if (valid.length) state.types = valid;
      }
      const items = Array.isArray(data.fridgeItems) ? data.fridgeItems : (Array.isArray(data.ingredients) ? data.ingredients : []);
      items.forEach(function (it) { if (it && it.name) addFridgeItem(it, 'set'); });
      if (Array.isArray(data.avoid)) {
        data.avoid.forEach(function (a) { if (RB.AVOIDS.indexOf(a) !== -1 && state.avoid.indexOf(a) === -1) state.avoid.push(a); });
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
      $('#drawerBody').innerHTML = '<div class="drawer-empty"><div class="big">🛒</div><h4>购物清单是空的</h4><p>配好一桌菜后，点“把缺口加入购物清单”，这里会集中显示还差什么。</p></div>';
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
    $('#mealSeg').addEventListener('click', function (e) {
      const b = e.target.closest('[data-meal]'); if (!b) return;
      state.meal = b.getAttribute('data-meal');
      state.dirty = true; renderControls(); save();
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
    $('#tableBtn').addEventListener('click', function () { generateTable(false); });

    $('#quickGrid').addEventListener('click', function (e) {
      const b = e.target.closest('[data-add]'); if (!b) return;
      const name = b.getAttribute('data-add');
      if (findFridge(name)) { toast('冰箱里已经有' + name + '，可以直接改数量'); return; }
      addFridgeItem({ name: name, qty: RB.defaultQty(name), unit: RB.defaultUnit(name) }, 'add');
      state.dirty = true; renderFridge(); refreshTableEval(); updateCta(); save();
    });
    $('#fridgeList').addEventListener('click', function (e) {
      const row = e.target.closest('.fridge-item'); if (!row) return;
      const name = row.getAttribute('data-name');
      const item = findFridge(name); if (!item) return;
      if (e.target.closest('[data-qty-dec]')) {
        const step = RB.unitStep(item.unit);
        if (item.qty <= RB.minQty(item.unit)) return;
        item.qty = Math.max(RB.minQty(item.unit), Math.round((item.qty - step) * 100) / 100);
      } else if (e.target.closest('[data-qty-inc]')) {
        item.qty = Math.round((item.qty + RB.unitStep(item.unit)) * 100) / 100;
      } else if (e.target.closest('[data-remove]')) {
        state.fridge = state.fridge.filter(function (x) { return x.name !== name; });
      } else return;
      state.dirty = true; renderFridge(); refreshTableEval(); save();
    });
    $('#fridgeList').addEventListener('change', function (e) {
      const input = e.target.closest('[data-qty-input]'); if (!input) return;
      const row = input.closest('.fridge-item'); if (!row) return;
      const item = findFridge(row.getAttribute('data-name')); if (!item) return;
      let q = parseFloat(input.value);
      if (!isFinite(q) || q <= 0) q = item.qty;
      item.qty = Math.max(RB.minQty(item.unit), Math.round(q * 100) / 100);
      state.dirty = true; renderFridge(); refreshTableEval(); save();
    });
    $('#fridgeList').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.closest('[data-qty-input]')) { e.preventDefault(); e.target.blur(); }
    });
    $('#customForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const nameInput = $('#customName');
      const raw = nameInput.value.trim();
      if (!raw) { toast('先写个食材名吧'); nameInput.focus(); return; }
      const known = RB.normalizeIngredient(raw);
      const name = known || raw.slice(0, 10);
      const qty = parseFloat($('#customQty').value) || 1;
      const unit = $('#customUnit').value || '份';
      const res = addFridgeItem({ name: name, qty: qty, unit: unit, custom: !known }, 'add');
      state.dirty = true; renderFridge(); refreshTableEval(); save();
      toast((res.added ? '已加入 ' : '已累加 ') + name + ' · ' + RB.formatQty(res.item.qty, res.item.unit));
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
      state.fridge = []; state.table = null; state.status = 'idle'; state.dirty = true;
      renderFridge(); renderStage(); save();
    });

    stageEl.addEventListener('click', function (e) {
      const b = e.target.closest('[data-action]');
      const sw = e.target.closest('[data-swap]');
      if (sw) { swapDish(parseInt(sw.getAttribute('data-swap'), 10)); return; }
      if (!b) return;
      const a = b.getAttribute('data-action');
      if (a === 'generate') generateTable(false);
      else if (a === 'whole') reshuffle();
      else if (a === 'add-cart') addShopping();
      else if (a === 'open-cart') openDrawer();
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

    $('#aboutBtn').addEventListener('click', function () {
      aboutModal.hidden = false; document.body.style.overflow = 'hidden'; lastFocus = document.activeElement;
    });
    $$('[data-close]').forEach(function (el) {
      el.addEventListener('click', function () {
        aboutModal.hidden = true;
        if (!drawer.classList.contains('open')) document.body.style.overflow = '';
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!aboutModal.hidden) { aboutModal.hidden = true; document.body.style.overflow = ''; }
      else if (drawer.classList.contains('open')) closeDrawer();
    });

    $('#hardReset') && $('#hardReset').addEventListener('click', function () {
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      location.reload();
    });
  }

  function init() {
    load();
    $('#recipeTotal').textContent = RB.RECIPES.length;
    setAIState('unknown');
    renderQuick();
    renderCustomUnits();
    renderFridge();
    renderControls();
    renderStage();
    updateBadges();
    bind();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
