'use strict';

const API_URL = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/chat/completions';
const CUISINES = ['中式炒菜', '汤/炖菜', '面食/主食', '西餐', '凉菜/沙拉', '创意融合'];
const MEALS = ['早餐', '午餐', '晚餐', '加餐'];

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }
  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) {
    res.status(503).json({ error: 'missing_key' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  const text = String((body && body.text) || '').slice(0, 600).trim();
  if (!text) {
    res.status(400).json({ error: 'empty_text' });
    return;
  }

  const prompt = [
    '你是菜谱盲盒的需求解析器。只输出 JSON，不要解释，不要生成菜谱。',
    '把用户的话解析成这些字段：',
    '{"meal":"早餐|午餐|晚餐|加餐","people":1-6,"count":1-4,"maxTime":数字或null,"taste":"不限|咸鲜|清淡|香辣|酸甜","types":["中式炒菜|汤/炖菜|面食/主食|西餐|凉菜/沙拉|创意融合"],"ingredients":[{"name":"食材名","qty":数字,"unit":"个|颗|根|把|盒|g|ml|片|块|罐"}],"avoid":["任意忌口或过敏原，如 辣、海鲜、羊肉、香菜"]}',
    '规则：',
    '- 只解析用户明确说出的信息；没说的字段不要编造，可以省略或给 null。',
    '- types 只能从给定枚举里选；people 必须是 1-6，count 必须是 1-4。',
    '- 时间短/快一点/20分钟等是时间要求，放 maxTime，绝不能当食材；清淡/少油等是口味要求，放 taste。',
    '- ingredients 只放食材，不要把“晚餐、3道菜、4个人”放进去。',
    '- 不要输出菜名、步骤、营养数据。',
    '用户原话：' + text
  ].join('\n');

  const ctrl = new AbortController();
  const timer = setTimeout(function () { ctrl.abort(); }, 8000);
  try {
    const upstream = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: '你只输出合法 JSON，不输出 Markdown。' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2,
        max_tokens: 320
      }),
      signal: ctrl.signal
    });
    if (!upstream.ok) {
      res.status(502).json({ error: 'upstream_' + upstream.status });
      return;
    }
    const data = await upstream.json();
    const content = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    const match = content.match(/\{[\s\S]*\}/);
    if (!match) {
      res.status(502).json({ error: 'bad_json' });
      return;
    }
    const parsed = JSON.parse(match[0]);
    const out = {};
    if (MEALS.indexOf(parsed.meal) !== -1) out.meal = parsed.meal;
    if (Number.isFinite(Number(parsed.people))) out.people = Math.max(1, Math.min(6, Number(parsed.people)));
    if (Number.isFinite(Number(parsed.count))) out.count = Math.max(1, Math.min(4, Number(parsed.count)));
    if (Array.isArray(parsed.types)) out.types = parsed.types.filter(function (t) { return CUISINES.indexOf(t) !== -1; }).slice(0, 5);
    if (Number.isFinite(Number(parsed.maxTime)) && Number(parsed.maxTime) > 0) out.maxTime = Math.max(5, Math.min(180, Number(parsed.maxTime)));
    if (['不限', '咸鲜', '清淡', '香辣', '酸甜'].indexOf(parsed.taste) !== -1) out.taste = parsed.taste;
    if (Array.isArray(parsed.ingredients)) {
      out.ingredients = parsed.ingredients.filter(function (i) {
        return i && typeof i.name === 'string' && i.name.trim();
      }).slice(0, 12).map(function (i) {
        return { name: i.name.trim().slice(0, 12), qty: Number(i.qty) > 0 ? Number(i.qty) : 1, unit: typeof i.unit === 'string' ? i.unit : '份' };
      });
    }
    if (Array.isArray(parsed.avoid)) out.avoid = parsed.avoid.filter(function (a) { return typeof a === 'string'; }).slice(0, 8);
    res.status(200).json(out);
  } catch (e) {
    res.status(502).json({ error: 'upstream_failed' });
  } finally {
    clearTimeout(timer);
  }
};
