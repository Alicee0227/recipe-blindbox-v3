'use strict';

const API_URL = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/chat/completions';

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
  const meal = String((body && body.meal) || '晚餐');
  const people = Math.max(1, Math.min(6, Number(body && body.people) || 2));
  const dishes = Array.isArray(body && body.dishes) ? body.dishes.slice(0, 4) : [];
  if (!dishes.length) {
    res.status(400).json({ error: 'empty_table' });
    return;
  }

  const prompt = [
    '你是菜谱盲盒的搭配解释助手。只输出 JSON：{"bullets":["...","...","..."]}。',
    '请用中文写 3 条短句，解释这桌菜为什么这样搭配，每条不超过 42 个字。',
    '必须基于给定事实，不要编造营养数据，不要推荐新菜，不要提品牌。',
    '可以从：荤素/汤主食结构、人数份量、食材缺口、口味/场景 四个角度选。',
    '这桌信息：' + JSON.stringify({
      meal: meal,
      people: people,
      dishes: dishes.map(function (d) { return { name: d.name, role: d.role, cuisine: d.cuisine, time: d.time, calories: d.calories }; }),
      missing: Array.isArray(body.missing) ? body.missing.slice(0, 6) : [],
      perPersonCalories: body.perPersonCalories,
      perPersonProtein: body.perPersonProtein
    })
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
        temperature: 0.5,
        max_tokens: 260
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
    const bullets = Array.isArray(parsed.bullets) ? parsed.bullets.filter(function (x) { return typeof x === 'string' && x.trim(); }).slice(0, 3) : [];
    if (!bullets.length) {
      res.status(502).json({ error: 'empty_bullets' });
      return;
    }
    res.status(200).json({ bullets: bullets });
  } catch (e) {
    res.status(502).json({ error: 'upstream_failed' });
  } finally {
    clearTimeout(timer);
  }
};
