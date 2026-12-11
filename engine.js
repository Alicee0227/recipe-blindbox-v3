/* 菜谱盲盒 · 推荐引擎（本地规则版）
 * 生产环境可替换为：LLM 结构化解析 + 菜谱召回 + 约束求解 + 排序模型。
 * 这里用可解释的规则模拟同一套产品逻辑，保证面试演示离线可跑。
 */
(function (root) {
  'use strict';
  const RB = root.RB;

  /* ---------- 工具 ---------- */

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 100000) / 100000;
  }

  const ALIAS_ENTRIES = [];
  Object.keys(RB.ALIASES).forEach(function (key) {
    RB.ALIASES[key].forEach(function (alias) {
      ALIAS_ENTRIES.push({ key: key, alias: alias });
    });
  });
  ALIAS_ENTRIES.sort(function (a, b) { return b.alias.length - a.alias.length; });

  RB.normalizeIngredient = function (raw) {
    if (!raw) return null;
    const s = String(raw).replace(/[\s,，、。；;！!？?]/g, '');
    for (let i = 0; i < ALIAS_ENTRIES.length; i++) {
      if (s.indexOf(ALIAS_ENTRIES[i].alias) !== -1) return ALIAS_ENTRIES[i].key;
    }
    return null;
  };

  /* ---------- 数量与单位 ---------- */

  const COUNT_UNITS = ['个', '颗', '根', '把', '盒', '袋', '瓶', '块', '片', '条', '碗', '罐', '朵', '瓣', '份', '勺', '撮', '头', '张'];
  const UNIT_PATTERN = '个|颗|根|把|盒|袋|瓶|块|片|条|碗|罐|朵|瓣|份|勺|撮|头|张|kg|g|毫升|ml|L|升|斤|两';
  const NUMBER_WORDS = { '半': 0.5, '一': 1, '二': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10 };

  function normalizeUnit(unit) {
    const map = { '克': 'g', '千克': 'kg', '公斤': 'kg', '毫升': 'ml', '升': 'L' };
    return map[unit] || unit || null;
  }

  function unitsCompatible(a, b) {
    if (!a || !b) return false;
    if (a === b) return true;
    const weight = ['g', 'kg', '斤', '两'];
    const volume = ['ml', 'L'];
    if (weight.indexOf(a) !== -1 && weight.indexOf(b) !== -1) return true;
    if (volume.indexOf(a) !== -1 && volume.indexOf(b) !== -1) return true;
    /* 个 / 颗 可以互认；片、朵、把、条等必须同单位，避免「1 颗生菜 vs 4 片」误判 */
    if ((a === '个' || a === '颗') && (b === '个' || b === '颗')) return true;
    return false;
  }

  function toBase(qty, unit) {
    if (unit === 'kg') return { qty: qty * 1000, kind: 'weight' };
    if (unit === 'g') return { qty: qty, kind: 'weight' };
    if (unit === '斤') return { qty: qty * 500, kind: 'weight' };
    if (unit === '两') return { qty: qty * 50, kind: 'weight' };
    if (unit === 'L') return { qty: qty * 1000, kind: 'volume' };
    if (unit === 'ml') return { qty: qty, kind: 'volume' };
    if (COUNT_UNITS.indexOf(unit) !== -1) return { qty: qty, kind: 'count' };
    return { qty: qty, kind: 'other' };
  }

  RB.parseAmount = function (raw) {
    if (raw == null) return null;
    let s = String(raw).trim().replace(/\s+/g, '');
    if (!s || /大约|约|适量|少许|若干|按需|几/.test(s)) return null;
    s = s.replace(/^小半/, '半');
    let num = null;
    let rest = '';
    const arabic = s.match(/^(\d+(?:\.\d+)?)/);
    if (arabic) {
      num = parseFloat(arabic[1]);
      rest = s.slice(arabic[1].length);
    } else {
      const cn = s.match(/^(半|一|二|两|三|四|五|六|七|八|九|十)/);
      if (!cn) return null;
      num = NUMBER_WORDS[cn[1]];
      rest = s.slice(cn[1].length);
    }
    rest = rest.replace(/^[大小]/, '');
    const um = rest.match(new RegExp('^(' + UNIT_PATTERN + ')'));
    if (!um) return null;
    return { qty: num, unit: normalizeUnit(um[1]) };
  };

  RB.formatQty = function (qty, unit) {
    if (qty == null || isNaN(qty)) return '';
    const n = Math.round(qty * 100) / 100;
    if (!unit) return String(n);
    if (unit === 'g' || unit === 'ml' || unit === 'kg' || unit === 'L') return n + unit;
    return n + ' ' + unit;
  };

  RB.compareQty = function (need, have) {
    if (!need || !need.unit || !have || !have.unit || !unitsCompatible(need.unit, have.unit)) {
      return { status: 'unknown' };
    }
    const n = toBase(need.qty, need.unit);
    const h = toBase(have.qty, have.unit);
    if (n.kind !== h.kind) return { status: 'unknown' };
    if (h.qty + 1e-6 >= n.qty) return { status: 'enough' };
    const diffBase = n.qty - h.qty;
    let diff = diffBase;
    let unit = need.unit;
    if (n.kind === 'weight') {
      unit = need.unit === 'kg' ? 'kg' : 'g';
      diff = unit === 'kg' ? diffBase / 1000 : diffBase;
    } else if (n.kind === 'volume') {
      unit = need.unit === 'L' ? 'L' : 'ml';
      diff = unit === 'L' ? diffBase / 1000 : diffBase;
    }
    return { status: 'short', diff: Math.round(diff * 100) / 100, unit: unit };
  };

  RB.defaultUnit = function (name) {
    return RB.UNITS[name] || '份';
  };

  RB.defaultQty = function (name) {
    return RB.DEFAULT_QTY[name] || 1;
  };

  RB.unitStep = function (unit) {
    if (unit === 'g' || unit === 'ml') return 50;
    if (unit === 'kg' || unit === 'L') return 0.5;
    return 1;
  };

  RB.minQty = function (unit) {
    if (unit === 'g' || unit === 'ml') return 10;
    if (unit === 'kg' || unit === 'L') return 0.1;
    return 0.5;
  };

  RB.makeFridgeItem = function (name, qty, unit) {
    const n = Number(qty);
    return {
      name: name,
      qty: isFinite(n) && n > 0 ? n : RB.defaultQty(name),
      unit: normalizeUnit(unit) || RB.defaultUnit(name)
    };
  };

  /* ---------- 自然语言 → 库存 ---------- */

  function extractTokenAmount(token) {
    const arRe = new RegExp('(\\d+(?:\\.\\d+)?\\s*(?:小|大)?\\s*(?:' + UNIT_PATTERN + ')?)');
    const cnRe = new RegExp('((?:半|一|二|两|三|四|五|六|七|八|九|十)\\s*(?:小|大)?\\s*(?:' + UNIT_PATTERN + '))');
    const ar = token.match(arRe);
    const cn = token.match(cnRe);
    let raw = null;
    if (ar && cn) raw = (ar.index <= cn.index) ? ar[1] : cn[1];
    else if (ar) raw = ar[1];
    else if (cn) raw = cn[1];
    if (!raw) return null;
    const amount = RB.parseAmount(raw);
    if (!amount) return null;
    return { qty: amount.qty, unit: amount.unit, raw: raw };
  }

  function isFoodToken(name) {
    if (!name) return false;
    const s = name.replace(/[^\u4e00-\u9fa5a-zA-Z]/g, '');
    if (!s || s.length > 8) return false;
    if (/[0-9]/.test(s)) return false;
    if (/(分钟|小时|时间短|时间紧|快一点|快手|方便|健康|减脂|低卡|热量|卡路里|大卡|千卡|一人食|两个人|全家|家庭|孩子|儿童|老人|长辈|健身|增肌|今天|明天|晚上|中午|早上|想吃|想喝|来点|好的|随便|看着|都行)/.test(s)) return false;
    if (/^(人|个人|人口|三口|两口|一家人|全家)/.test(s)) return false;
    return !/^(想|吃|要|不|别|忌|辣|清淡|酸甜|咸鲜|酸辣|微辣|重辣|无辣|低卡|高蛋白|早餐|晚餐|午餐|夜宵|冰箱|家里|还有|以及|一个|两个|三个|适量|少许|一些|一点|左右|以内|以下|以上|简单|快手|方便|健康|时间短|时间紧|快一点|少油|少盐)/.test(s);
  }

  RB.parseFridgeText = function (text) {
    const cleaned = String(text || '')
      .replace(/冰箱里?有|家里有|我有|还有|以及|剩下|剩了/g, ' ')
      .replace(/[和跟与]/g, ' ');
    const tokens = cleaned.split(/[\s,，、;；/＋+&]+/).filter(Boolean);
    const map = new Map();
    let lastItem = null;
    let lastHadAmount = false;
    let pendingAmount = null;

    tokens.forEach(function (token) {
      const amount = extractTokenAmount(token);
      const key = RB.normalizeIngredient(token);

      if (key) {
        const item = {
          name: key,
          qty: amount ? amount.qty : (pendingAmount ? pendingAmount.qty : RB.defaultQty(key)),
          unit: amount && amount.unit ? amount.unit : (pendingAmount ? pendingAmount.unit : RB.defaultUnit(key))
        };
        if (map.has(key)) {
          const old = map.get(key);
          old.qty = Math.max(old.qty, item.qty);
          lastItem = old;
        } else {
          map.set(key, item);
          lastItem = item;
        }
        lastHadAmount = !!(amount || pendingAmount);
        pendingAmount = null;
        return;
      }

      let name = token;
      if (amount) name = name.replace(amount.raw, '');
      name = name.replace(/^[有还剩下剩了一点些]+/, '').replace(/[。.!！?？]$/, '').trim();

      /* 纯数量 token：优先补给上一个没有写量的食材，例如「秋葵 6根」 */
      if (!name) {
        if (amount && lastItem && !lastHadAmount) {
          lastItem.qty = amount.qty;
          lastItem.unit = amount.unit || lastItem.unit;
          lastHadAmount = true;
        } else if (amount) {
          pendingAmount = amount;
        }
        return;
      }

      if (!isFoodToken(name)) return;
      name = name.slice(0, 8);
      if (map.has(name)) {
        lastItem = map.get(name);
        lastHadAmount = !!(amount || pendingAmount);
        pendingAmount = null;
        return;
      }
      const item = {
        name: name,
        qty: amount ? amount.qty : (pendingAmount ? pendingAmount.qty : 1),
        unit: amount && amount.unit ? amount.unit : (pendingAmount ? pendingAmount.unit : '份'),
        custom: true
      };
      map.set(name, item);
      lastItem = item;
      lastHadAmount = !!(amount || pendingAmount);
      pendingAmount = null;
    });

    return Array.from(map.values());
  };

  RB.parseIngredients = function (text) {
    return RB.parseFridgeText(text).map(function (i) { return i.name; });
  };

  /* ---------- 约束解析 ---------- */

  const AVOID_WORDS = {
    '辣': '辣', '香菜': '香菜', '海鲜': '海鲜', '虾': '海鲜', '蟹': '海鲜',
    '鱼': '海鲜', '花生': '花生', '牛肉': '牛肉', '猪肉': '猪肉', '蛋': '鸡蛋',
    '鸡蛋': '鸡蛋', '牛奶': '乳制品', '乳制品': '乳制品', '奶油': '乳制品',
    '麸质': '麸质', '面食': '麸质', '小麦': '麸质'
  };

  function mapAvoid(word) {
    if (!word) return null;
    const w = word.replace(/[^\u4e00-\u9fa5]/g, '');
    if (AVOID_WORDS[w]) return AVOID_WORDS[w];
    for (const k in AVOID_WORDS) {
      if (w.indexOf(k) !== -1) return AVOID_WORDS[k];
    }
    return null;
  }

  RB.parseQuery = function (text) {
    const raw = String(text || '');
    const res = {
      ingredients: [],
      fridgeItems: [],
      cal: null,
      taste: null,
      maxTime: null,
      crowd: null,
      avoid: []
    };

    /* 先去掉忌口短语，避免「不吃牛肉」被当成食材 */
    const withoutAvoid = raw
      .replace(/(?:不吃|不要|不能吃|忌口?|别放)\s*[\u4e00-\u9fa5]{1,4}/g, ' ')
      .replace(/[\u4e00-\u9fa5]{1,4}过敏/g, ' ')
      .replace(/对[\u4e00-\u9fa5]{1,4}不耐受/g, ' ');

    const items = RB.parseFridgeText(withoutAvoid);
    res.fridgeItems = items;
    res.ingredients = items.map(function (i) { return i.name; });

    /* 耗时 */
    const tm = raw.match(/(\d{1,3})\s*(?:分钟|分|min)/i);
    if (tm) res.maxTime = Math.max(5, Math.min(180, parseInt(tm[1], 10)));
    else if (/半小时/.test(raw)) res.maxTime = 30;
    else if (/一小时|1\s*小时/.test(raw)) res.maxTime = 60;
    else if (/时间短|时间紧|快一点|快手|简单|方便/.test(raw)) res.maxTime = 20;

    /* 热量目标 */
    if (/(减脂|低卡|轻卡|控卡|热量低|瘦身|减肥)/.test(raw)) res.cal = 'light';
    else if (/(放肆|大餐|吃饱|高热|增重)/.test(raw)) res.cal = 'hearty';
    else if (/均衡/.test(raw)) res.cal = 'balance';

    /* 口味 */
    const noSpicy = /(不吃辣|不要辣|不能吃辣|忌辣|怕辣)/.test(raw);
    if (noSpicy) res.avoid.push('辣');
    if (!noSpicy && /(辣|川味|重口|水煮)/.test(raw)) res.taste = '香辣';
    if (/(酸甜|糖醋|番茄味)/.test(raw)) res.taste = '酸甜';
    if (/(清淡|清蒸|少油|不油腻|养胃)/.test(raw)) res.taste = '清淡';
    if (/(咸鲜|鲜味|家常味)/.test(raw)) res.taste = res.taste || '咸鲜';

    /* 人群 */
    if (/(孩子|儿童|小朋友|宝宝|娃)/.test(raw)) res.crowd = '儿童';
    else if (/(老人|长辈|父母|爸妈|爷爷|奶奶)/.test(raw)) res.crowd = '长辈';
    else if (/(健身|增肌|撸铁|练后|蛋白质)/.test(raw)) res.crowd = '健身';
    else if (/(一个人|一人食|独居|自己吃)/.test(raw)) res.crowd = '一人食';
    else if (/(两个人|二人|情侣|约会)/.test(raw)) res.crowd = '两人';
    else if (/(全家|一家人|家庭|三口)/.test(raw)) res.crowd = '家庭';

    /* 忌口 / 过敏 */
    const allergyRe = /([\u4e00-\u9fa5]{1,4}?)(?:过敏|不耐受)/g;
    let m;
    while ((m = allergyRe.exec(raw))) {
      const a = mapAvoid(m[1]);
      if (a && res.avoid.indexOf(a) === -1) res.avoid.push(a);
    }
    const noEatRe = /不吃\s*([\u4e00-\u9fa5]{1,3})/g;
    while ((m = noEatRe.exec(raw))) {
      const a = mapAvoid(m[1]);
      if (a && res.avoid.indexOf(a) === -1) res.avoid.push(a);
    }
    if (noSpicy && res.avoid.indexOf('辣') === -1) res.avoid.push('辣');

    res.avoid = res.avoid.filter(function (v, i, arr) { return arr.indexOf(v) === i; });
    return res;
  };

  /* ---------- 评估 ---------- */

  RB.isExcluded = function (recipe, avoid) {
    if (!avoid || !avoid.length) return false;
    if (avoid.indexOf('辣') !== -1 && (recipe.spice > 0 || recipe.contains.indexOf('辣') !== -1)) return true;
    return avoid.some(function (a) {
      if (a === '辣') return false;
      if (recipe.contains.indexOf(a) !== -1) return true;
      return recipe.ingredients.some(function (i) {
        return i.n === a || i.n.indexOf(a) !== -1 || a.indexOf(i.n) !== -1;
      });
    });
  };

  RB.evaluate = function (recipe, state) {
    const fridgeMap = new Map();
    (state.fridge || []).forEach(function (raw) {
      if (typeof raw === 'string') {
        fridgeMap.set(raw, RB.makeFridgeItem(raw));
      } else if (raw && raw.name) {
        fridgeMap.set(raw.name, {
          name: raw.name,
          qty: Number(raw.qty) > 0 ? Number(raw.qty) : RB.defaultQty(raw.name),
          unit: normalizeUnit(raw.unit) || RB.defaultUnit(raw.name)
        });
      }
    });

    const mains = recipe.ingredients.filter(function (i) { return i.main; });
    const matched = [];
    const missing = [];
    const short = [];

    mains.forEach(function (ing) {
      const keys = ing.m || [ing.n];
      let item = null;
      for (let i = 0; i < keys.length; i++) {
        if (fridgeMap.has(keys[i])) { item = fridgeMap.get(keys[i]); break; }
      }
      if (!item) {
        missing.push(Object.assign({}, ing, { shopQty: ing.q, haveQty: 0 }));
        return;
      }
      const need = RB.parseAmount(ing.q);
      const cmp = need ? RB.compareQty(need, item) : { status: 'unknown' };
      if (cmp.status === 'short') {
        short.push(Object.assign({}, ing, {
          have: item,
          need: need,
          diff: cmp.diff,
          diffUnit: cmp.unit,
          shopQty: RB.formatQty(cmp.diff, cmp.unit)
        }));
      } else {
        matched.push(Object.assign({}, ing, { have: item }));
      }
    });

    const shopping = missing.concat(short);
    const coverage = mains.length ? matched.length / mains.length : 0;
    const violations = [];
    let score = 32 + coverage * 42 + Math.min(7, matched.length * 2.2);

    /* 耗时：预算内加分，超时明显扣分 */
    if (state.maxTime) {
      if (recipe.time <= state.maxTime) {
        score += 9 + Math.min(6, (state.maxTime - recipe.time) / 8);
      } else {
        const over = recipe.time - state.maxTime;
        score -= 20 + over * 1.5;
        violations.push({ type: 'time', text: '比 ' + state.maxTime + ' 分钟预算多 ' + over + ' 分钟' });
      }
    } else if (recipe.time <= 20) {
      score += 4;
    }

    /* 热量：落在目标区间加分 */
    if (state.cal && state.cal !== 'any') {
      const t = RB.CAL_TARGETS[state.cal];
      let dist = 0;
      if (recipe.calories < t.min) dist = t.min - recipe.calories;
      else if (recipe.calories > t.max) dist = recipe.calories - t.max;
      if (dist === 0) score += 14;
      else if (dist <= Math.max(40, t.max * 0.12)) score += 2;
      else {
        score -= Math.min(24, dist / 16);
        violations.push({ type: 'cal', text: '每份 ' + recipe.calories + ' kcal，超出「' + t.label + '」范围' });
      }
    }

    /* 口味：近似口味给部分分 */
    let tasteHit = 'none';
    if (state.taste && state.taste !== 'any' && state.taste !== '不限') {
      if (recipe.taste.indexOf(state.taste) !== -1) {
        score += 14;
        tasteHit = 'exact';
      } else {
        const near = RB.TASTE_NEAR[state.taste] || [];
        if (near.some(function (t) { return recipe.taste.indexOf(t) !== -1; })) {
          score += 6;
          tasteHit = 'near';
        } else {
          score -= 16;
          violations.push({ type: 'taste', text: '口味是' + recipe.taste.join('、') + '，不是你想吃的' + state.taste });
        }
      }
    }

    /* 人群：份量可作为「两人」的近似匹配 */
    let crowdHit = 'none';
    if (state.crowd && state.crowd !== 'any' && state.crowd !== '不限') {
      if (recipe.crowd.indexOf(state.crowd) !== -1 ||
          (state.crowd === '两人' && recipe.servings >= 2)) {
        score += 10;
        crowdHit = 'exact';
      } else if (state.crowd === '一人食' && recipe.servings >= 1) {
        score += 2;
        crowdHit = 'near';
      } else {
        score -= 7;
        violations.push({ type: 'crowd', text: '份量更适合' + recipe.crowd.slice(0, 2).join(' / ') });
      }
    }

    return {
      recipe: recipe,
      score: score,
      coverage: coverage,
      matched: matched,
      missing: missing,
      short: short,
      shopping: shopping,
      violations: violations,
      tasteHit: tasteHit,
      crowdHit: crowdHit
    };
  };

  RB.buildQueue = function (state) {
    const avoid = state.avoid || [];
    const pool = RB.RECIPES.filter(function (r) { return !RB.isExcluded(r, avoid); });
    if (!pool.length) {
      return {
        items: [],
        empty: true,
        notice: '这些忌口把候选菜都排除了。少选一个，或者点「重置要求」再来一次。'
      };
    }

    const evals = pool.map(function (r) { return RB.evaluate(r, state); });
    evals.sort(function (a, b) { return b.score - a.score; });

    const strictCount = evals.filter(function (e) {
      return !e.violations.length && e.coverage >= 0.5;
    }).length;

    const seed = state.seed || 0;
    const top = evals.slice(0, 18);
    const head = top.shift();
    top.forEach(function (e) {
      e.order = e.score + hash(e.recipe.id + ':' + seed) * 4;
    });
    top.sort(function (a, b) { return b.order - a.order; });
    top.unshift(head);

    const first = top[0];
    let notice = null;
    if (first.violations.length) {
      notice = '条件有点严格，这道最接近：' + first.violations[0].text + '。';
    }

    return {
      items: top,
      empty: false,
      notice: notice,
      strictCount: strictCount,
      total: pool.length
    };
  };

  /* ---------- 解释 ---------- */

  RB.explain = function (ev, state) {
    const r = ev.recipe;
    const out = [];
    const mains = r.ingredients.filter(function (i) { return i.main; });

    if (!ev.missing.length && !ev.short.length) {
      out.push({
        icon: '🧊',
        tone: 'good',
        text: mains.length === 1
          ? '主料就是冰箱里的' + mains[0].n + '，量也够，现在就能开做'
          : '冰箱里的 ' + mains.length + ' 样主料都够，现在就能开做'
      });
    } else {
      const lacks = ev.missing.map(function (i) { return i.n; })
        .concat(ev.short.map(function (i) { return i.n + ' ' + i.shopQty; }));
      out.push({
        icon: '🧊',
        tone: ev.matched.length ? 'good' : 'warn',
        text: (ev.matched.length ? '已有 ' + ev.matched.length + '/' + mains.length + ' 样主料，还差' : '主料还差') + lacks.join('、')
      });
    }

    if (state.maxTime) {
      if (r.time <= state.maxTime) {
        out.push({ icon: '⏱', tone: 'good', text: '全程 ' + r.time + ' 分钟，赶得上你的饭点' });
      } else {
        out.push({ icon: '⏱', tone: 'warn', text: '比 ' + state.maxTime + ' 分钟预算多 ' + (r.time - state.maxTime) + ' 分钟，时间紧的话可以改天做' });
      }
    } else if (r.time <= 20) {
      out.push({ icon: '⏱', tone: 'good', text: r.time + ' 分钟就能上桌，工作日晚饭没压力' });
    }

    if (state.cal && state.cal !== 'any') {
      const t = RB.CAL_TARGETS[state.cal];
      const inRange = r.calories >= t.min && r.calories <= t.max;
      if (inRange) {
        out.push({ icon: '🔥', tone: 'good', text: '每份 ' + r.calories + ' kcal，落在「' + t.label + '」区间' });
      } else {
        out.push({ icon: '🔥', tone: 'warn', text: '每份 ' + r.calories + ' kcal，' + (r.calories > t.max ? '略高于目标，主食可以减半' : '低于目标，可以加一份主食') });
      }
    } else if (r.calories <= 450) {
      out.push({ icon: '🔥', tone: 'good', text: '每份 ' + r.calories + ' kcal，清爽不负担' });
    } else if (r.calories >= 650) {
      out.push({ icon: '🔥', tone: 'neutral', text: '每份 ' + r.calories + ' kcal，适合当一天里最正式的一顿' });
    }

    if (state.taste && state.taste !== '不限' && ev.tasteHit === 'exact') {
      out.push({ icon: '😋', tone: 'good', text: '口味' + r.taste.join('、') + '，正合你今天的偏好' });
    } else if (state.crowd && state.crowd !== '不限' && ev.crowdHit === 'exact') {
      out.push({ icon: '👥', tone: 'good', text: r.servings + ' 人份，适合' + state.crowd });
    }

    if (r.highlight && out.length < 4) {
      out.push({ icon: '✨', tone: 'neutral', text: r.highlight });
    }

    return out.slice(0, 4);
  };

  /* ---------- 图文 / 视频参考 ---------- */

  RB.stepCue = function (step) {
    const s = String(step || '');
    if (/焯/.test(s)) return '水开下锅，颜色变深就捞出';
    if (/蒸/.test(s)) return '水开上锅，中火，别频繁开盖';
    if (/炖|焖/.test(s)) return '保持微沸，最后再放盐';
    if (/煎|炸/.test(s)) return '中小火，定型后再翻面';
    if (/烤/.test(s)) return '提前预热，最后几分钟盯上色';
    if (/炒/.test(s)) return '大火快炒，别让锅里出水';
    if (/拌|淋|调汁/.test(s)) return '先尝味，再补盐或酸度';
    if (/腌/.test(s)) return '至少 10 分钟，让底味进去';
    if (/煮|汤/.test(s)) return '水开转小火，避免浑汤';
    return '看状态，不要只看计时';
  };

  RB.donenessFor = function (recipe) {
    if (recipe.doneness) return recipe.doneness;
    const tags = recipe.tags || [];
    if (tags.indexOf('汤') !== -1) return '食材软烂、汤色清亮，盐最后放';
    if (tags.indexOf('蒸菜') !== -1) return '主料刚熟、中心不生，关火焖 2 分钟更嫩';
    if (tags.indexOf('炖菜') !== -1) return '肉能轻松插入筷子，汤汁收浓';
    if (tags.indexOf('凉拌') !== -1 || tags.indexOf('免开火') !== -1) return '食材冰镇后更脆，吃前再拌';
    if (recipe.contains.indexOf('海鲜') !== -1) return '虾身卷曲变红、鱼肉变白易脱骨';
    if (recipe.contains.indexOf('鸡蛋') !== -1 &&
        recipe.contains.indexOf('猪肉') === -1 &&
        recipe.contains.indexOf('牛肉') === -1) {
      return '蛋液刚凝固就关火，余温会继续加热';
    }
    if (recipe.contains.indexOf('牛肉') !== -1) return '牛肉变色即可，久煮会柴';
    if (recipe.contains.indexOf('猪肉') !== -1) return '肉中心变白、无粉红';
    if (recipe.ingredients.some(function (i) { return /鸡/.test(i.n); })) return '鸡肉中心变白、无粉红';
    return '食材断生、颜色变亮即可，别过度加热';
  };

  RB.refLinks = function (name) {
    const q = encodeURIComponent(name);
    return [
      { icon: '📖', label: '图文参考 · 下厨房', url: 'https://www.xiachufang.com/search/?keyword=' + q },
      { icon: '▶', label: '视频参考 · B 站', url: 'https://search.bilibili.com/all?keyword=' + encodeURIComponent(name + ' 做法') }
    ];
  };

  RB.recipeById = function (id) {
    for (let i = 0; i < RB.RECIPES.length; i++) {
      if (RB.RECIPES[i].id === id) return RB.RECIPES[i];
    }
    return null;
  };

  RB.priceOf = function (name) {
    return RB.PRICES[name] || 6;
  };

  /* =========================================================
     v3：一桌菜 / 餐次 / 人数 / 份量放大 / 合并购物清单
     ========================================================= */

  RB.CUISINES = ['中式炒菜', '汤/炖菜', '面食/主食', '西餐', '凉菜/沙拉', '创意融合'];
  RB.MEALS = ['早餐', '午餐', '晚餐', '加餐'];
  RB.ROLE_LABELS = { '荤': '荤菜', '素': '素菜', '汤': '汤/炖菜', '主食': '主食', '凉菜': '凉菜', '轻食': '轻食' };

  RB.inferMeta = function (r) {
    if (r.cuisine && r.role && r.meals) return r;
    const name = r.name || '';
    const tags = r.tags || [];
    const has = function (x) { return tags.indexOf(x) !== -1; };
    const containsAny = function (arr) {
      return arr.some(function (x) { return r.contains.indexOf(x) !== -1; });
    };

    if (!r.cuisine) {
      if (has('西餐') || /意面|牛排|沙拉|吐司|三明治|焗|浓汤|芝士|三文鱼|金枪鱼|法式|omelette|蒜香烤南瓜/i.test(name)) r.cuisine = '西餐';
      else if (has('汤') || has('炖菜')) r.cuisine = '汤/炖菜';
      else if (has('主食') || /面|饭|粥|饼|炒饭|焖饭|意面|三明治|吐司/.test(name)) r.cuisine = '面食/主食';
      else if (has('凉拌') || has('沙拉') || /凉拌|沙拉/.test(name)) r.cuisine = '凉菜/沙拉';
      else r.cuisine = '中式炒菜';
    }

    if (!r.role) {
      if (has('汤')) r.role = '汤';
      else if (has('主食') || /面|饭|粥|饼|炒饭|焖饭|意面|三明治|吐司/.test(name)) r.role = '主食';
      else if (has('凉拌') || has('沙拉') || /凉拌|沙拉/.test(name)) r.role = '凉菜';
      else if (has('早餐') || /燕麦|吐司|三明治|蛋羹|牛奶炖蛋|酸奶|松饼/.test(name)) r.role = '轻食';
      else if (containsAny(['猪肉', '牛肉', '海鲜', '鸡蛋']) || r.ingredients.some(function (i) { return /鸡|鱼|虾|肉/.test(i.n); })) r.role = '荤';
      else r.role = '素';
    }

    if (!r.meals) {
      const isBreakfast = has('早餐') || /燕麦|吐司|三明治|蛋羹|牛奶炖蛋|酸奶|松饼|粥/.test(name);
      r.meals = isBreakfast ? ['早餐', '加餐'] : ['午餐', '晚餐'];
      if (isBreakfast && /三明治|吐司|沙拉/.test(name)) r.meals.push('午餐');
    }

    if (r.complete == null) {
      r.complete = r.role === '主食' || has('一锅出') || has('主食') ||
        /面|饭|粥|饼|沙拉|炒饭|焖饭|意面|三明治|吐司/.test(name);
    }
    return r;
  };

  RB.RECIPES.forEach(function (r) { RB.inferMeta(r); });

  RB.scaleRecipe = function (recipe, people) {
    const factor = people / (recipe.servings || 1);
    const ingredients = recipe.ingredients.map(function (ing) {
      const amount = RB.parseAmount(ing.q);
      if (!amount) return Object.assign({}, ing);
      let qty = amount.qty * factor;
      if (amount.unit === 'g' || amount.unit === 'ml') qty = Math.ceil(qty / 50) * 50;
      else if (amount.unit === 'kg' || amount.unit === 'L') qty = Math.ceil(qty * 10) / 10;
      else qty = Math.ceil(qty);
      if (qty < 1) qty = 1;
      return Object.assign({}, ing, { q: RB.formatQty(qty, amount.unit), needQty: qty, needUnit: amount.unit });
    });
    return Object.assign({}, recipe, {
      servings: people,
      ingredients: ingredients,
      _factor: factor,
      totalCalories: Math.round(recipe.calories * people),
      totalProtein: Math.round(recipe.protein * people)
    });
  };

  RB.sumAmounts = function (list) {
    if (!list.length) return null;
    const first = toBase(list[0].qty, list[0].unit);
    let total = 0;
    for (let i = 0; i < list.length; i++) {
      const b = toBase(list[i].qty, list[i].unit);
      if (b.kind !== first.kind) return null;
      total += b.qty;
    }
    if (first.kind === 'weight') return { qty: Math.ceil(total / 10) * 10, unit: 'g' };
    if (first.kind === 'volume') return { qty: Math.ceil(total / 10) * 10, unit: 'ml' };
    return { qty: Math.round(total * 100) / 100, unit: list[0].unit };
  };

  RB.evaluateTable = function (dishes, state) {
    const needMap = new Map();
    dishes.forEach(function (d) {
      d.scaled.ingredients.filter(function (i) { return i.main; }).forEach(function (ing) {
        const amount = RB.parseAmount(ing.q);
        if (!amount) return;
        if (!needMap.has(ing.n)) needMap.set(ing.n, []);
        needMap.get(ing.n).push({ qty: amount.qty, unit: amount.unit });
      });
    });

    const fridgeMap = new Map();
    (state.fridge || []).forEach(function (raw) {
      if (typeof raw === 'string') fridgeMap.set(raw, RB.makeFridgeItem(raw));
      else if (raw && raw.name) fridgeMap.set(raw.name, raw);
    });

    const matched = [];
    const missing = [];
    const short = [];

    needMap.forEach(function (list, name) {
      const sum = RB.sumAmounts(list);
      if (!sum) return;
      const need = { qty: sum.qty, unit: sum.unit };
      const item = fridgeMap.get(name);
      if (!item) {
        missing.push({ n: name, need: need, shopQty: RB.formatQty(need.qty, need.unit), have: null });
        return;
      }
      const cmp = RB.compareQty(need, item);
      if (cmp.status === 'short') {
        short.push({ n: name, need: need, have: item, shopQty: RB.formatQty(cmp.diff, cmp.unit), diff: cmp.diff });
      } else {
        matched.push({ n: name, need: need, have: item });
      }
    });

    const shopping = missing.concat(short);
    const coverage = needMap.size ? matched.length / needMap.size : 0;
    const totalCalories = dishes.reduce(function (sum, d) { return sum + d.scaled.totalCalories; }, 0);
    const totalProtein = dishes.reduce(function (sum, d) { return sum + d.scaled.totalProtein; }, 0);
    return {
      matched: matched,
      missing: missing,
      short: short,
      shopping: shopping,
      coverage: coverage,
      totalCalories: totalCalories,
      totalProtein: totalProtein,
      perPersonCalories: Math.round(totalCalories / (state.people || 1)),
      perPersonProtein: Math.round(totalProtein / (state.people || 1))
    };
  };

  function roleMatches(recipe, role) {
    if (role === '汤或主食') return recipe.role === '汤' || recipe.role === '主食';
    if (role === '轻食') return recipe.role === '轻食' || recipe.role === '主食';
    if (role === 'complete') return !!recipe.complete;
    return recipe.role === role;
  }

  function slotsFor(meal, count) {
    if (meal === '早餐') {
      if (count <= 1) return [{ role: '轻食', label: '主食/轻食' }];
      if (count === 2) return [{ role: '主食', label: '主食' }, { role: '轻食', label: '蛋白/轻食' }];
      if (count === 3) return [{ role: '主食', label: '主食' }, { role: '轻食', label: '蛋白' }, { role: '荤', label: '荤菜' }];
      return [{ role: '主食', label: '主食' }, { role: '轻食', label: '蛋白' }, { role: '荤', label: '荤菜' }, { role: '素', label: '蔬菜' }];
    }
    if (meal === '加餐') {
      if (count <= 1) return [{ role: '轻食', label: '轻食' }];
      if (count === 2) return [{ role: '轻食', label: '轻食' }, { role: '凉菜', label: '清爽小食' }];
      return [{ role: '轻食', label: '轻食' }, { role: '凉菜', label: '清爽小食' }, { role: '主食', label: '主食' }];
    }
    if (count <= 1) return [{ role: 'complete', label: '完整一餐' }];
    if (count === 2) return [{ role: '荤', label: '荤菜' }, { role: '素', label: '素菜' }];
    if (count === 3) return [{ role: '荤', label: '荤菜' }, { role: '素', label: '素菜' }, { role: '汤或主食', label: '汤/主食' }];
    return [{ role: '荤', label: '荤菜' }, { role: '素', label: '素菜' }, { role: '汤', label: '汤' }, { role: '主食', label: '主食' }];
  }

  RB.buildTable = function (state) {
    const meal = state.meal || '晚餐';
    const people = Math.max(1, Math.min(6, state.people || 2));
    const count = Math.max(1, Math.min(4, state.count || 3));
    const types = state.types || [];
    const avoid = state.avoid || [];
    const seed = state.seed || 0;
    const slots = slotsFor(meal, count);
    const relaxed = [];

    const basePool = RB.RECIPES.filter(function (r) {
      if (RB.isExcluded(r, avoid)) return false;
      if (state.excludeIds && state.excludeIds.indexOf(r.id) !== -1) return false;
      return r.meals.indexOf(meal) !== -1;
    });
    const typedPool = types.length ? basePool.filter(function (r) { return types.indexOf(r.cuisine) !== -1; }) : basePool;

    const used = new Set();
    const dishes = [];
    const tableState = Object.assign({}, state, { people: people, crowd: '不限' });

    slots.forEach(function (slot) {
      /* 选了类型就严格在类型内选；宁可少配/换结构，也不混入未选类型 */
      let candidates = typedPool.filter(function (r) {
        return !used.has(r.id) && roleMatches(r, slot.role);
      });
      if (!candidates.length) {
        candidates = typedPool.filter(function (r) { return !used.has(r.id); });
        if (candidates.length) relaxed.push('所选类型里没有标准' + slot.label + '，用同类型菜补位');
      }
      if (!candidates.length) return;

      const scored = candidates.map(function (r) {
        const scaled = RB.scaleRecipe(r, people);
        const ev = RB.evaluate(scaled, tableState);
        let score = ev.score;
        if (types.indexOf(r.cuisine) !== -1) score += 6;
        if (r.role === slot.role) score += 6;
        if (slot.role === 'complete' && r.complete) score += 10;
        score += RB.profileBoost(r, state);
        score += hash(r.id + ':' + seed + ':' + slot.role) * 8;
        return { recipe: r, scaled: scaled, ev: ev, score: score };
      }).sort(function (a, b) { return b.score - a.score; });

      const pick = scored[0];
      /* 一个人点两道菜时，不重复堆两道主食：最多保留 1 道 complete/主食 */
      if (people === 1 && count > 1 && pick.recipe.complete && dishes.some(function (d) { return d.recipe.complete; })) {
        relaxed.push('1 人两道菜不重复主食，同类型下没有合适配菜时只保留 1 道主食');
        return;
      }
      used.add(pick.recipe.id);
      dishes.push({ slot: slot, recipe: pick.recipe, scaled: pick.scaled, ev: pick.ev, score: pick.score });
    });

    const evaluation = RB.evaluateTable(dishes, tableState);
    const hasStirFry = dishes.some(function (d) { return d.recipe.cuisine === '中式炒菜'; });
    const hasStaple = dishes.some(function (d) {
      return d.recipe.role === '主食' || /米饭|炒饭|饭|面条|面|饼|馒头|粥/.test(d.recipe.name);
    });
    const rice = (hasStirFry && !hasStaple && meal !== '早餐' && meal !== '加餐')
      ? { name: '米饭', qty: people, unit: '碗' } : null;
    const table = {
      meal: meal,
      people: people,
      count: count,
      types: types.slice(),
      slots: slots,
      dishes: dishes,
      rice: rice,
      relaxed: relaxed.filter(function (v, i, arr) { return arr.indexOf(v) === i; }),
      evaluation: evaluation,
      seed: seed,
      createdAt: Date.now()
    };
    return table;
  };

  RB.swapTableDish = function (table, index, state) {
    const used = new Set(table.dishes.map(function (d) { return d.recipe.id; }));
    const dish = table.dishes[index];
    if (!dish) return table;
    const slot = dish.slot;
    const basePool = RB.RECIPES.filter(function (r) {
      return !RB.isExcluded(r, state.avoid || []) && r.meals.indexOf(table.meal) !== -1;
    });
    const typed = table.types.length ? basePool.filter(function (r) { return table.types.indexOf(r.cuisine) !== -1; }) : basePool;
    let candidates = typed.filter(function (r) {
      return !used.has(r.id) && roleMatches(r, slot.role) && r.id !== dish.recipe.id;
    });
    if (!candidates.length) {
      candidates = typed.filter(function (r) {
        return !used.has(r.id) && r.id !== dish.recipe.id;
      });
    }
    if (!candidates.length) return table;

    const tableState = Object.assign({}, state, { people: table.people, crowd: '不限' });
    const scored = candidates.map(function (r) {
      const scaled = RB.scaleRecipe(r, table.people);
      const ev = RB.evaluate(scaled, tableState);
      return { recipe: r, scaled: scaled, ev: ev, score: ev.score + RB.profileBoost(r, state) + hash(r.id + ':' + Date.now()) * 8 };
    }).sort(function (a, b) { return b.score - a.score; });

    const pick = scored[0];
    const dishes = table.dishes.slice();
    dishes[index] = { slot: slot, recipe: pick.recipe, scaled: pick.scaled, ev: pick.ev, score: pick.score };
    const evaluation = RB.evaluateTable(dishes, tableState);
    return Object.assign({}, table, { dishes: dishes, evaluation: evaluation, seed: (table.seed || 0) + 1 });
  };

  RB.reshuffleTable = function (table, state) {
    const next = Object.assign({}, state, {
      meal: table.meal, people: table.people, count: table.count, types: table.types,
      seed: (table.seed || 0) + 1
    });
    let built = RB.buildTable(next);
    if (built.dishes.map(function (d) { return d.recipe.id; }).join(',') ===
        table.dishes.map(function (d) { return d.recipe.id; }).join(',')) {
      built = RB.buildTable(Object.assign({}, next, { seed: (next.seed || 0) + 1 }));
    }
    return built;
  };

  function dayMealScore(table, state) {
    const n = RB.tableNutrition(table);
    const stats = RB.nutritionRows(n, 'meal', table.people, state.profile);
    let score = 0;
    stats.rows.forEach(function (r) {
      const mid = (r.min + r.max) / 2;
      score -= Math.abs(r.intake - mid) / Math.max(1, mid) * 10;
      if (r.status === 'over') score -= 22;
      if (r.status === 'under') score -= 7;
    });
    score -= Math.max(0, stats.oil.intake - stats.oil.max) / Math.max(1, stats.oil.max) * 80;
    score -= Math.max(0, stats.salt.intake - stats.salt.max) / Math.max(1, stats.salt.max) * 80;
    const share = RB.MEAL_SHARE[table.meal] || 0.35;
    const calTarget = 2000 * share;
    score -= Math.abs(n.caloriesPerPerson - calTarget) / calTarget * 28;
    score -= Math.max(0, n.caloriesPerPerson - calTarget * 1.15) / calTarget * 80;
    score += (table.evaluation.score || 0) * 0.15;
    return score;
  }

  RB.buildDayPlan = function (state) {
    const people = Math.max(1, Math.min(6, state.people || 2));
    const baseCount = Math.max(1, Math.min(4, state.count || 3));
    const specs = [
      { meal: '早餐', count: Math.min(2, baseCount) },
      { meal: '午餐', count: baseCount },
      { meal: '晚餐', count: baseCount }
    ];
    const used = [];
    const tables = [];
    specs.forEach(function (spec, idx) {
      let best = null;
      for (let k = 0; k < 7; k++) {
        const t = RB.buildTable(Object.assign({}, state, {
          meal: spec.meal,
          people: people,
          count: spec.count,
          seed: (state.seed || 0) + idx * 11 + k + 1,
          excludeIds: used.slice()
        }));
        if (!t.dishes.length) continue;
        const score = dayMealScore(t, state);
        if (!best || score > best.score) best = { table: t, score: score };
      }
      if (best) {
        tables.push(best.table);
        best.table.dishes.forEach(function (d) { used.push(d.recipe.id); });
      }
    });
    const meals = {};
    tables.forEach(function (t) { meals[t.meal] = RB.tableNutrition(t); });
    const nutrition = RB.sumDayNutrition(meals, people);
    return {
      tables: tables,
      meals: meals,
      nutrition: nutrition,
      people: people,
      types: (state.types || []).slice(),
      createdAt: Date.now()
    };
  };

  RB.buildGantt = function (table) {
    const resourceColors = { prep: '#6d8560', stove: '#c97845', pot: '#6f8f9a', wait: '#b0925a' };
    const lanes = ['prep', 'stove', 'pot', 'wait'];
    const laneLabels = { prep: '备菜', stove: '灶台', pot: '汤锅/烤箱', wait: '腌制/等待' };
    const free = { prep: 0, stove: 0, pot: 0, wait: 0 };
    const tasks = [];
    let seq = 0;

    function durationFor(step, recipe, stepCount) {
      const base = Math.max(2, Math.round(recipe.time / Math.max(1, stepCount)));
      if (/腌|泡|静置|醒|发/.test(step)) return Math.min(20, Math.max(5, Math.round(recipe.time * 0.25)));
      if (/炖|煮|蒸|烤|焖|煲|烧/.test(step)) return Math.min(22, Math.max(6, base + 4));
      if (/切|洗|拌|调|备|撕|择/.test(step)) return Math.max(2, Math.min(6, base));
      if (/炒|煎|炸|爆|煸|收汁/.test(step)) return Math.max(3, Math.min(8, base));
      return Math.max(2, Math.min(8, base));
    }
    function laneFor(step) {
      if (/腌|泡|静置|醒|发/.test(step)) return 'wait';
      if (/炖|煮|蒸|烤|焖|煲|烧/.test(step)) return 'pot';
      if (/炒|煎|炸|爆|煸|收汁/.test(step)) return 'stove';
      return 'prep';
    }

    /* 默认米饭先上火：电饭煲/汤锅与做菜并行，不占灶台 */
    if (table.rice) {
      const dur = 30;
      tasks.push({
        dish: '米饭', step: '淘米、煮饭（电饭煲）', start: 0, dur: dur, end: dur,
        resource: 'pot', color: resourceColors.pot, dishIndex: -1, stepIndex: 0
      });
      free.pot = dur;
      seq += dur;
    }

    table.dishes.forEach(function (d, di) {
      let prev = 0;
      d.recipe.steps.forEach(function (step, si) {
        const dur = durationFor(step, d.recipe, d.recipe.steps.length);
        const res = laneFor(step);
        const start = Math.max(prev, free[res]);
        const end = start + dur;
        tasks.push({
          dish: d.recipe.name, step: step, start: start, dur: dur, end: end,
          resource: res, color: resourceColors[res], dishIndex: di, stepIndex: si
        });
        prev = end;
        free[res] = end;
        seq += dur;
      });
    });
    const total = tasks.reduce(function (m, t) { return Math.max(m, t.end); }, 0);
    return {
      tasks: tasks,
      total: Math.round(total * 10) / 10,
      sequential: Math.round(seq * 10) / 10,
      saved: Math.max(0, Math.round((seq - total) * 10) / 10),
      lanes: lanes,
      laneLabels: laneLabels,
      resourceColors: resourceColors
    };
  };

  RB.explainTableLocal = function (table) {
    const ev = table.evaluation;
    const roles = table.dishes.map(function (d) { return RB.ROLE_LABELS[d.recipe.role] || d.recipe.role; });
    const lines = [];
    lines.push(table.people + ' 人' + table.meal + '，配了 ' + table.dishes.length + ' 道：' + roles.join(' + ') + '。');
    if (ev.shopping.length) {
      const names = ev.shopping.map(function (i) { return i.n; }).join('、');
      lines.push('食材覆盖 ' + ev.matched.length + '/' + (ev.matched.length + ev.shopping.length) + ' 样，还差' + names + '。');
    } else {
      lines.push('冰箱里的主料和数量都够，这一桌现在就能做。');
    }
    lines.push('每人约 ' + ev.perPersonCalories + ' kcal，蛋白质约 ' + ev.perPersonProtein + 'g。');
    if (table.relaxed.length) lines.push(table.relaxed[0] + '。');
    return lines.slice(0, 3);
  };

  RB.parseTableQuery = function (text, current) {
    const raw = String(text || '');
    const result = {
      meal: null, people: null, count: null, types: [],
      fridgeItems: [], avoid: [], maxTime: null, taste: null
    };

    if (/早餐|早上|早饭/.test(raw)) result.meal = '早餐';
    else if (/午餐|中午|午饭/.test(raw)) result.meal = '午餐';
    else if (/晚餐|晚上|晚饭/.test(raw)) result.meal = '晚餐';
    else if (/加餐|下午茶|夜宵/.test(raw)) result.meal = '加餐';

    const peopleMatch = raw.match(/(\d+)\s*个?人/) || raw.match(/([一二两三四五六])\s*个?人/);
    if (peopleMatch) {
      const map = { '一': 1, '二': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6 };
      result.people = map[peopleMatch[1]] || parseInt(peopleMatch[1], 10);
    } else if (/一家四口|四口之家/.test(raw)) result.people = 4;
    else if (/三口之家/.test(raw)) result.people = 3;
    else if (/两口|情侣/.test(raw)) result.people = 2;

    const countMatch = raw.match(/(\d+)\s*道/) || raw.match(/([一二三四])\s*道/);
    if (countMatch) {
      const map = { '一': 1, '二': 2, '两': 2, '三': 3, '四': 4 };
      result.count = map[countMatch[1]] || parseInt(countMatch[1], 10);
    }

    if (/炒菜|小炒|家常菜/.test(raw)) result.types.push('中式炒菜');
    if (/汤|炖菜|煲/.test(raw)) result.types.push('汤/炖菜');
    if (/面|主食|饭|粉|饺子|馄饨/.test(raw)) result.types.push('面食/主食');
    if (/西餐|意面|牛排|沙拉|焗饭/.test(raw)) result.types.push('西餐');
    if (/凉菜|凉拌|沙拉/.test(raw)) result.types.push('凉菜/沙拉');
    result.types = result.types.filter(function (v, i, arr) { return arr.indexOf(v) === i; });

    const parsed = RB.parseQuery(raw);
    result.avoid = parsed.avoid;
    result.maxTime = parsed.maxTime;
    result.taste = parsed.taste;

    const cleaned = raw
      .replace(/早餐|午餐|晚餐|加餐|夜宵|下午茶|早上|中午|晚上|早饭|午饭|晚饭/g, ' ')
      .replace(/炒菜|小炒|家常菜|炖菜|汤|煲|面食|主食|西餐|凉菜|凉拌|沙拉|意面|牛排|焗饭|饭|粉|饺子|馄饨/g, ' ')
      .replace(/\d+\s*个?人/g, ' ')
      .replace(/[一二两三四五六]\s*个?人/g, ' ')
      .replace(/\d+\s*道菜?/g, ' ')
      .replace(/[一二三四]\s*道菜?/g, ' ')
      .replace(/一家四口|四口之家|三口之家|两口|情侣/g, ' ')
      .replace(/时间短|时间紧|快一点|快手|简单|方便|健康|减脂|低卡|少油|少盐|清淡|随便|看着办/g, ' ');
    result.fridgeItems = RB.parseFridgeText(cleaned);

    if (!result.meal) result.meal = current && current.meal ? current.meal : '晚餐';
    if (!result.people) result.people = current && current.people ? current.people : 2;
    if (!result.count) result.count = current && current.count ? current.count : 3;
    if (!result.types.length) result.types = current && current.types ? current.types.slice() : [];
    return result;
  };

  RB.tableRecipeIds = function (table) {
    return table.dishes.map(function (d) { return d.recipe.id; });
  };


  /* =========================================================
     v3.2：营养统计 / 膳食指南 / 用户档案
     ========================================================= */

  RB.DAILY_TARGETS = {
    grains: [250, 400],
    vegetables: [300, 500],
    fruits: [200, 350],
    meat: [40, 75],
    seafood: [40, 75],
    eggs: [40, 50],
    dairy: [300, 500],
    soyNuts: [25, 35],
    oil: [25, 30],
    salt: [0, 5]
  };
  RB.MEAL_SHARE = { '早餐': 0.25, '午餐': 0.40, '晚餐': 0.35, '加餐': 0.05 };

  RB.NUTRITION_ROWS = [
    { key: 'grain', label: '谷薯类', parts: ['grains'], target: [250, 400] },
    { key: 'vegFruit', label: '蔬菜水果', parts: ['vegetables', 'fruits'], target: [500, 850] },
    { key: 'protein', label: '鱼禽蛋肉', parts: ['meat', 'seafood', 'eggs'], target: [120, 200] },
    { key: 'dairy', label: '奶豆坚果', parts: ['dairy', 'soyNuts'], target: [325, 535] }
  ];

  const GRAMS_PER_UNIT = {
    '鸡蛋': 50, '番茄': 150, '土豆': 150, '洋葱': 150, '青椒': 80, '胡萝卜': 100,
    '黄瓜': 150, '西兰花': 300, '生菜': 300, '包菜': 500, '娃娃菜': 250, '茄子': 250,
    '芹菜': 100, '小葱': 10, '蒜': 5, '姜': 5, '香菇': 15, '鸡翅': 50, '鸡腿': 150,
    '鲈鱼': 500, '鲜虾': 15, '虾仁': 10, '豆腐': 350, '米饭': 150, '面条': 100,
    '吐司': 30, '香蕉': 120, '牛油果': 150, '玉米': 200, '腊肠': 50, '鲫鱼': 400,
    '芝士': 20, '金枪鱼': 120, '粉丝': 50, '墨西哥饼': 40, '米纸': 8, '柠檬': 80,
    '芒果': 200, '玉米片': 30, '年糕': 200, '泡菜': 50, '椰奶': 250
  };
  RB.GRAMS_PER_UNIT = GRAMS_PER_UNIT;

  const GROUP_NAMES = {
    grains: ['米饭', '面条', '吐司', '意面', '面粉', '燕麦', '小米', '大米', '藜麦', '玉米', '年糕', '米纸', '墨西哥饼', '玉米片', '粉丝'],
    vegetables: ['番茄', '西兰花', '洋葱', '青椒', '胡萝卜', '黄瓜', '生菜', '包菜', '娃娃菜', '青菜', '菠菜', '香菇', '木耳', '茄子', '芹菜', '冬瓜', '海带', '金针菇', '蒜苔', '芦笋', '秋葵', '小番茄', '南瓜', '紫菜', '白菜', '枸杞'],
    fruits: ['香蕉', '蓝莓', '牛油果', '芒果', '柠檬'],
    meat: ['鸡胸肉', '鸡腿', '鸡腿肉', '鸡翅', '牛肉', '牛腩', '肥牛', '猪肉末', '里脊肉', '排骨', '腊肠', '火腿', '牛排'],
    seafood: ['虾仁', '鲜虾', '鲈鱼', '龙利鱼', '三文鱼', '金枪鱼', '鲫鱼', '虾皮'],
    eggs: ['鸡蛋'],
    dairy: ['牛奶', '酸奶', '芝士'],
    soyNuts: ['豆腐', '香干', '花生米', '黄豆酱'],
    oil: ['黄油']
  };
  const NAME_TO_GROUP = {};
  Object.keys(GROUP_NAMES).forEach(function (g) {
    GROUP_NAMES[g].forEach(function (n) { NAME_TO_GROUP[n] = g; });
  });
  RB.INGREDIENT_GROUP = NAME_TO_GROUP;

  function groupFor(name) {
    if (NAME_TO_GROUP[name]) return NAME_TO_GROUP[name];
    if (/米|面|饭|吐司|意面|燕麦|小米|面粉|藜麦|玉米|年糕|米纸|墨西哥饼|玉米片|粉丝/.test(name)) return 'grains';
    if (/土豆|山药|红薯|芋/.test(name)) return 'grains';
    if (/菜|瓜|椒|茄|菇|笋|萝卜|葱|蒜|姜|木耳|海带|紫菜|菠菜|生菜|西兰花|番茄|黄瓜|南瓜|冬瓜|芹菜|秋葵/.test(name)) return 'vegetables';
    if (/苹果|香蕉|蓝莓|牛油果|柠檬|芒果|橙|桃|莓/.test(name)) return 'fruits';
    if (/鱼|虾|蟹|贝|鲈|三文|金枪|鲫/.test(name)) return 'seafood';
    if (/蛋/.test(name)) return 'eggs';
    if (/奶|酸奶|芝士|奶酪/.test(name)) return 'dairy';
    if (/豆腐|豆干|香干|花生|坚果|黄豆|豆浆/.test(name)) return 'soyNuts';
    if (/肉|排骨|腊肠|火腿|鸡|牛|猪|羊/.test(name)) return 'meat';
    return 'other';
  }
  RB.groupFor = groupFor;

  function gramsForIngredient(ing) {
    const a = RB.parseAmount(ing.q);
    if (!a) return 0;
    if (a.unit === 'g') return a.qty;
    if (a.unit === 'kg') return a.qty * 1000;
    if (a.unit === 'ml') return a.qty;
    if (a.unit === 'L') return a.qty * 1000;
    if (a.unit === '斤') return a.qty * 500;
    if (a.unit === '两') return a.qty * 50;
    const per = GRAMS_PER_UNIT[ing.n];
    if (per) return a.qty * per;
    return a.qty * 100;
  }
  RB.gramsForIngredient = gramsForIngredient;

  function oilSaltFor(recipe) {
    if (recipe.oil != null && recipe.salt != null) return { oil: recipe.oil, salt: recipe.salt };
    const name = recipe.name || '';
    const tags = recipe.tags || [];
    let oil = 3;
    let salt = 1.5;
    if (/炸/.test(name) || tags.indexOf('油炸') !== -1) oil = 10;
    else if (/煎/.test(name) || tags.indexOf('煎') !== -1) oil = 7;
    else if (/红烧|干煸|烤|焖/.test(name) || tags.indexOf('红烧') !== -1) oil = 5;
    else if (/炒/.test(name) || tags.indexOf('炒') !== -1) oil = 4;
    else if (/汤|蒸|煮|凉拌|沙拉|免开火/.test(name) || tags.indexOf('汤') !== -1 || tags.indexOf('凉拌') !== -1) oil = 1.5;
    if (/红烧|卤|干煸|香辣/.test(name)) salt = 2.5;
    else if (/炒/.test(name)) salt = 2;
    else if (/汤|蒸|凉拌|沙拉/.test(name)) salt = 1.2;
    return { oil: oil, salt: salt };
  }
  RB.oilSaltFor = oilSaltFor;

  RB.tableNutrition = function (table) {
    const groups = {
      grains: 0, vegetables: 0, fruits: 0, meat: 0, seafood: 0,
      eggs: 0, dairy: 0, soyNuts: 0, oil: 0, salt: 0, other: 0
    };
    let caloriesPerPerson = 0;
    let proteinPerPerson = 0;
    table.dishes.forEach(function (d) {
      d.scaled.ingredients.forEach(function (ing) {
        const g = groupFor(ing.n);
        const grams = gramsForIngredient(ing);
        if (grams > 0 && groups[g] != null) groups[g] += grams;
      });
      const os = oilSaltFor(d.recipe);
      groups.oil += os.oil * table.people;
      groups.salt += os.salt * table.people;
      caloriesPerPerson += d.recipe.calories;
      proteinPerPerson += d.recipe.protein;
    });
    if (table.rice) {
      const bowls = table.rice.qty || table.people;
      groups.grains += 150 * bowls;
      caloriesPerPerson += 174;
      proteinPerPerson += 3.5;
    }
    Object.keys(groups).forEach(function (k) {
      groups[k] = Math.round(groups[k] * 10) / 10;
    });
    return {
      groups: groups,
      people: table.people,
      meal: table.meal,
      caloriesPerPerson: caloriesPerPerson,
      proteinPerPerson: proteinPerPerson,
      totalCalories: caloriesPerPerson * table.people,
      totalProtein: proteinPerPerson * table.people
    };
  };

  RB.sumDayNutrition = function (meals, people) {
    const groups = {
      grains: 0, vegetables: 0, fruits: 0, meat: 0, seafood: 0,
      eggs: 0, dairy: 0, soyNuts: 0, oil: 0, salt: 0, other: 0
    };
    let caloriesPerPerson = 0;
    let proteinPerPerson = 0;
    Object.keys(meals || {}).forEach(function (m) {
      const n = meals[m];
      if (!n || !n.groups) return;
      Object.keys(groups).forEach(function (k) { groups[k] += n.groups[k] || 0; });
      caloriesPerPerson += n.caloriesPerPerson || 0;
      proteinPerPerson += n.proteinPerPerson || 0;
    });
    Object.keys(groups).forEach(function (k) {
      groups[k] = Math.round(groups[k] * 10) / 10;
    });
    return {
      groups: groups, people: people || 1, meal: '今天',
      caloriesPerPerson: caloriesPerPerson, proteinPerPerson: proteinPerPerson,
      totalCalories: caloriesPerPerson * (people || 1), totalProtein: proteinPerPerson * (people || 1)
    };
  };

  RB.nutritionRows = function (nutrition, mode, people, profile) {
    const share = mode === 'day' ? 1 : (RB.MEAL_SHARE[nutrition.meal] || 0.35);
    const ppl = people || nutrition.people || 1;
    const rows = RB.NUTRITION_ROWS.map(function (level) {
      let intake = 0;
      const subs = [];
      level.parts.forEach(function (part) {
        intake += nutrition.groups[part] || 0;
        if (part === 'vegetables') subs.push('蔬菜 ' + Math.round(nutrition.groups.vegetables || 0) + 'g');
        if (part === 'fruits') subs.push('水果 ' + Math.round(nutrition.groups.fruits || 0) + 'g');
      });
      const min = level.target[0] * share * ppl;
      const max = level.target[1] * share * ppl;
      const status = intake > max ? 'over' : (intake < min ? 'under' : 'ok');
      return {
        key: level.key, label: level.label,
        intake: Math.round(intake), min: Math.round(min), max: Math.round(max),
        status: status, percent: Math.min(100, Math.round(intake / Math.max(1, max) * 100)),
        sub: subs.join(' · ')
      };
    });
    const oil = nutrition.groups.oil || 0, salt = nutrition.groups.salt || 0;
    const prof = RB.PROFILES[profile] || {};
    const oilRange = prof.oilTarget || [25, 30];
    const saltLimit = prof.saltMax || 5;
    const oilMin = oilRange[0] * share * ppl, oilMax = oilRange[1] * share * ppl;
    const saltMax = saltLimit * share * ppl;
    return {
      share: share, rows: rows,
      oil: { intake: Math.round(oil * 10) / 10, min: Math.round(oilMin), max: Math.round(oilMax), status: oil > oilMax ? 'over' : (oil < oilMin ? 'under' : 'ok'), percent: Math.min(100, Math.round(oil / Math.max(1, oilMax) * 100)) },
      salt: { intake: Math.round(salt * 10) / 10, min: 0, max: Math.round(saltMax * 10) / 10, status: salt > saltMax ? 'over' : 'ok', percent: Math.min(100, Math.round(salt / Math.max(0.1, saltMax) * 100)) }
    };
  };

  RB.PROFILES = {
    one: {
      label: '一人食', sub: '通勤/独居', desc: '快、少浪费、优先一人份',
      people: 1, count: 1, meal: '晚餐', types: ['中式炒菜', '面食/主食'], maxTime: 20, taste: '不限'
    },
    family: {
      label: '家庭', sub: '夫妻/有孩', desc: '荤素搭配、健康、份量足',
      people: 4, count: 3, meal: '晚餐', types: ['中式炒菜', '汤/炖菜', '面食/主食'], maxTime: 45, taste: '不限'
    },
    care: {
      label: '长辈护理', sub: '老人/病后', desc: '清淡、少辣、易咀嚼、汤菜优先',
      people: 2, count: 2, meal: '晚餐', types: ['中式炒菜', '汤/炖菜'], maxTime: 45, taste: '清淡', avoid: ['辣'],
      oilTarget: [20, 25], saltMax: 4
    },
    canteen: {
      label: '食堂/餐厅', sub: '单位/小馆', desc: '出新、多样、创意融合优先',
      people: 6, count: 4, meal: '午餐', types: ['中式炒菜', '汤/炖菜', '面食/主食', '西餐', '凉菜/沙拉', '创意融合'], maxTime: 60, taste: '不限'
    }
  };

  RB.profileBoost = function (recipe, state) {
    const p = state.profile;
    if (!p) return 0;
    const tags = recipe.tags || [];
    let score = 0;
    if (p === 'one') {
      if (recipe.time <= 20) score += 5;
      if (tags.indexOf('快手') !== -1 || tags.indexOf('一人食') !== -1) score += 3;
      if (recipe.complete) score += 2;
    } else if (p === 'family') {
      if (tags.indexOf('家庭') !== -1 || tags.indexOf('儿童') !== -1 || tags.indexOf('长辈') !== -1) score += 4;
      if (recipe.role === '汤' || recipe.role === '主食') score += 3;
      if (tags.indexOf('清淡') !== -1 || tags.indexOf('低卡') !== -1 || tags.indexOf('高蛋白') !== -1) score += 2;
    } else if (p === 'care') {
      if (recipe.taste.indexOf('清淡') !== -1) score += 7;
      if (tags.indexOf('易消化') !== -1 || tags.indexOf('低卡') !== -1 || tags.indexOf('清淡') !== -1) score += 4;
      if (recipe.spice > 1) score -= 8;
      if (recipe.role === '汤') score += 4;
    } else if (p === 'canteen') {
      if (recipe.cuisine === '创意融合' || recipe.cuisine === '西餐') score += 7;
      if (recipe.time <= 30) score += 2;
    }
    return score;
  };

})(typeof window !== 'undefined' ? window : globalThis);
