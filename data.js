/* 菜谱盲盒 · 演示数据
 * 说明：菜谱、营养值和价格为演示用估算，不构成营养或医疗建议。
 * 生产环境应接入经过审核的菜谱库与营养成分库。
 */
(function (root) {
  'use strict';
  const RB = (root.RB = root.RB || {});
  const R = [];

  R.push({
    id: 'tomato-egg',
    name: '番茄炒蛋',
    emoji: '🍅',
    hue: 12,
    desc: '酸甜多汁，拌饭一绝，15 分钟搞定的国民家常菜。',
    time: 15, difficulty: '简单', servings: 2,
    calories: 320, protein: 16, carbs: 20, fat: 18, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['一人食', '家庭', '儿童'],
    tags: ['快手', '下饭', '家常'],
    contains: ['鸡蛋'],
    highlight: '蛋白质和番茄红素都在线，孩子也爱吃',
    ingredients: [
      { n: '番茄', q: '2 个', main: true },
      { n: '鸡蛋', q: '3 个', main: true },
      { n: '小葱', q: '1 根' }
    ],
    steps: [
      '番茄切块，鸡蛋加一小撮盐打散。',
      '热锅冷油，倒入蛋液炒到半凝固就盛出。',
      '余油下番茄，中火炒出汁，加半勺糖和少许盐。',
      '倒回鸡蛋翻匀，撒葱花出锅。'
    ],
    tip: '番茄先用少许油炒软，汤汁更浓；一点糖只提鲜，不会明显发甜。'
  });

  R.push({
    id: 'garlic-broccoli',
    name: '蒜蓉西兰花',
    emoji: '🥦',
    hue: 110,
    desc: '蒜香扑鼻，脆嫩清爽，冰箱里最不会出错的一把绿。',
    time: 12, difficulty: '简单', servings: 2,
    calories: 180, protein: 9, carbs: 14, fat: 9, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['健身', '一人食', '长辈'],
    tags: ['低卡', '高纤', '快手'],
    contains: [],
    highlight: '一整盘不到 200 kcal，减脂期可以放心夹',
    ingredients: [
      { n: '西兰花', q: '1 颗', main: true },
      { n: '蒜', q: '4 瓣' }
    ],
    steps: [
      '西兰花切小朵，淡盐水泡 5 分钟后冲净。',
      '水开加盐和几滴油，西兰花焯 1 分钟捞出。',
      '热锅少油，小火炒香蒜末。',
      '倒入西兰花大火翻炒，加盐和少许蚝油，30 秒出锅。'
    ],
    tip: '焯水时加盐和油，颜色更绿；别焯太久，脆一点才好吃。'
  });

  R.push({
    id: 'pan-chicken',
    name: '香煎鸡胸配时蔬',
    emoji: '🍗',
    hue: 28,
    desc: '高蛋白低脂的一盘，健身日的标准答案。',
    time: 20, difficulty: '简单', servings: 1,
    calories: 380, protein: 46, carbs: 18, fat: 13, spice: 0,
    taste: ['咸鲜'], crowd: ['健身', '一人食'],
    tags: ['高蛋白', '低脂', '减脂'],
    contains: [],
    highlight: '46g 蛋白质，训练后补得刚刚好',
    ingredients: [
      { n: '鸡胸肉', q: '200g', main: true },
      { n: '西兰花', q: '1 小颗', main: true },
      { n: '胡萝卜', q: '半根', main: true }
    ],
    steps: [
      '鸡胸横刀片薄，用盐、黑胡椒和少许橄榄油腌 10 分钟。',
      '西兰花、胡萝卜切好，水开焯 1 分钟。',
      '平底锅中小火，鸡胸每面煎 3–4 分钟至金黄。',
      '同锅把蔬菜翻炒，撒黑胡椒装盘。'
    ],
    tip: '鸡胸片薄、火别大，才不会柴；出锅静置 2 分钟再切更多汁。'
  });

  R.push({
    id: 'mapo-tofu',
    name: '麻婆豆腐',
    emoji: '🌶️',
    hue: 6,
    desc: '麻辣鲜香，一勺就能干掉一碗饭。',
    time: 20, difficulty: '中等', servings: 2,
    calories: 420, protein: 22, carbs: 16, fat: 29, spice: 2,
    taste: ['香辣'], crowd: ['一人食', '家庭'],
    tags: ['下饭', '川味'],
    contains: ['辣', '猪肉'],
    highlight: '植物蛋白加肉末，麻辣过瘾又顶饱',
    ingredients: [
      { n: '豆腐', q: '1 盒', main: true },
      { n: '猪肉末', q: '100g', main: true },
      { n: '豆瓣酱', q: '1 勺' },
      { n: '花椒粉', q: '少许' }
    ],
    steps: [
      '豆腐切块，盐水焯 1 分钟捞出。',
      '热油炒散肉末，加豆瓣酱炒出红油。',
      '加半碗水煮开，下豆腐小火煮 3 分钟。',
      '淋水淀粉勾芡，撒花椒粉和葱花。'
    ],
    tip: '豆腐先盐水焯一下不易碎；豆瓣酱本身咸，盐要少放。'
  });

  R.push({
    id: 'kungpao-chicken',
    name: '宫保鸡丁',
    emoji: '🥜',
    hue: 20,
    desc: '酸甜微辣，花生脆香，外卖点击率王者。',
    time: 25, difficulty: '中等', servings: 2,
    calories: 480, protein: 32, carbs: 26, fat: 26, spice: 2,
    taste: ['香辣', '酸甜'], crowd: ['家庭'],
    tags: ['下饭', '经典'],
    contains: ['辣', '花生'],
    highlight: '酸甜辣三重奏，花生是灵魂',
    ingredients: [
      { n: '鸡腿肉', q: '300g', main: true },
      { n: '花生米', q: '50g', main: true },
      { n: '黄瓜', q: '半根', main: true },
      { n: '干辣椒', q: '5 个' }
    ],
    steps: [
      '鸡腿肉切丁，加生抽、淀粉腌 10 分钟。',
      '调碗汁：生抽、醋、糖、淀粉和少许水。',
      '热油滑炒鸡丁至变色，盛出。',
      '炒香干辣椒和花椒，下黄瓜丁、鸡丁和碗汁。',
      '汤汁收浓后关火，倒入花生米翻匀。'
    ],
    tip: '花生最后放才脆；碗汁提前调好，下锅才不会手忙脚乱。'
  });

  R.push({
    id: 'pepper-potato',
    name: '青椒土豆丝',
    emoji: '🥔',
    hue: 42,
    desc: '脆爽下饭，零失败的家常快手菜。',
    time: 15, difficulty: '简单', servings: 2,
    calories: 260, protein: 7, carbs: 38, fat: 9, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭', '一人食'],
    tags: ['素食', '快手', '下饭'],
    contains: [],
    highlight: '两块钱的土豆，也能炒出餐馆的锅气',
    ingredients: [
      { n: '土豆', q: '2 个', main: true },
      { n: '青椒', q: '1 个', main: true }
    ],
    steps: [
      '土豆切细丝，清水冲两遍去淀粉。',
      '青椒切丝，蒜切片。',
      '热锅热油，下土豆丝大火快炒 1 分钟。',
      '加青椒、盐和少许醋，再炒 1 分钟出锅。'
    ],
    tip: '土豆丝泡水去淀粉才脆；全程大火，别炒软。'
  });

  R.push({
    id: 'hand-cabbage',
    name: '手撕包菜',
    emoji: '🥬',
    hue: 95,
    desc: '锅气十足，比外卖还快的下饭素菜。',
    time: 12, difficulty: '简单', servings: 2,
    calories: 190, protein: 5, carbs: 18, fat: 11, spice: 1,
    taste: ['咸鲜', '香辣'], crowd: ['家庭'],
    tags: ['快手', '素食'],
    contains: ['辣'],
    highlight: '大火 3 分钟，脆甜带一点锅气',
    ingredients: [
      { n: '包菜', q: '半颗', main: true },
      { n: '干辣椒', q: '3 个' },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '包菜用手撕成大片，洗净沥干。',
      '热锅热油，下干辣椒和蒜末爆香。',
      '倒入包菜大火快炒 2 分钟。',
      '加盐和少许生抽，炒匀立刻出锅。'
    ],
    tip: '手撕比刀切更入味；包菜一定沥干，不然会出水。'
  });

  R.push({
    id: 'cucumber-salad',
    name: '凉拌黄瓜',
    emoji: '🥒',
    hue: 130,
    desc: '免开火，3 分钟上桌的清爽小菜。',
    time: 8, difficulty: '简单', servings: 1,
    calories: 90, protein: 2, carbs: 8, fat: 5, spice: 0,
    taste: ['酸甜', '清淡'], crowd: ['健身', '一人食'],
    tags: ['低卡', '免开火'],
    contains: [],
    highlight: '不到 100 kcal，解腻又补水',
    ingredients: [
      { n: '黄瓜', q: '1 根', main: true },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '黄瓜拍裂切段，加盐腌 5 分钟倒掉水。',
      '蒜末、醋、生抽、少许糖和香油调汁。',
      '拌匀，撒白芝麻。',
      '冰箱冷藏 10 分钟更爽口。'
    ],
    tip: '拍过的黄瓜更挂汁；怕咸的话腌完用清水冲一下。'
  });

  R.push({
    id: 'cola-wings',
    name: '可乐鸡翅',
    emoji: '🍗',
    hue: 30,
    desc: '甜咸油亮，小朋友和大人都抢着吃。',
    time: 30, difficulty: '简单', servings: 2,
    calories: 520, protein: 28, carbs: 36, fat: 28, spice: 0,
    taste: ['咸鲜', '酸甜'], crowd: ['家庭', '儿童'],
    tags: ['下饭', '儿童'],
    contains: [],
    highlight: '零厨艺友好，甜咸口的孩子最爱',
    ingredients: [
      { n: '鸡翅', q: '8 个', main: true },
      { n: '可乐', q: '1 罐', main: true },
      { n: '姜', q: '3 片' }
    ],
    steps: [
      '鸡翅两面划刀，冷水下锅焯水。',
      '热锅少油，鸡翅煎至两面金黄。',
      '加姜片、生抽和可乐，没过鸡翅。',
      '中小火焖 15 分钟，大火收汁。'
    ],
    tip: '收汁时勤翻动，糖分容易糊；想少甜就用无糖可乐加一点冰糖。'
  });

  R.push({
    id: 'braised-drumstick',
    name: '红烧鸡腿',
    emoji: '🍗',
    hue: 24,
    desc: '软烂入味的一锅硬菜，配米饭太香了。',
    time: 40, difficulty: '中等', servings: 2,
    calories: 560, protein: 34, carbs: 22, fat: 36, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭'],
    tags: ['硬菜', '下饭'],
    contains: [],
    highlight: '一锅出，汤汁拌饭是隐藏吃法',
    ingredients: [
      { n: '鸡腿', q: '2 个', main: true },
      { n: '土豆', q: '1 个', main: true },
      { n: '姜', q: '3 片' }
    ],
    steps: [
      '鸡腿剁块，冷水下锅焯水。',
      '热锅少油，鸡腿煎到表面微黄。',
      '加姜片、生抽、老抽和热水，小火炖 20 分钟。',
      '下土豆块再炖 10 分钟，大火收汁。'
    ],
    tip: '鸡腿先煎皮更香；一定加热水，冷水会让肉变柴。'
  });

  R.push({
    id: 'steamed-perch',
    name: '清蒸鲈鱼',
    emoji: '🐟',
    hue: 190,
    desc: '鲜嫩不腥，长辈最爱的清淡硬菜。',
    time: 25, difficulty: '中等', servings: 2,
    calories: 300, protein: 36, carbs: 4, fat: 15, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['家庭', '长辈'],
    tags: ['高蛋白', '低脂', '宴客'],
    contains: ['海鲜'],
    highlight: '高蛋白低脂，清蒸保留最本真的鲜',
    ingredients: [
      { n: '鲈鱼', q: '1 条', main: true },
      { n: '小葱', q: '2 根' },
      { n: '姜', q: '4 片' }
    ],
    steps: [
      '鱼处理干净，两面划刀，抹少许盐和料酒，铺姜片。',
      '水开后上锅蒸 8–10 分钟。',
      '倒掉盘中腥水，铺上葱丝。',
      '淋蒸鱼豉油，浇一勺热油激香。'
    ],
    tip: '1 斤左右的鱼蒸 8 分钟，关火焖 2 分钟最嫩。'
  });

  R.push({
    id: 'garlic-shrimp',
    name: '蒜香虾仁',
    emoji: '🍤',
    hue: 16,
    desc: 'Q 弹鲜甜，10 分钟搞定的高蛋白。',
    time: 15, difficulty: '简单', servings: 1,
    calories: 240, protein: 30, carbs: 8, fat: 10, spice: 0,
    taste: ['咸鲜'], crowd: ['健身', '一人食'],
    tags: ['高蛋白', '快手'],
    contains: ['海鲜'],
    highlight: '30g 蛋白质，热量却只有 240 kcal',
    ingredients: [
      { n: '虾仁', q: '200g', main: true },
      { n: '西兰花', q: '1 小颗', main: true },
      { n: '蒜', q: '4 瓣' }
    ],
    steps: [
      '虾仁去虾线，用盐、料酒和淀粉抓匀腌 5 分钟。',
      '西兰花焯水 1 分钟。',
      '热油炒香蒜末，下虾仁煎至变色。',
      '加西兰花、盐和黑胡椒翻匀出锅。'
    ],
    tip: '虾仁别久炒，变色卷曲就出锅，口感才弹。'
  });

  R.push({
    id: 'tomato-beef',
    name: '番茄牛腩',
    emoji: '🍲',
    hue: 8,
    desc: '炖到软烂的牛腩，汤汁拌饭能多吃一碗。',
    time: 90, difficulty: '中等', servings: 3,
    calories: 620, protein: 38, carbs: 28, fat: 38, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['家庭'],
    tags: ['炖菜', '硬菜'],
    contains: ['牛肉'],
    highlight: '慢炖出的胶质和番茄酸甜，周末值得',
    ingredients: [
      { n: '牛腩', q: '500g', main: true, m: ['牛腩', '牛肉'] },
      { n: '番茄', q: '3 个', main: true },
      { n: '洋葱', q: '半个', main: true }
    ],
    steps: [
      '牛腩切块，冷水下锅焯水，冲净浮沫。',
      '番茄切块，洋葱切丝。',
      '热油炒香洋葱，下番茄炒出沙。',
      '加牛腩、生抽和热水，小火炖 70 分钟。',
      '加盐调味，大火收一下汁。'
    ],
    tip: '番茄分两次放：一半炖化出汤，一半最后 20 分钟放，保留果肉。'
  });

  R.push({
    id: 'potato-beef',
    name: '土豆炖牛肉',
    emoji: '🍲',
    hue: 26,
    desc: '一锅到底的踏实家常味，越炖越香。',
    time: 70, difficulty: '中等', servings: 3,
    calories: 580, protein: 36, carbs: 32, fat: 32, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭'],
    tags: ['炖菜', '下饭'],
    contains: ['牛肉'],
    highlight: '有肉有菜有主食，一锅解决一顿饭',
    ingredients: [
      { n: '牛肉', q: '400g', main: true, m: ['牛肉', '牛腩'] },
      { n: '土豆', q: '2 个', main: true },
      { n: '胡萝卜', q: '1 根', main: true }
    ],
    steps: [
      '牛肉切块，冷水下锅焯水。',
      '热油炒香姜片和牛肉，加生抽、老抽。',
      '倒入热水没过牛肉，小火炖 40 分钟。',
      '下土豆和胡萝卜，再炖 20 分钟，加盐收汁。'
    ],
    tip: '盐最后放，牛肉更容易炖烂；土豆切大块才不散。'
  });

  R.push({
    id: 'curry-chicken',
    name: '咖喱鸡',
    emoji: '🍛',
    hue: 44,
    desc: '浓郁开胃的一锅出，拌饭拌面都好吃。',
    time: 40, difficulty: '简单', servings: 3,
    calories: 560, protein: 30, carbs: 46, fat: 26, spice: 1,
    taste: ['咸鲜', '香辣'], crowd: ['家庭'],
    tags: ['一锅出', '下饭'],
    contains: ['辣'],
    highlight: '一锅炖好，第二天的便当也解决了',
    ingredients: [
      { n: '鸡腿', q: '2 个', main: true },
      { n: '土豆', q: '1 个', main: true },
      { n: '胡萝卜', q: '1 根', main: true },
      { n: '咖喱块', q: '2 小块', main: true }
    ],
    steps: [
      '鸡腿切块，土豆和胡萝卜切滚刀块。',
      '热油煎鸡块至表面变色。',
      '下土豆、胡萝卜翻炒，加热水没过食材。',
      '小火煮 20 分钟，关火放入咖喱块搅化，再小火煮 5 分钟。'
    ],
    tip: '咖喱块最后放，小火搅到化开；大火容易糊底。'
  });

  R.push({
    id: 'mushroom-chicken',
    name: '香菇滑鸡',
    emoji: '🍄',
    hue: 32,
    desc: '蒸出来的嫩滑，少油又入味。',
    time: 35, difficulty: '简单', servings: 2,
    calories: 450, protein: 35, carbs: 18, fat: 24, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭', '长辈'],
    tags: ['蒸菜', '低油'],
    contains: [],
    highlight: '不用看火，腌好上锅蒸就行',
    ingredients: [
      { n: '鸡腿', q: '2 个', main: true },
      { n: '香菇', q: '6 朵', main: true },
      { n: '姜', q: '3 片' }
    ],
    steps: [
      '鸡腿切块，加生抽、蚝油、淀粉和姜丝腌 15 分钟。',
      '香菇泡发切片，铺在盘底。',
      '铺上鸡块，水开上锅蒸 15 分钟。',
      '撒葱花，淋少许热油。'
    ],
    tip: '腌时加一勺淀粉，鸡肉更滑；香菇泡发的水可以代替部分高汤。'
  });

  R.push({
    id: 'oyster-lettuce',
    name: '蚝油生菜',
    emoji: '🥬',
    hue: 120,
    desc: '10 分钟上桌，脆嫩鲜甜的解腻担当。',
    time: 8, difficulty: '简单', servings: 1,
    calories: 110, protein: 4, carbs: 10, fat: 6, spice: 0,
    taste: ['咸鲜'], crowd: ['健身', '一人食'],
    tags: ['快手', '低卡'],
    contains: ['海鲜'],
    highlight: '大鱼大肉之后，最想来一口这个',
    ingredients: [
      { n: '生菜', q: '1 颗', main: true },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '生菜洗净掰大片。',
      '水开加少许盐和油，生菜烫 10 秒捞出。',
      '热油炒香蒜末，加蚝油、生抽和少许水煮开。',
      '把酱汁淋在生菜上。'
    ],
    tip: '生菜别久烫，10 秒足够脆；酱汁稍微勾薄芡更好挂。'
  });

  R.push({
    id: 'baby-cabbage',
    name: '上汤娃娃菜',
    emoji: '🥬',
    hue: 88,
    desc: '清甜软嫩，一碗暖胃的家常汤菜。',
    time: 15, difficulty: '简单', servings: 2,
    calories: 160, protein: 9, carbs: 14, fat: 8, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['家庭', '长辈'],
    tags: ['清淡', '低卡'],
    contains: [],
    highlight: '汤菜一体，胃不舒服时也能吃',
    ingredients: [
      { n: '娃娃菜', q: '1 颗', main: true },
      { n: '蒜', q: '3 瓣' },
      { n: '枸杞', q: '一小把' }
    ],
    steps: [
      '娃娃菜纵向切条。',
      '蒜末炒香，加一碗水或高汤煮开。',
      '下娃娃菜煮 3 分钟。',
      '加盐和枸杞，淋少许香油。'
    ],
    tip: '有皮蛋和咸蛋可以加，鲜味更足；演示版从简。'
  });

  R.push({
    id: 'wintermelon-rib',
    name: '冬瓜排骨汤',
    emoji: '🍲',
    hue: 150,
    desc: '清甜不腻，炖一锅全家都能喝。',
    time: 60, difficulty: '简单', servings: 3,
    calories: 340, protein: 26, carbs: 12, fat: 20, spice: 0,
    taste: ['清淡'], crowd: ['家庭', '长辈'],
    tags: ['汤', '低油'],
    contains: ['猪肉'],
    highlight: '清清爽爽一锅汤，夏天喝尤其舒服',
    ingredients: [
      { n: '排骨', q: '400g', main: true },
      { n: '冬瓜', q: '300g', main: true },
      { n: '姜', q: '3 片' }
    ],
    steps: [
      '排骨冷水下锅焯水，冲净。',
      '加姜片和足量热水，小火炖 40 分钟。',
      '冬瓜去皮切块，下锅再煮 15 分钟。',
      '加盐，撒葱花。'
    ],
    tip: '冬瓜后放才不会炖化；用热水炖汤更清。'
  });

  R.push({
    id: 'seaweed-egg-soup',
    name: '紫菜蛋花汤',
    emoji: '🥣',
    hue: 200,
    desc: '5 分钟搞定的快手汤，鲜到不用放味精。',
    time: 8, difficulty: '简单', servings: 2,
    calories: 90, protein: 7, carbs: 5, fat: 4, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['一人食', '家庭'],
    tags: ['快手', '低卡', '汤'],
    contains: ['鸡蛋', '海鲜'],
    highlight: '一碗热汤，把一顿饭变得完整',
    ingredients: [
      { n: '紫菜', q: '1 小把', main: true },
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '虾皮', q: '一小撮' }
    ],
    steps: [
      '水开下紫菜和虾皮。',
      '蛋液沿锅边淋入，用筷子轻轻划散。',
      '加盐和白胡椒。',
      '滴几滴香油出锅。'
    ],
    tip: '蛋液沿锅边淋、别猛搅，蛋花更漂亮。'
  });

  R.push({
    id: 'egg-fried-rice',
    name: '蛋炒饭',
    emoji: '🍚',
    hue: 46,
    desc: '剩饭的高光时刻，粒粒分明。',
    time: 12, difficulty: '简单', servings: 1,
    calories: 480, protein: 18, carbs: 58, fat: 18, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食'],
    tags: ['快手', '一人食', '剩饭改造'],
    contains: ['鸡蛋'],
    highlight: '一碗剩饭、两个鸡蛋，就是踏实的一餐',
    ingredients: [
      { n: '米饭', q: '1 碗', main: true },
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '胡萝卜', q: '半根', main: true },
      { n: '小葱', q: '1 根' }
    ],
    steps: [
      '鸡蛋打散，热锅炒到半熟盛出。',
      '下胡萝卜丁炒软，倒入隔夜饭压散。',
      '加鸡蛋、盐和少许生抽，大火翻炒。',
      '撒葱花出锅。'
    ],
    tip: '隔夜饭提前抓散；全程大火，才有锅气。'
  });

  R.push({
    id: 'scallion-noodles',
    name: '葱油拌面',
    emoji: '🍜',
    hue: 38,
    desc: '葱香浓郁，10 分钟治愈深夜的饿。',
    time: 15, difficulty: '简单', servings: 1,
    calories: 520, protein: 14, carbs: 72, fat: 20, spice: 0,
    taste: ['咸鲜', '酸甜'], crowd: ['一人食'],
    tags: ['快手', '主食'],
    contains: ['麸质'],
    highlight: '葱油一次多熬点，能香好几天',
    ingredients: [
      { n: '面条', q: '1 把', main: true },
      { n: '小葱', q: '1 把', main: true }
    ],
    steps: [
      '小火慢炸葱段至焦黄，捞出。',
      '葱油加生抽、老抽和糖煮开。',
      '面条煮熟捞出。',
      '淋葱油汁拌匀，放上葱段。'
    ],
    tip: '葱一定小火炸，焦了会苦；面条留一点水更好拌。'
  });

  R.push({
    id: 'shrimp-egg',
    name: '虾仁滑蛋',
    emoji: '🍤',
    hue: 40,
    desc: '嫩到会抖的滑蛋，高蛋白又快手。',
    time: 12, difficulty: '简单', servings: 1,
    calories: 300, protein: 28, carbs: 8, fat: 16, spice: 0,
    taste: ['咸鲜', '清淡'], crowd: ['健身', '一人食'],
    tags: ['高蛋白', '快手'],
    contains: ['海鲜', '鸡蛋'],
    highlight: '嫩滑口感，牙口不好也能吃',
    ingredients: [
      { n: '虾仁', q: '150g', main: true },
      { n: '鸡蛋', q: '3 个', main: true }
    ],
    steps: [
      '虾仁腌 5 分钟，滑炒至变色盛出。',
      '鸡蛋加盐和少许牛奶打散。',
      '蛋液下锅，小火用铲子推至半凝固。',
      '倒回虾仁，翻匀立刻出锅。'
    ],
    tip: '全程小火，蛋液八成熟就关火，余温会继续加热。'
  });

  R.push({
    id: 'veggie-pancake',
    name: '蔬菜鸡蛋饼',
    emoji: '🥞',
    hue: 48,
    desc: '有菜有蛋的早餐，孩子也愿意吃。',
    time: 15, difficulty: '简单', servings: 2,
    calories: 340, protein: 18, carbs: 30, fat: 16, spice: 0,
    taste: ['咸鲜'], crowd: ['儿童', '一人食'],
    tags: ['早餐', '儿童'],
    contains: ['鸡蛋', '麸质'],
    highlight: '把蔬菜藏进饼里，挑食也能吃下去',
    ingredients: [
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '面粉', q: '80g', main: true },
      { n: '胡萝卜', q: '半根', main: true },
      { n: '小葱', q: '1 根' }
    ],
    steps: [
      '胡萝卜擦丝，加鸡蛋、面粉和水调成糊。',
      '加盐和葱花拌匀。',
      '平底锅刷油，倒入面糊摊平。',
      '小火两面煎金黄。'
    ],
    tip: '面糊调到像酸奶的稠度最好摊；一次别倒太多。'
  });

  R.push({
    id: 'di-san-xian',
    name: '地三鲜',
    emoji: '🍆',
    hue: 280,
    desc: '茄子土豆青椒的经典组合，素菜也能很下饭。',
    time: 30, difficulty: '中等', servings: 2,
    calories: 460, protein: 11, carbs: 42, fat: 27, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭'],
    tags: ['素食', '下饭'],
    contains: [],
    highlight: '没有肉，也能吃得心满意足',
    ingredients: [
      { n: '茄子', q: '1 个', main: true },
      { n: '土豆', q: '1 个', main: true },
      { n: '青椒', q: '1 个', main: true }
    ],
    steps: [
      '茄子切滚刀块，撒盐腌 10 分钟后挤水。',
      '土豆、青椒切块。',
      '茄子、土豆分别煎至表面金黄。',
      '蒜末炒香，加酱汁和青椒翻炒收汁。'
    ],
    tip: '茄子腌过少吸油；不想油炸就用平底锅慢慢煎。'
  });

  R.push({
    id: 'hot-sour-potato',
    name: '酸辣土豆丝',
    emoji: '🌶️',
    hue: 14,
    desc: '酸辣脆爽，一道菜就能配两碗饭。',
    time: 15, difficulty: '简单', servings: 2,
    calories: 240, protein: 6, carbs: 36, fat: 8, spice: 2,
    taste: ['香辣', '酸甜'], crowd: ['家庭'],
    tags: ['快手', '下饭'],
    contains: ['辣'],
    highlight: '酸辣开胃，没胃口时的救星',
    ingredients: [
      { n: '土豆', q: '2 个', main: true },
      { n: '干辣椒', q: '3 个' },
      { n: '醋', q: '1 勺' }
    ],
    steps: [
      '土豆切细丝，泡水去淀粉。',
      '热油下干辣椒和蒜末。',
      '大火下土豆丝炒 1 分钟。',
      '沿锅边淋醋，加盐再炒 1 分钟。'
    ],
    tip: '醋分两次放，起锅前再补一点，酸香更有层次。'
  });

  R.push({
    id: 'celery-tofu',
    name: '芹菜炒香干',
    emoji: '🌿',
    hue: 100,
    desc: '清爽有嚼劲，配粥配饭都合适。',
    time: 15, difficulty: '简单', servings: 2,
    calories: 280, protein: 18, carbs: 14, fat: 17, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食', '长辈'],
    tags: ['快手', '高纤'],
    contains: [],
    highlight: '植物蛋白加膳食纤维，清爽不寡淡',
    ingredients: [
      { n: '芹菜', q: '2 根', main: true },
      { n: '香干', q: '3 块', main: true }
    ],
    steps: [
      '芹菜切段，香干切条。',
      '水开焯芹菜 30 秒。',
      '热油炒香蒜末，下香干煎一下。',
      '加芹菜、盐和生抽，大火炒 1 分钟。'
    ],
    tip: '芹菜焯水去涩，口感更脆；香干先煎更香。'
  });

  R.push({
    id: 'wood-ear-yam',
    name: '木耳炒山药',
    emoji: '🍄',
    hue: 210,
    desc: '清清爽爽的一盘，养胃不油腻。',
    time: 15, difficulty: '简单', servings: 2,
    calories: 220, protein: 6, carbs: 30, fat: 8, spice: 0,
    taste: ['清淡'], crowd: ['长辈', '家庭'],
    tags: ['清淡', '养生'],
    contains: [],
    highlight: '少油少盐，适合想吃点清淡的晚上',
    ingredients: [
      { n: '木耳', q: '1 小把', main: true },
      { n: '山药', q: '1 根', main: true },
      { n: '胡萝卜', q: '半根', main: true }
    ],
    steps: [
      '木耳泡发撕小朵，山药切片泡水。',
      '水开焯山药和木耳 1 分钟。',
      '热油下胡萝卜片炒软。',
      '加山药、木耳和盐，翻炒 1 分钟。'
    ],
    tip: '山药选脆的，焯水后不易粘锅；戴手套削皮防痒。'
  });

  R.push({
    id: 'boiled-shrimp',
    name: '白灼虾',
    emoji: '🦐',
    hue: 4,
    desc: '原汁原味的鲜甜，蘸料是灵魂。',
    time: 10, difficulty: '简单', servings: 1,
    calories: 180, protein: 32, carbs: 2, fat: 4, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['健身', '家庭'],
    tags: ['高蛋白', '低脂', '快手'],
    contains: ['海鲜'],
    highlight: '32g 蛋白质，几乎没有碳水负担',
    ingredients: [
      { n: '鲜虾', q: '300g', main: true, m: ['虾仁', '鲜虾'] },
      { n: '姜', q: '3 片' },
      { n: '小葱', q: '1 根' }
    ],
    steps: [
      '虾去虾线。',
      '水开加姜片、葱段和料酒。',
      '下虾煮 2 分钟至变红。',
      '捞出过冰水，配生抽姜末蘸料。'
    ],
    tip: '煮久肉会老，变红卷曲就捞；过冰水更弹。'
  });

  R.push({
    id: 'korean-bibimbap',
    name: '韩式拌饭',
    emoji: '🍚',
    hue: 18,
    desc: '一锅出的满足感，酱一拌就香。',
    time: 25, difficulty: '简单', servings: 1,
    calories: 560, protein: 24, carbs: 62, fat: 22, spice: 2,
    taste: ['香辣'], crowd: ['一人食'],
    tags: ['一锅出', '下饭'],
    contains: ['鸡蛋', '辣'],
    highlight: '蔬菜、蛋白、主食一碗齐活',
    ingredients: [
      { n: '米饭', q: '1 碗', main: true },
      { n: '鸡蛋', q: '1 个', main: true },
      { n: '菠菜', q: '1 小把', main: true },
      { n: '胡萝卜', q: '半根', main: true },
      { n: '韩式辣酱', q: '1 勺', main: true }
    ],
    steps: [
      '菠菜焯水，胡萝卜切丝炒软。',
      '煎一个溏心蛋。',
      '米饭铺碗底，摆上蔬菜。',
      '加辣酱和香油，放煎蛋拌匀。'
    ],
    tip: '辣酱加一点雪碧或糖调稀，更好拌开。'
  });

  R.push({
    id: 'beef-rice',
    name: '日式肥牛饭',
    emoji: '🍱',
    hue: 34,
    desc: '甜咸酱汁裹着肥牛，比外卖更快。',
    time: 20, difficulty: '简单', servings: 1,
    calories: 680, protein: 34, carbs: 64, fat: 30, spice: 0,
    taste: ['咸鲜', '酸甜'], crowd: ['一人食'],
    tags: ['一人食', '下饭'],
    contains: ['牛肉', '鸡蛋'],
    highlight: '酱汁拌饭，疲惫的一天需要这一碗',
    ingredients: [
      { n: '肥牛', q: '200g', main: true, m: ['肥牛', '牛肉'] },
      { n: '洋葱', q: '半个', main: true },
      { n: '米饭', q: '1 碗', main: true },
      { n: '鸡蛋', q: '1 个', main: true }
    ],
    steps: [
      '洋葱切丝，加生抽、糖和水煮软。',
      '下肥牛涮至变色。',
      '鸡蛋打散淋入，盖盖焖 30 秒。',
      '连汁浇在米饭上。'
    ],
    tip: '肥牛别久煮；蛋液半熟最嫩。'
  });

  R.push({
    id: 'tomato-pasta',
    name: '番茄意面',
    emoji: '🍝',
    hue: 10,
    desc: '酸甜浓郁，一人食的仪式感。',
    time: 25, difficulty: '简单', servings: 1,
    calories: 520, protein: 16, carbs: 78, fat: 14, spice: 0,
    taste: ['酸甜'], crowd: ['一人食', '儿童'],
    tags: ['主食', '儿童'],
    contains: ['麸质'],
    highlight: '比泡面多花 15 分钟，幸福感翻倍',
    ingredients: [
      { n: '意面', q: '100g', main: true },
      { n: '番茄', q: '2 个', main: true },
      { n: '洋葱', q: '半个', main: true }
    ],
    steps: [
      '意面煮至微硬，留半碗面汤。',
      '洋葱炒软，下番茄炒出沙。',
      '加番茄酱、盐和面汤煮浓。',
      '倒入意面拌匀，撒黑胡椒。'
    ],
    tip: '面汤里的淀粉能让酱汁挂住面，别全倒掉。'
  });

  R.push({
    id: 'oat-yogurt',
    name: '燕麦酸奶碗',
    emoji: '🥣',
    hue: 320,
    desc: '免开火的高蛋白早餐，5 分钟端上桌。',
    time: 5, difficulty: '简单', servings: 1,
    calories: 320, protein: 18, carbs: 42, fat: 9, spice: 0,
    taste: ['酸甜', '清淡'], crowd: ['健身', '一人食'],
    tags: ['早餐', '免开火', '高蛋白'],
    contains: ['乳制品', '麸质'],
    highlight: '18g 蛋白质，早上不用开火也能吃好',
    ingredients: [
      { n: '燕麦', q: '50g', main: true },
      { n: '酸奶', q: '150g', main: true },
      { n: '香蕉', q: '1 根', main: true },
      { n: '蓝莓', q: '一小把', main: true }
    ],
    steps: [
      '燕麦加酸奶拌匀。',
      '香蕉切片，蓝莓洗净。',
      '铺在燕麦上。',
      '撒坚果或蜂蜜。'
    ],
    tip: '提前一晚冷藏，口感更像布丁。'
  });

  R.push({
    id: 'avocado-egg-salad',
    name: '牛油果鸡蛋沙拉',
    emoji: '🥑',
    hue: 90,
    desc: '清爽饱腹，减脂期也能吃得开心。',
    time: 12, difficulty: '简单', servings: 1,
    calories: 380, protein: 19, carbs: 16, fat: 28, spice: 0,
    taste: ['清淡'], crowd: ['健身', '一人食'],
    tags: ['低卡', '高蛋白', '免开火'],
    contains: ['鸡蛋'],
    highlight: '优质脂肪加蛋白质，饱腹感很持久',
    ingredients: [
      { n: '牛油果', q: '1 个', main: true },
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '生菜', q: '4 片', main: true },
      { n: '小番茄', q: '6 个', main: true }
    ],
    steps: [
      '鸡蛋煮 8 分钟，过冷水剥壳切块。',
      '牛油果切块，生菜撕片。',
      '调油醋汁：橄榄油、柠檬汁、盐和黑胡椒。',
      '全部拌匀。'
    ],
    tip: '牛油果选捏起来微软的；柠檬汁可以防氧化。'
  });

  R.push({
    id: 'steamed-egg',
    name: '蒸蛋羹',
    emoji: '🥚',
    hue: 50,
    desc: '嫩滑像布丁，老人孩子都好入口。',
    time: 12, difficulty: '简单', servings: 1,
    calories: 160, protein: 14, carbs: 4, fat: 10, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['儿童', '长辈'],
    tags: ['易消化', '儿童'],
    contains: ['鸡蛋'],
    highlight: '一碗热乎的蛋羹，胃不舒服时最治愈',
    ingredients: [
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '温水', q: '1.5 倍蛋液' }
    ],
    steps: [
      '鸡蛋打散，加 1.5 倍温水和少许盐。',
      '过筛去泡沫，盖保鲜膜扎几个孔。',
      '水开中小火蒸 10 分钟。',
      '淋生抽和香油。'
    ],
    tip: '水和蛋比例 1.5:1，小火蒸才没有蜂窝。'
  });

  R.push({
    id: 'mushroom-greens',
    name: '香菇青菜',
    emoji: '🥬',
    hue: 105,
    desc: '清淡鲜香，十分钟补一盘绿。',
    time: 10, difficulty: '简单', servings: 2,
    calories: 140, protein: 5, carbs: 12, fat: 8, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['长辈', '健身'],
    tags: ['低卡', '快手'],
    contains: [],
    highlight: '一盘不到 150 kcal，清爽无负担',
    ingredients: [
      { n: '青菜', q: '300g', main: true },
      { n: '香菇', q: '4 朵', main: true }
    ],
    steps: [
      '青菜洗净，香菇切片。',
      '热油炒香香菇至软。',
      '下青菜大火炒 1 分钟。',
      '加盐和少许蚝油出锅。'
    ],
    tip: '香菇先炒出香味再下青菜，层次更足。'
  });

  R.push({
    id: 'sweet-sour-pork',
    name: '糖醋里脊',
    emoji: '🍖',
    hue: 355,
    desc: '外酥里嫩，酸甜开胃的童年味道。',
    time: 35, difficulty: '中等', servings: 2,
    calories: 620, protein: 28, carbs: 58, fat: 30, spice: 0,
    taste: ['酸甜'], crowd: ['儿童', '家庭'],
    tags: ['儿童', '硬菜'],
    contains: ['猪肉', '鸡蛋', '麸质'],
    highlight: '酸甜酥脆，小朋友的米饭杀手',
    ingredients: [
      { n: '里脊肉', q: '300g', main: true },
      { n: '鸡蛋', q: '1 个', main: true },
      { n: '面粉', q: '50g', main: true }
    ],
    steps: [
      '里脊切条，加盐和料酒腌 10 分钟。',
      '裹蛋液和面粉。',
      '油温六成热炸至金黄，复炸 30 秒。',
      '番茄酱、糖、醋和水煮浓，倒入里脊翻匀。'
    ],
    tip: '复炸一次更酥；酱汁浓稠后再下肉，才挂得住。'
  });

  R.push({
    id: 'sandwich',
    name: '三明治',
    emoji: '🥪',
    hue: 45,
    desc: '8 分钟搞定的元气早餐，带走也方便。',
    time: 8, difficulty: '简单', servings: 1,
    calories: 420, protein: 20, carbs: 38, fat: 20, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食', '儿童'],
    tags: ['早餐', '免开火', '快手'],
    contains: ['麸质', '鸡蛋', '猪肉'],
    highlight: '边走边吃的早餐，也能有菜有蛋',
    ingredients: [
      { n: '吐司', q: '2 片', main: true },
      { n: '鸡蛋', q: '1 个', main: true },
      { n: '生菜', q: '2 片', main: true },
      { n: '火腿', q: '2 片', main: true }
    ],
    steps: [
      '吐司烤至微脆。',
      '煎一个鸡蛋。',
      '依次铺生菜、火腿、鸡蛋。',
      '挤沙拉酱，对切。'
    ],
    tip: '吐司烤过才不塌；用保鲜膜包紧更好切。'
  });

  R.push({
    id: 'borscht',
    name: '罗宋汤',
    emoji: '🍲',
    hue: 350,
    desc: '酸甜浓郁的一锅汤，配面包就是一顿。',
    time: 50, difficulty: '中等', servings: 3,
    calories: 380, protein: 22, carbs: 32, fat: 18, spice: 0,
    taste: ['酸甜'], crowd: ['家庭'],
    tags: ['汤', '一锅出'],
    contains: ['牛肉'],
    highlight: '一锅汤有肉有菜，第二顿更入味',
    ingredients: [
      { n: '牛肉', q: '300g', main: true, m: ['牛肉', '牛腩'] },
      { n: '番茄', q: '2 个', main: true },
      { n: '土豆', q: '1 个', main: true },
      { n: '包菜', q: '小半颗', main: true }
    ],
    steps: [
      '牛肉切块焯水。',
      '洋葱、番茄炒软，加牛肉和热水炖 30 分钟。',
      '下土豆、胡萝卜和包菜再煮 15 分钟。',
      '加盐、黑胡椒和少许番茄酱调色。'
    ],
    tip: '番茄先炒出沙，汤色更红亮；隔夜更好喝。'
  });

  R.push({
    id: 'spicy-chicken-broccoli',
    name: '香辣鸡胸西兰花',
    emoji: '🍗',
    hue: 14,
    desc: '一锅出的大火快炒，辣得过瘾又不怕胖。',
    time: 20, difficulty: '简单', servings: 1,
    calories: 360, protein: 42, carbs: 16, fat: 14, spice: 2,
    taste: ['香辣'], crowd: ['健身', '一人食'],
    tags: ['高蛋白', '减脂', '快手'],
    contains: ['辣'],
    highlight: '42g 蛋白质配一整颗西兰花，减脂期也能吃辣',
    ingredients: [
      { n: '鸡胸肉', q: '200g', main: true },
      { n: '西兰花', q: '1 小颗', main: true },
      { n: '干辣椒', q: '3 个' },
      { n: '蒜', q: '3 瓣' }
    ],
    steps: [
      '鸡胸切片，加盐、生抽和淀粉腌 10 分钟。',
      '西兰花切小朵，焯水 1 分钟捞出。',
      '热锅少油，炒香蒜末和干辣椒。',
      '下鸡胸大火炒至变色，加西兰花和少许生抽翻匀。'
    ],
    tip: '鸡胸切片比切块更嫩；西兰花焯过水，下锅 30 秒就够。'
  });

  R.push({
    id: 'spicy-wings',
    name: '香辣鸡翅',
    emoji: '🔥',
    hue: 2,
    desc: '外焦里嫩，追剧夜宵的快乐。',
    time: 35, difficulty: '简单', servings: 2,
    calories: 560, protein: 30, carbs: 20, fat: 40, spice: 3,
    taste: ['香辣'], crowd: ['一人食', '家庭'],
    tags: ['下饭', '烤箱'],
    contains: ['辣'],
    highlight: '烤箱或平底锅都能做，辣得过瘾',
    ingredients: [
      { n: '鸡翅', q: '8 个', main: true },
      { n: '干辣椒', q: '5 个' },
      { n: '蒜', q: '4 瓣' }
    ],
    steps: [
      '鸡翅划刀，加盐、辣椒粉和蒜末腌 20 分钟。',
      '烤箱 200 度烤 20 分钟，或平底锅煎熟。',
      '热油炒香干辣椒和蒜。',
      '倒入鸡翅翻匀，撒芝麻。'
    ],
    tip: '腌久一点更入味；烤箱最后 5 分钟调高火上色。'
  });


  R.push({
    id: 'tomato-egg-noodles',
    name: '西红柿鸡蛋面',
    emoji: '🍜',
    hue: 14,
    desc: '酸甜汤底配滑蛋，一碗下去很熨帖。',
    time: 20, difficulty: '简单', servings: 1,
    calories: 480, protein: 20, carbs: 62, fat: 16, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['一人食', '家庭'],
    tags: ['主食', '快手'],
    contains: ['鸡蛋', '麸质'],
    highlight: '有汤有面有蛋，忙的时候也能吃好',
    doneness: '面条刚断生、汤底微沸即可，久煮会坨',
    ingredients: [
      { n: '番茄', q: '2 个', main: true },
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '面条', q: '1 把', main: true },
      { n: '小葱', q: '1 根' }
    ],
    steps: [
      '番茄切块，鸡蛋打散，小葱切花。',
      '热锅炒蛋至半凝固盛出，余油炒番茄出汁。',
      '加两碗热水煮开，下面条煮至刚断生。',
      '倒回鸡蛋，加盐和少许生抽，撒葱花。'
    ],
    tip: '面条和汤分开煮更清爽；想浓稠一点就多煮一会儿番茄。'
  });

  R.push({
    id: 'garlic-scape-pork',
    name: '蒜苔炒肉',
    emoji: '🥩',
    hue: 96,
    desc: '蒜苔脆嫩、肉丝滑口，米饭杀手。',
    time: 20, difficulty: '简单', servings: 2,
    calories: 420, protein: 26, carbs: 18, fat: 26, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭'],
    tags: ['下饭', '快手'],
    contains: ['猪肉'],
    highlight: '蒜苔的辛香把肉味提得很干净',
    doneness: '肉丝变色、蒜苔断生但仍有脆感',
    ingredients: [
      { n: '蒜苔', q: '1 把', main: true },
      { n: '里脊肉', q: '150g', main: true },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '蒜苔切段，里脊切丝，加生抽和淀粉腌 10 分钟。',
      '热锅滑炒肉丝至变色，盛出。',
      '余油下蒜末和蒜苔，大火炒 2 分钟。',
      '倒回肉丝，加盐和少许蚝油翻匀。'
    ],
    tip: '蒜苔先焯 30 秒更容易熟；肉丝逆纹切更嫩。'
  });

  R.push({
    id: 'enoki-beef',
    name: '金针菇肥牛卷',
    emoji: '🍄',
    hue: 24,
    desc: '吸饱汤汁的金针菇，比肉还香。',
    time: 25, difficulty: '简单', servings: 1,
    calories: 480, protein: 28, carbs: 16, fat: 32, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食', '家庭'],
    tags: ['下饭', '快手'],
    contains: ['牛肉'],
    highlight: '一口下去，菌菇的鲜和肥牛的油香都在',
    doneness: '肥牛变色、金针菇软塌即可，久煮会老',
    ingredients: [
      { n: '肥牛', q: '200g', main: true },
      { n: '金针菇', q: '1 把', main: true },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '金针菇去根撕开，肥牛解冻。',
      '把金针菇分成小撮，用肥牛卷起来。',
      '平底锅少油，接口朝下煎至定型。',
      '加生抽、少许糖和水，盖盖焖 3 分钟收汁。'
    ],
    tip: '肥牛卷不要卷太厚，否则外面老了里面还没热。'
  });

  R.push({
    id: 'garlic-shrimp-vermicelli',
    name: '蒜蓉粉丝蒸虾',
    emoji: '🦐',
    hue: 18,
    desc: '蒜香渗进粉丝，虾肉弹嫩，宴客也撑得住。',
    time: 30, difficulty: '中等', servings: 2,
    calories: 380, protein: 30, carbs: 36, fat: 12, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['家庭', '长辈'],
    tags: ['蒸菜', '宴客'],
    contains: ['海鲜'],
    highlight: '卖相好、油烟少，适合请客',
    doneness: '虾身卷曲变红、粉丝透明',
    ingredients: [
      { n: '鲜虾', q: '300g', main: true, m: ['虾仁', '鲜虾'] },
      { n: '粉丝', q: '1 把', main: true },
      { n: '蒜', q: '6 瓣' }
    ],
    steps: [
      '粉丝温水泡软，铺在盘底。',
      '虾开背去虾线，摆在粉丝上。',
      '蒜末一半炸香、一半生蒜，加生抽和少许糖拌匀。',
      '铺在虾上，水开蒸 6–8 分钟，撒葱花。'
    ],
    tip: '蒜蓉一半生一半熟，香气更有层次；蒸太久虾会老。'
  });

  R.push({
    id: 'stir-fry-asparagus',
    name: '清炒芦笋',
    emoji: '🌿',
    hue: 110,
    desc: '脆嫩清甜，十分钟补一盘绿。',
    time: 12, difficulty: '简单', servings: 2,
    calories: 160, protein: 6, carbs: 12, fat: 9, spice: 0,
    taste: ['清淡'], crowd: ['健身', '长辈'],
    tags: ['低卡', '快手'],
    contains: [],
    highlight: '清清爽爽，吃完大鱼大肉最想来一口',
    doneness: '芦笋颜色变深、梗能轻松扎透',
    ingredients: [
      { n: '芦笋', q: '1 把', main: true },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '芦笋去老根，斜切段。',
      '水开加盐和几滴油，焯 30 秒捞出。',
      '热锅少油炒香蒜末。',
      '下芦笋大火翻炒，加盐和少许黑胡椒。'
    ],
    tip: '芦笋根部老皮削掉更嫩；焯水后过冰水更脆。'
  });

  R.push({
    id: 'okra-egg',
    name: '秋葵炒蛋',
    emoji: '🥚',
    hue: 88,
    desc: '秋葵的黏液裹住蛋香，口感很妙。',
    time: 12, difficulty: '简单', servings: 1,
    calories: 280, protein: 16, carbs: 10, fat: 20, spice: 0,
    taste: ['咸鲜', '清淡'], crowd: ['一人食', '健身'],
    tags: ['快手', '高纤'],
    contains: ['鸡蛋'],
    highlight: '秋葵的黏液对胃友好，配蛋很顶饱',
    doneness: '蛋液刚凝固、秋葵断生',
    ingredients: [
      { n: '秋葵', q: '8 根', main: true },
      { n: '鸡蛋', q: '3 个', main: true }
    ],
    steps: [
      '秋葵洗净去蒂，切小段。',
      '鸡蛋加盐打散。',
      '热锅炒蛋至半凝固，盛出。',
      '余油炒秋葵 1 分钟，倒回鸡蛋翻匀。'
    ],
    tip: '秋葵先焯 30 秒去涩；黏液是精华，别洗掉。'
  });

  R.push({
    id: 'pan-tofu',
    name: '香煎豆腐',
    emoji: '🫘',
    hue: 45,
    desc: '外焦里嫩，淋上酱汁就很下饭。',
    time: 20, difficulty: '简单', servings: 2,
    calories: 320, protein: 18, carbs: 12, fat: 22, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食', '家庭'],
    tags: ['素食', '下饭'],
    contains: [],
    highlight: '豆腐煎出金边，比肉还香',
    doneness: '两面金黄、轻推能滑动',
    ingredients: [
      { n: '豆腐', q: '1 盒', main: true },
      { n: '小葱', q: '1 根' },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '豆腐切厚片，厨房纸吸干水分。',
      '平底锅少油，中小火煎至两面金黄。',
      '蒜末炒香，加生抽、蚝油和少许水煮开。',
      '淋在豆腐上，撒葱花。'
    ],
    tip: '豆腐一定吸干水，不然会粘锅、溅油。'
  });

  R.push({
    id: 'minced-pork-eggplant',
    name: '肉末茄子',
    emoji: '🍆',
    hue: 285,
    desc: '茄子吸饱肉汁，拌饭一绝。',
    time: 30, difficulty: '中等', servings: 2,
    calories: 480, protein: 20, carbs: 22, fat: 34, spice: 1,
    taste: ['咸鲜', '香辣'], crowd: ['家庭'],
    tags: ['下饭'],
    contains: ['猪肉', '辣'],
    highlight: '茄子软糯、肉末酥香，典型的米饭杀手',
    doneness: '茄子软塌、筷子能轻松夹断',
    ingredients: [
      { n: '茄子', q: '1 个', main: true },
      { n: '猪肉末', q: '100g', main: true },
      { n: '蒜', q: '3 瓣' }
    ],
    steps: [
      '茄子切条，撒盐腌 10 分钟挤水。',
      '热油炒散肉末，加蒜末和豆瓣酱炒香。',
      '下茄子翻炒，加生抽和半碗水。',
      '中小火焖 5 分钟，大火收汁。'
    ],
    tip: '茄子腌过少吸油；想更低卡可以用微波炉先叮 3 分钟。'
  });

  R.push({
    id: 'tomato-fish',
    name: '番茄龙利鱼',
    emoji: '🐟',
    hue: 12,
    desc: '无刺鱼片配酸甜番茄，孩子也能放心吃。',
    time: 25, difficulty: '简单', servings: 1,
    calories: 320, protein: 30, carbs: 14, fat: 14, spice: 0,
    taste: ['酸甜', '清淡'], crowd: ['儿童', '健身'],
    tags: ['高蛋白', '儿童'],
    contains: ['海鲜'],
    highlight: '无刺、低脂、酸甜口，挑食孩子也容易接受',
    doneness: '鱼片变白卷曲即可，久煮会散',
    ingredients: [
      { n: '龙利鱼', q: '200g', main: true },
      { n: '番茄', q: '2 个', main: true },
      { n: '洋葱', q: '半个', main: true }
    ],
    steps: [
      '龙利鱼切片，加盐、白胡椒和淀粉腌 10 分钟。',
      '番茄切块，洋葱切丝。',
      '热油炒软洋葱和番茄，加一碗水煮开。',
      '下鱼片煮 2 分钟，加盐调味。'
    ],
    tip: '鱼片最后下，变色就关火；用巴沙鱼也可以。'
  });

  R.push({
    id: 'chicken-cold-noodles',
    name: '鸡丝凉面',
    emoji: '🍜',
    hue: 30,
    desc: '酸辣开胃，夏天没胃口时的救星。',
    time: 20, difficulty: '简单', servings: 1,
    calories: 480, protein: 32, carbs: 52, fat: 14, spice: 1,
    taste: ['香辣', '酸甜'], crowd: ['一人食', '健身'],
    tags: ['凉面', '高蛋白'],
    contains: ['麸质', '辣'],
    highlight: '高蛋白、低脂肪，夏天也能吃得清爽',
    doneness: '面条过冰水后更弹，鸡丝撕细',
    ingredients: [
      { n: '鸡胸肉', q: '150g', main: true },
      { n: '面条', q: '1 把', main: true },
      { n: '黄瓜', q: '1 根', main: true }
    ],
    steps: [
      '鸡胸冷水下锅煮 10 分钟，捞出撕丝。',
      '面条煮熟过冰水，沥干。',
      '调汁：生抽、醋、辣椒油、蒜末和少许糖。',
      '面条、鸡丝、黄瓜丝拌匀，淋汁。'
    ],
    tip: '鸡胸煮好焖 5 分钟更嫩；面条过冰水才弹。'
  });

  R.push({
    id: 'claypot-rice',
    name: '电饭煲腊肠焖饭',
    emoji: '🍚',
    hue: 35,
    desc: '按下煮饭键，等着满屋飘香。',
    time: 35, difficulty: '简单', servings: 1,
    calories: 560, protein: 18, carbs: 72, fat: 20, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食', '家庭'],
    tags: ['一锅出', '便当'],
    contains: ['猪肉'],
    highlight: '不用看火，腊肠的油香会渗进每一粒米',
    doneness: '米饭熟透、腊肠油脂渗进饭里',
    ingredients: [
      { n: '大米', q: '150g', main: true },
      { n: '腊肠', q: '2 根', main: true },
      { n: '土豆', q: '1 个', main: true },
      { n: '胡萝卜', q: '半根', main: true }
    ],
    steps: [
      '大米淘洗，加水到正常煮饭水量。',
      '腊肠切片，土豆和胡萝卜切丁。',
      '全部铺在米上，淋一勺生抽。',
      '按煮饭键，跳闸后焖 10 分钟拌匀。'
    ],
    tip: '水比平时少一点点，米饭更粒粒分明；腊肠本身有咸味，盐少放。'
  });

  R.push({
    id: 'tomato-dough-drop-soup',
    name: '西红柿疙瘩汤',
    emoji: '🥣',
    hue: 10,
    desc: '暖胃又快手，一锅够全家喝。',
    time: 20, difficulty: '简单', servings: 2,
    calories: 300, protein: 14, carbs: 38, fat: 10, spice: 0,
    taste: ['酸甜', '清淡'], crowd: ['家庭', '儿童'],
    tags: ['汤', '易消化'],
    contains: ['鸡蛋', '麸质'],
    highlight: '有汤有主食，胃不舒服时也能吃',
    doneness: '疙瘩浮起、汤微稠',
    ingredients: [
      { n: '番茄', q: '2 个', main: true },
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '面粉', q: '80g', main: true }
    ],
    steps: [
      '番茄切块炒出汁，加两碗水煮开。',
      '面粉一点点加水，搅成小疙瘩。',
      '把疙瘩拨入汤中，煮 3 分钟。',
      '淋蛋液，加盐和香油。'
    ],
    tip: '水要一点点加，疙瘩才小；一次倒太多会结块。'
  });

  R.push({
    id: 'cabbage-tofu-pot',
    name: '白菜豆腐煲',
    emoji: '🍲',
    hue: 90,
    desc: '清甜软烂，一锅热乎的家常味。',
    time: 25, difficulty: '简单', servings: 2,
    calories: 280, protein: 16, carbs: 24, fat: 14, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['家庭', '长辈'],
    tags: ['汤', '低卡'],
    contains: [],
    highlight: '白菜清甜、豆腐吸汤，冬天最治愈',
    doneness: '白菜软塌、豆腐入味',
    ingredients: [
      { n: '娃娃菜', q: '1 颗', main: true },
      { n: '豆腐', q: '1 盒', main: true },
      { n: '粉丝', q: '1 把', main: true }
    ],
    steps: [
      '娃娃菜切段，豆腐切块，粉丝泡软。',
      '少油炒香蒜末，下娃娃菜炒软。',
      '加两碗水和豆腐煮 8 分钟。',
      '下粉丝再煮 3 分钟，加盐和白胡椒。'
    ],
    tip: '豆腐先煎一下更香，也不容易碎。'
  });

  R.push({
    id: 'cold-wood-ear',
    name: '凉拌木耳',
    emoji: '🍄',
    hue: 200,
    desc: '爽脆解腻，冰箱里常备的一道小菜。',
    time: 10, difficulty: '简单', servings: 2,
    calories: 120, protein: 5, carbs: 10, fat: 6, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['健身', '一人食'],
    tags: ['低卡', '免开火'],
    contains: [],
    highlight: '一大盘不到 120 kcal，解腻又补纤维',
    doneness: '木耳焯后过冰水，口感更脆',
    ingredients: [
      { n: '木耳', q: '1 把', main: true },
      { n: '黄瓜', q: '1 根', main: true },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '木耳泡发，撕小朵，焯水 2 分钟。',
      '黄瓜拍裂切段。',
      '蒜末、醋、生抽、少许糖和香油调汁。',
      '全部拌匀，冷藏 10 分钟。'
    ],
    tip: '木耳别泡太久，2 小时以内；焯水后过冰水更脆。'
  });

  R.push({
    id: 'shrimp-fried-rice',
    name: '虾仁炒饭',
    emoji: '🍤',
    hue: 40,
    desc: '粒粒分明，虾仁弹牙，比外卖香。',
    time: 15, difficulty: '简单', servings: 1,
    calories: 520, protein: 26, carbs: 58, fat: 20, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食'],
    tags: ['快手', '一人食'],
    contains: ['海鲜', '鸡蛋'],
    highlight: '15 分钟搞定，虾仁和蛋香都很足',
    doneness: '米饭在锅里跳舞、虾仁卷曲',
    ingredients: [
      { n: '米饭', q: '1 碗', main: true },
      { n: '虾仁', q: '150g', main: true },
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '胡萝卜', q: '半根', main: true }
    ],
    steps: [
      '虾仁腌 5 分钟，滑炒至变色盛出。',
      '鸡蛋炒散，下胡萝卜丁和米饭压散。',
      '加虾仁、盐和少许生抽。',
      '大火翻炒，撒葱花。'
    ],
    tip: '隔夜饭先抓散；虾仁最后放，保持弹牙。'
  });

  R.push({
    id: 'pepper-pork',
    name: '青椒肉丝',
    emoji: '🫑',
    hue: 100,
    desc: '青椒脆、肉丝嫩，最稳的下饭菜。',
    time: 20, difficulty: '简单', servings: 2,
    calories: 420, protein: 26, carbs: 14, fat: 28, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭'],
    tags: ['下饭', '快手'],
    contains: ['猪肉'],
    highlight: '零失败的家常组合，配米饭最稳',
    doneness: '肉丝变色、青椒断生',
    ingredients: [
      { n: '青椒', q: '2 个', main: true },
      { n: '里脊肉', q: '150g', main: true },
      { n: '蒜', q: '2 瓣' }
    ],
    steps: [
      '里脊切丝，加生抽、淀粉腌 10 分钟。',
      '青椒去籽切丝。',
      '热锅滑炒肉丝至变色，盛出。',
      '炒香蒜末和青椒，倒回肉丝，加盐翻匀。'
    ],
    tip: '肉丝逆纹切、腌的时候加一点油，炒出来更嫩。'
  });

  R.push({
    id: 'garlic-pumpkin',
    name: '蒜香烤南瓜',
    emoji: '🎃',
    hue: 30,
    desc: '外焦里糯，自带甜味，减脂也能吃。',
    time: 30, difficulty: '简单', servings: 2,
    calories: 220, protein: 4, carbs: 38, fat: 6, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['健身', '长辈'],
    tags: ['低卡', '烤箱', '素食'],
    contains: [],
    highlight: '不加油也有焦糖边，甜咸口很上头',
    doneness: '南瓜边缘焦黄、叉子能轻松插入',
    ingredients: [
      { n: '南瓜', q: '300g', main: true },
      { n: '蒜', q: '3 瓣' }
    ],
    steps: [
      '南瓜去籽切块，蒜切末。',
      '南瓜拌蒜末、盐、黑胡椒和少许油。',
      '铺在烤盘上，200 度烤 20 分钟。',
      '出炉撒少许欧芹或黑胡椒。'
    ],
    tip: '南瓜切均匀才受热一致；没有烤箱用平底锅小火煎也行。'
  });

  R.push({
    id: 'milk-egg-custard',
    name: '牛奶炖蛋',
    emoji: '🍮',
    hue: 40,
    desc: '滑嫩像布丁，孩子和长辈都喜欢。',
    time: 20, difficulty: '简单', servings: 2,
    calories: 220, protein: 14, carbs: 18, fat: 10, spice: 0,
    taste: ['清淡', '酸甜'], crowd: ['儿童', '长辈'],
    tags: ['甜品', '儿童', '易消化'],
    contains: ['鸡蛋', '乳制品'],
    highlight: '不用烤箱的甜点，蛋白质也够',
    doneness: '轻晃碗中心微微颤动就是熟了',
    ingredients: [
      { n: '鸡蛋', q: '2 个', main: true },
      { n: '牛奶', q: '200ml', main: true }
    ],
    steps: [
      '鸡蛋加糖打散，倒入温牛奶拌匀。',
      '过筛两遍，倒入碗中。',
      '盖保鲜膜扎孔，水开中小火蒸 12 分钟。',
      '关火焖 3 分钟，撒坚果碎。'
    ],
    tip: '牛奶别太烫，不然会把蛋液烫熟；过筛才滑。'
  });

  R.push({
    id: 'corn-rib-soup',
    name: '玉米排骨汤',
    emoji: '🌽',
    hue: 45,
    desc: '清甜不腻，炖一锅全家都能喝。',
    time: 60, difficulty: '简单', servings: 3,
    calories: 380, protein: 26, carbs: 26, fat: 20, spice: 0,
    taste: ['清淡'], crowd: ['家庭', '长辈'],
    tags: ['汤', '一锅出'],
    contains: ['猪肉'],
    highlight: '玉米的甜味全炖进汤里，不用放味精',
    doneness: '排骨软烂、玉米甜味进汤',
    ingredients: [
      { n: '排骨', q: '400g', main: true },
      { n: '玉米', q: '2 根', main: true },
      { n: '胡萝卜', q: '1 根', main: true }
    ],
    steps: [
      '排骨冷水下锅焯水，冲净。',
      '玉米切段，胡萝卜切块。',
      '全部放入锅中，加足量热水，小火炖 45 分钟。',
      '加盐调味，撒葱花。'
    ],
    tip: '一次加足热水，中途加水汤会变淡；盐最后放。'
  });


  /* ---------- v3 新增：西餐 / 早餐 / 凉菜 / 主食 / 汤 ---------- */

  R.push({
    id: 'creamy-mushroom-pasta', name: '奶油蘑菇意面', emoji: '🍝', hue: 35,
    desc: '奶香包裹意面，蘑菇鲜味很足。', time: 20, difficulty: '简单', servings: 1,
    calories: 560, protein: 18, carbs: 72, fat: 22, spice: 0,
    taste: ['咸鲜', '清淡'], crowd: ['一人食', '家庭'], tags: ['西餐', '主食'],
    contains: ['麸质', '乳制品'], cuisine: '西餐', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '二十分钟的西式 comfort food', doneness: '意面刚断生、酱汁能挂住面',
    ingredients: [
      { n: '意面', q: '100g', main: true }, { n: '香菇', q: '4 朵', main: true },
      { n: '牛奶', q: '150ml', main: true }, { n: '黄油', q: '15g', main: true }
    ],
    steps: ['意面煮至微硬，留半碗面汤。', '黄油融化，炒香香菇片。', '倒入牛奶和面汤，小火煮浓。', '加意面、盐和黑胡椒，拌匀。'],
    tip: '牛奶别大火煮沸，容易油水分离。'
  });

  R.push({
    id: 'black-pepper-steak', name: '黑椒牛排', emoji: '🥩', hue: 8,
    desc: '外焦里嫩，配西兰花和土豆就是完整一餐。', time: 25, difficulty: '中等', servings: 1,
    calories: 620, protein: 42, carbs: 30, fat: 36, spice: 0,
    taste: ['咸鲜'], crowd: ['健身', '家庭'], tags: ['西餐', '高蛋白'],
    contains: ['牛肉', '乳制品'], cuisine: '西餐', role: '荤', meals: ['午餐', '晚餐'],
    highlight: '高蛋白、仪式感强，面试演示很出片', doneness: '牛排中心达到你喜欢的熟度，静置 3 分钟再切',
    ingredients: [
      { n: '牛排', q: '1 块', main: true }, { n: '西兰花', q: '1 小颗', main: true },
      { n: '土豆', q: '1 个', main: true }, { n: '黄油', q: '10g', main: true }
    ],
    steps: ['牛排室温回温，盐和黑胡椒腌 10 分钟。', '热锅少油，每面煎 2–3 分钟。', '加黄油，把融化的黄油反复淋在牛排上。', '静置 3 分钟，配焯水蔬菜和煎土豆。'],
    tip: '煎完一定静置，肉汁才不会流失。'
  });

  R.push({
    id: 'caesar-salad', name: '凯撒沙拉', emoji: '🥗', hue: 95,
    desc: '鸡胸、生菜、脆面包丁，一碗就很饱。', time: 15, difficulty: '简单', servings: 1,
    calories: 380, protein: 28, carbs: 18, fat: 22, spice: 0,
    taste: ['咸鲜', '清淡'], crowd: ['健身', '一人食'], tags: ['西餐', '凉菜', '高蛋白'],
    contains: ['麸质', '鸡蛋', '乳制品'], cuisine: '西餐', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '高蛋白沙拉，减脂期也能吃得满足', doneness: '鸡胸刚熟、生菜冰镇后更脆',
    ingredients: [
      { n: '生菜', q: '1 颗', main: true }, { n: '鸡胸肉', q: '150g', main: true },
      { n: '吐司', q: '1 片', main: true }, { n: '鸡蛋', q: '1 个', main: true }, { n: '芝士', q: '1 片', main: true }
    ],
    steps: ['鸡胸煎熟切片，鸡蛋煮熟切块。', '吐司切丁，烤到金黄。', '生菜洗净沥干，撕大片。', '全部拌匀，撒芝士和黑胡椒。'],
    tip: '生菜一定沥干，不然酱汁会变稀。'
  });

  R.push({
    id: 'tomato-cheese-baked-rice', name: '番茄芝士焗饭', emoji: '🧀', hue: 18,
    desc: '酸甜番茄配拉丝芝士，孩子最爱。', time: 25, difficulty: '简单', servings: 1,
    calories: 560, protein: 20, carbs: 78, fat: 18, spice: 0,
    taste: ['酸甜'], crowd: ['一人食', '儿童'], tags: ['西餐', '主食', '儿童'],
    contains: ['乳制品'], cuisine: '西餐', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '不用出门，在家吃焗饭', doneness: '芝士融化、边缘微焦',
    ingredients: [
      { n: '米饭', q: '1 碗', main: true }, { n: '番茄', q: '2 个', main: true },
      { n: '芝士', q: '2 片', main: true }, { n: '洋葱', q: '半个', main: true }
    ],
    steps: ['番茄和洋葱切丁，炒软出汁。', '加入米饭拌匀，加盐调味。', '盛入烤碗，铺上芝士。', '200 度烤 8 分钟，或微波炉加热到芝士融化。'],
    tip: '米饭用隔夜饭更粒粒分明。'
  });

  R.push({
    id: 'french-toast', name: '法式吐司', emoji: '🍞', hue: 38,
    desc: '蛋奶香煎吐司，配香蕉就是元气早餐。', time: 12, difficulty: '简单', servings: 1,
    calories: 420, protein: 16, carbs: 52, fat: 16, spice: 0,
    taste: ['酸甜', '清淡'], crowd: ['儿童', '一人食'], tags: ['西餐', '早餐', '快手'],
    contains: ['麸质', '鸡蛋', '乳制品'], cuisine: '西餐', role: '主食', meals: ['早餐', '加餐'], complete: true,
    highlight: '十分钟的周末早餐仪式感', doneness: '两面金黄、中心不湿',
    ingredients: [
      { n: '吐司', q: '2 片', main: true }, { n: '鸡蛋', q: '1 个', main: true },
      { n: '牛奶', q: '80ml', main: true }, { n: '香蕉', q: '1 根', main: true }
    ],
    steps: ['鸡蛋加牛奶打匀。', '吐司两面蘸满蛋奶液。', '平底锅小火煎至两面金黄。', '切块，配香蕉片和蜂蜜。'],
    tip: '吐司别泡太久，否则中间会烂。'
  });

  R.push({
    id: 'cheese-omelette', name: '芝士蛋卷', emoji: '🍳', hue: 45,
    desc: '嫩滑蛋卷裹着芝士，早餐很快。', time: 10, difficulty: '简单', servings: 1,
    calories: 320, protein: 20, carbs: 8, fat: 24, spice: 0,
    taste: ['咸鲜', '清淡'], crowd: ['儿童', '健身'], tags: ['西餐', '早餐', '高蛋白'],
    contains: ['鸡蛋', '乳制品'], cuisine: '西餐', role: '轻食', meals: ['早餐', '加餐'],
    highlight: '高蛋白、低碳水，赶时间也能吃好', doneness: '蛋液刚凝固、芝士融化即可',
    ingredients: [
      { n: '鸡蛋', q: '3 个', main: true }, { n: '芝士', q: '1 片', main: true }, { n: '牛奶', q: '30ml', main: true }
    ],
    steps: ['鸡蛋加牛奶和盐打匀。', '小火倒蛋液，边缘凝固时推向中间。', '放芝士片，卷起。', '再煎 20 秒，切段。'],
    tip: '全程小火，蛋卷才嫩。'
  });

  R.push({
    id: 'salmon-avocado-rice', name: '三文鱼牛油果饭', emoji: '🍣', hue: 16,
    desc: '优质脂肪加高蛋白，健身人的一碗饭。', time: 20, difficulty: '简单', servings: 1,
    calories: 620, protein: 32, carbs: 54, fat: 30, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['健身', '一人食'], tags: ['西餐', '高蛋白', '主食'],
    contains: ['海鲜'], cuisine: '西餐', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '三文鱼和牛油果，饱腹感很持久', doneness: '三文鱼表面变色、中心微微粉红',
    ingredients: [
      { n: '三文鱼', q: '150g', main: true }, { n: '牛油果', q: '1 个', main: true },
      { n: '米饭', q: '1 碗', main: true }, { n: '生菜', q: '4 片', main: true }
    ],
    steps: ['三文鱼煎至两面变色，切块。', '牛油果切片，生菜撕片。', '米饭铺碗底，摆上三文鱼、牛油果和生菜。', '淋生抽和少许香油。'],
    tip: '三文鱼别煎太久，中心微粉最嫩。'
  });

  R.push({
    id: 'pumpkin-soup', name: '南瓜浓汤', emoji: '🎃', hue: 35,
    desc: '绵密香甜，配面包就是一顿。', time: 25, difficulty: '简单', servings: 2,
    calories: 220, protein: 6, carbs: 30, fat: 8, spice: 0,
    taste: ['清淡', '酸甜'], crowd: ['儿童', '长辈'], tags: ['西餐', '汤'],
    contains: ['乳制品'], cuisine: '汤/炖菜', role: '汤', meals: ['午餐', '晚餐'],
    highlight: '一碗暖胃的橙色浓汤', doneness: '南瓜能轻松压成泥、汤微稠',
    ingredients: [
      { n: '南瓜', q: '300g', main: true }, { n: '牛奶', q: '200ml', main: true }, { n: '洋葱', q: '半个', main: true }
    ],
    steps: ['南瓜去皮切块，洋葱切丝。', '少油炒软洋葱，加南瓜和一碗水煮 15 分钟。', '用料理机打细腻。', '倒回锅中，加牛奶和盐，小火加热。'],
    tip: '牛奶最后加，别大火煮沸。'
  });

  R.push({
    id: 'chicken-mashed-potato', name: '香煎鸡腿配土豆泥', emoji: '🍗', hue: 30,
    desc: '鸡腿多汁，土豆泥绵密，西餐家常菜。', time: 35, difficulty: '中等', servings: 2,
    calories: 560, protein: 34, carbs: 38, fat: 28, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭', '儿童'], tags: ['西餐', '高蛋白'],
    contains: ['乳制品'], cuisine: '西餐', role: '荤', meals: ['午餐', '晚餐'],
    highlight: '有肉有主食，一盘就很完整', doneness: '鸡腿中心无粉红、土豆能轻松压泥',
    ingredients: [
      { n: '鸡腿', q: '2 个', main: true }, { n: '土豆', q: '2 个', main: true },
      { n: '牛奶', q: '100ml', main: true }, { n: '黄油', q: '15g', main: true }
    ],
    steps: ['鸡腿去骨，盐和黑胡椒腌 15 分钟。', '土豆煮熟压泥，加牛奶和黄油拌匀。', '鸡腿皮朝下煎至金黄，翻面煎熟。', '静置 2 分钟，配土豆泥装盘。'],
    tip: '鸡腿皮朝下先煎，皮才脆。'
  });

  R.push({
    id: 'tuna-salad', name: '金枪鱼沙拉', emoji: '🥗', hue: 190,
    desc: '不用开火，五分钟的高蛋白沙拉。', time: 10, difficulty: '简单', servings: 1,
    calories: 280, protein: 24, carbs: 12, fat: 14, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['健身', '一人食'], tags: ['西餐', '凉菜', '免开火'],
    contains: ['海鲜'], cuisine: '凉菜/沙拉', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '一罐金枪鱼，解决一顿减脂餐', doneness: '蔬菜冰镇后更脆，吃前再拌',
    ingredients: [
      { n: '金枪鱼', q: '1 罐', main: true }, { n: '生菜', q: '4 片', main: true },
      { n: '黄瓜', q: '1 根', main: true }, { n: '小番茄', q: '6 个', main: true }
    ],
    steps: ['金枪鱼沥干，蔬菜洗净切好。', '生菜撕片，黄瓜切片，小番茄对半切。', '全部放入碗中。', '淋橄榄油、柠檬汁和黑胡椒。'],
    tip: '金枪鱼本身有咸味，盐少放。'
  });

  R.push({
    id: 'bolognese-pasta', name: '番茄肉酱意面', emoji: '🍝', hue: 12,
    desc: '浓郁肉酱裹住面条，家庭西餐首选。', time: 30, difficulty: '中等', servings: 2,
    calories: 620, protein: 30, carbs: 78, fat: 20, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['家庭', '儿童'], tags: ['西餐', '主食'],
    contains: ['麸质', '牛肉'], cuisine: '西餐', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '一锅肉酱，拌面拌饭都好吃', doneness: '肉酱浓稠、意面刚断生',
    ingredients: [
      { n: '意面', q: '160g', main: true }, { n: '牛肉', q: '200g', main: true },
      { n: '番茄', q: '2 个', main: true }, { n: '洋葱', q: '半个', main: true }
    ],
    steps: ['意面煮熟，留半碗面汤。', '洋葱炒软，下牛肉末炒散。', '加番茄和番茄酱，小火煮 10 分钟。', '倒入意面拌匀，用面汤调节浓稠。'],
    tip: '肉酱要小火慢煮，味道才融合。'
  });

  R.push({
    id: 'millet-porridge', name: '小米粥', emoji: '🥣', hue: 45,
    desc: '暖胃的一碗粥，配鸡蛋就很舒服。', time: 25, difficulty: '简单', servings: 2,
    calories: 220, protein: 6, carbs: 44, fat: 2, spice: 0,
    taste: ['清淡'], crowd: ['长辈', '儿童'], tags: ['早餐', '主食', '易消化'],
    contains: [], cuisine: '面食/主食', role: '主食', meals: ['早餐', '加餐'],
    highlight: '胃不舒服时，最想喝的一碗', doneness: '米粒开花、粥面微稠',
    ingredients: [
      { n: '小米', q: '80g', main: true }, { n: '鸡蛋', q: '2 个', main: true }
    ],
    steps: ['小米淘洗，清水浸泡 10 分钟。', '加足量水煮开，转小火 20 分钟。', '中途搅动，防粘底。', '配水煮蛋或蒸蛋一起上桌。'],
    tip: '小米粥想浓稠，水米比例约 8:1。'
  });

  R.push({
    id: 'oatmeal-milk', name: '燕麦牛奶粥', emoji: '🥣', hue: 40,
    desc: '五分钟的暖早餐，饱腹又稳。', time: 8, difficulty: '简单', servings: 1,
    calories: 320, protein: 14, carbs: 48, fat: 8, spice: 0,
    taste: ['清淡', '酸甜'], crowd: ['健身', '一人食'], tags: ['早餐', '高蛋白', '快手'],
    contains: ['乳制品', '麸质'], cuisine: '西餐', role: '主食', meals: ['早餐', '加餐'], complete: true,
    highlight: '不用开火太久，燕麦牛奶一锅出', doneness: '燕麦软糯、牛奶微沸',
    ingredients: [
      { n: '燕麦', q: '50g', main: true }, { n: '牛奶', q: '250ml', main: true }, { n: '香蕉', q: '1 根', main: true }
    ],
    steps: ['牛奶小火加热。', '加入燕麦煮 3 分钟。', '香蕉切片铺上。', '喜欢甜可加少许蜂蜜。'],
    tip: '用即食燕麦最快；生燕麦要多煮几分钟。'
  });

  R.push({
    id: 'avocado-toast-egg', name: '牛油果鸡蛋吐司', emoji: '🥑', hue: 90,
    desc: '优质脂肪加蛋白质，早餐很顶饱。', time: 10, difficulty: '简单', servings: 1,
    calories: 380, protein: 18, carbs: 30, fat: 22, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['健身', '一人食'], tags: ['早餐', '高蛋白', '快手'],
    contains: ['麸质', '鸡蛋'], cuisine: '西餐', role: '主食', meals: ['早餐', '午餐'], complete: true,
    highlight: '牛油果和鸡蛋，早餐的黄金组合', doneness: '吐司微脆、鸡蛋半熟',
    ingredients: [
      { n: '牛油果', q: '1 个', main: true }, { n: '鸡蛋', q: '1 个', main: true }, { n: '吐司', q: '1 片', main: true }
    ],
    steps: ['吐司烤至微脆。', '牛油果压泥，加盐和黑胡椒。', '煎一个鸡蛋。', '牛油果泥抹吐司，放煎蛋。'],
    tip: '牛油果选捏起来微软的。'
  });

  R.push({
    id: 'yogurt-fruit-cup', name: '酸奶水果杯', emoji: '🍓', hue: 330,
    desc: '免开火，五分钟的轻食加餐。', time: 5, difficulty: '简单', servings: 1,
    calories: 300, protein: 16, carbs: 42, fat: 8, spice: 0,
    taste: ['酸甜', '清淡'], crowd: ['健身', '儿童'], tags: ['早餐', '免开火', '轻食'],
    contains: ['乳制品', '麸质'], cuisine: '西餐', role: '轻食', meals: ['早餐', '加餐'],
    highlight: '高蛋白、免开火，下午加餐很合适', doneness: '水果冰镇后口感更好',
    ingredients: [
      { n: '酸奶', q: '150g', main: true }, { n: '蓝莓', q: '1 小盒', main: true },
      { n: '香蕉', q: '1 根', main: true }, { n: '燕麦', q: '30g', main: true }
    ],
    steps: ['酸奶倒入杯中。', '香蕉切片，蓝莓洗净。', '铺上水果和燕麦。', '撒少许坚果碎。'],
    tip: '提前冷藏 10 分钟更像甜品。'
  });

  R.push({
    id: 'veggie-omelette', name: '蔬菜蛋卷', emoji: '🥚', hue: 85,
    desc: '把蔬菜藏进蛋里，挑食也能吃。', time: 12, difficulty: '简单', servings: 1,
    calories: 260, protein: 16, carbs: 8, fat: 18, spice: 0,
    taste: ['咸鲜', '清淡'], crowd: ['儿童', '健身'], tags: ['早餐', '高蛋白', '快手'],
    contains: ['鸡蛋'], cuisine: '中式炒菜', role: '轻食', meals: ['早餐', '加餐'],
    highlight: '蔬菜和蛋白质一次补齐', doneness: '蛋液刚凝固、蔬菜断生',
    ingredients: [
      { n: '鸡蛋', q: '2 个', main: true }, { n: '胡萝卜', q: '半根', main: true }, { n: '菠菜', q: '1 小把', main: true }
    ],
    steps: ['胡萝卜切细丝，菠菜焯水切碎。', '鸡蛋打散，加蔬菜和盐。', '小火倒蛋液，边缘凝固时卷起。', '再煎 30 秒，切段。'],
    tip: '蔬菜先焯水，蛋卷更容易成型。'
  });

  R.push({
    id: 'egg-sandwich', name: '煎蛋三明治', emoji: '🥪', hue: 45,
    desc: '有蛋有菜有面包，带走也方便。', time: 8, difficulty: '简单', servings: 1,
    calories: 400, protein: 20, carbs: 36, fat: 20, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食', '儿童'], tags: ['早餐', '快手', '免开火'],
    contains: ['麸质', '鸡蛋', '猪肉'], cuisine: '西餐', role: '主食', meals: ['早餐', '午餐'], complete: true,
    highlight: '八分钟搞定的元气早餐', doneness: '吐司微脆、鸡蛋半熟',
    ingredients: [
      { n: '吐司', q: '2 片', main: true }, { n: '鸡蛋', q: '1 个', main: true },
      { n: '生菜', q: '2 片', main: true }, { n: '火腿', q: '2 片', main: true }
    ],
    steps: ['吐司烤至微脆。', '煎一个鸡蛋。', '依次铺生菜、火腿、鸡蛋。', '挤沙拉酱，对切。'],
    tip: '用保鲜膜包紧再切，不会散。'
  });

  R.push({
    id: 'pumpkin-millet', name: '南瓜小米粥', emoji: '🎃', hue: 35,
    desc: '南瓜的甜融进小米粥，暖胃又好看。', time: 25, difficulty: '简单', servings: 2,
    calories: 240, protein: 6, carbs: 48, fat: 2, spice: 0,
    taste: ['清淡', '酸甜'], crowd: ['长辈', '儿童'], tags: ['早餐', '主食', '易消化'],
    contains: [], cuisine: '面食/主食', role: '主食', meals: ['早餐', '加餐'],
    highlight: '颜色好看，孩子也愿意喝', doneness: '南瓜软烂、小米开花',
    ingredients: [
      { n: '南瓜', q: '200g', main: true }, { n: '小米', q: '60g', main: true }
    ],
    steps: ['南瓜去皮切小块。', '小米淘洗，和南瓜一起下锅。', '加足量水，小火煮 20 分钟。', '搅匀，喜欢甜可加少许冰糖。'],
    tip: '南瓜切小一点，更容易煮化。'
  });

  R.push({
    id: 'banana-oat-pancake', name: '香蕉燕麦松饼', emoji: '🥞', hue: 40,
    desc: '不用面粉，香蕉和燕麦就能煎。', time: 15, difficulty: '简单', servings: 1,
    calories: 340, protein: 14, carbs: 48, fat: 10, spice: 0,
    taste: ['酸甜', '清淡'], crowd: ['儿童', '健身'], tags: ['早餐', '高蛋白', '快手'],
    contains: ['鸡蛋', '麸质'], cuisine: '西餐', role: '主食', meals: ['早餐', '加餐'], complete: true,
    highlight: '无面粉、无糖，香蕉自带甜味', doneness: '表面冒泡、边缘定型后翻面',
    ingredients: [
      { n: '香蕉', q: '1 根', main: true }, { n: '燕麦', q: '50g', main: true }, { n: '鸡蛋', q: '1 个', main: true }
    ],
    steps: ['香蕉压泥，加鸡蛋和燕麦拌匀。', '静置 5 分钟，让燕麦吸水。', '平底锅小火，舀一勺面糊。', '两面煎金黄。'],
    tip: '面糊太稀就再加一点燕麦。'
  });

  R.push({
    id: 'spinach-peanut', name: '凉拌菠菜', emoji: '🥬', hue: 110,
    desc: '清爽补铁，花生碎是点睛之笔。', time: 10, difficulty: '简单', servings: 2,
    calories: 140, protein: 8, carbs: 10, fat: 8, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['健身', '长辈'], tags: ['凉菜', '低卡', '免开火'],
    contains: ['花生'], cuisine: '凉菜/沙拉', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '一大盘不到 150 kcal，解腻又补纤维', doneness: '菠菜焯后过冰水，挤干再拌',
    ingredients: [
      { n: '菠菜', q: '1 把', main: true }, { n: '花生米', q: '30g', main: true }, { n: '蒜', q: '2 瓣' }
    ],
    steps: ['菠菜焯水 30 秒，过冰水挤干。', '花生米压碎。', '蒜末、醋、生抽、香油调汁。', '拌匀，撒花生碎。'],
    tip: '菠菜一定挤干水，拌出来才不稀。'
  });

  R.push({
    id: 'chicken-salad', name: '鸡丝沙拉', emoji: '🥗', hue: 100,
    desc: '高蛋白、低负担，夏天很清爽。', time: 15, difficulty: '简单', servings: 1,
    calories: 320, protein: 32, carbs: 12, fat: 16, spice: 0,
    taste: ['清淡', '酸甜'], crowd: ['健身', '一人食'], tags: ['凉菜', '高蛋白', '低卡'],
    contains: [], cuisine: '凉菜/沙拉', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '32g 蛋白质，一碗就很饱', doneness: '鸡胸刚熟、蔬菜冰镇后更脆',
    ingredients: [
      { n: '鸡胸肉', q: '150g', main: true }, { n: '生菜', q: '4 片', main: true },
      { n: '黄瓜', q: '1 根', main: true }, { n: '小番茄', q: '6 个', main: true }
    ],
    steps: ['鸡胸煮熟，放凉撕丝。', '生菜撕片，黄瓜切片，小番茄对半切。', '调油醋汁：橄榄油、醋、盐、黑胡椒。', '全部拌匀。'],
    tip: '鸡胸煮好焖 5 分钟更嫩。'
  });

  R.push({
    id: 'cold-tofu', name: '凉拌豆腐', emoji: '🫘', hue: 50,
    desc: '嫩豆腐配小葱，三分钟就能上桌。', time: 8, difficulty: '简单', servings: 2,
    calories: 160, protein: 12, carbs: 8, fat: 10, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['长辈', '一人食'], tags: ['凉菜', '低卡', '免开火'],
    contains: [], cuisine: '凉菜/沙拉', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '不用开火，嫩滑清爽', doneness: '豆腐冰镇后口感更好',
    ingredients: [
      { n: '豆腐', q: '1 盒', main: true }, { n: '小葱', q: '1 根' }, { n: '蒜', q: '2 瓣' }
    ],
    steps: ['豆腐倒扣盘中，切小块。', '小葱和蒜切末。', '淋生抽、香油和少许醋。', '撒葱花和蒜末。'],
    tip: '嫩豆腐容易碎，用勺子挖更完整。'
  });

  R.push({
    id: 'seaweed-salad', name: '凉拌海带丝', emoji: '🌿', hue: 180,
    desc: '爽脆酸辣，配粥配饭都合适。', time: 10, difficulty: '简单', servings: 2,
    calories: 120, protein: 4, carbs: 12, fat: 6, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['健身', '长辈'], tags: ['凉菜', '低卡', '免开火'],
    contains: [], cuisine: '凉菜/沙拉', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '低卡、脆爽，解腻效果很好', doneness: '海带焯后过冰水，口感更脆',
    ingredients: [
      { n: '海带', q: '200g', main: true }, { n: '胡萝卜', q: '半根', main: true }, { n: '蒜', q: '2 瓣' }
    ],
    steps: ['海带丝洗净，焯水 2 分钟。', '胡萝卜切丝，焯 30 秒。', '蒜末、醋、生抽、辣椒油调汁。', '拌匀，冷藏 10 分钟。'],
    tip: '海带别焯太久，会软烂。'
  });

  R.push({
    id: 'quinoa-salad', name: '藜麦蔬菜沙拉', emoji: '🥗', hue: 80,
    desc: '优质碳水加蔬菜，轻食也能吃饱。', time: 20, difficulty: '简单', servings: 1,
    calories: 300, protein: 12, carbs: 40, fat: 10, spice: 0,
    taste: ['清淡', '酸甜'], crowd: ['健身', '一人食'], tags: ['凉菜', '低卡', '高纤'],
    contains: [], cuisine: '凉菜/沙拉', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '藜麦的蛋白质比白米更丰富', doneness: '藜麦出现小白芽、口感弹牙',
    ingredients: [
      { n: '藜麦', q: '80g', main: true }, { n: '黄瓜', q: '1 根', main: true },
      { n: '小番茄', q: '6 个', main: true }, { n: '生菜', q: '4 片', main: true }
    ],
    steps: ['藜麦洗净，煮 15 分钟至出芽。', '蔬菜洗净切好。', '藜麦放凉，和蔬菜混合。', '淋油醋汁拌匀。'],
    tip: '藜麦煮前多洗几遍，去涩味。'
  });

  R.push({
    id: 'cold-vermicelli', name: '凉拌粉丝', emoji: '🍜', hue: 30,
    desc: '酸辣爽滑，夏天没胃口时很开胃。', time: 10, difficulty: '简单', servings: 2,
    calories: 220, protein: 6, carbs: 40, fat: 6, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['一人食', '家庭'], tags: ['凉菜', '低卡', '免开火'],
    contains: [], cuisine: '凉菜/沙拉', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '一把粉丝就能做，成本很低', doneness: '粉丝透明、过冰水后更弹',
    ingredients: [
      { n: '粉丝', q: '1 把', main: true }, { n: '黄瓜', q: '1 根', main: true },
      { n: '胡萝卜', q: '半根', main: true }, { n: '蒜', q: '2 瓣' }
    ],
    steps: ['粉丝泡软，焯水 1 分钟。', '过冰水，沥干。', '黄瓜和胡萝卜切丝。', '加蒜末、醋、生抽和香油拌匀。'],
    tip: '粉丝别焯太久，透明就捞。'
  });

  R.push({
    id: 'zhajiang-noodles', name: '炸酱面', emoji: '🍜', hue: 30,
    desc: '肉酱咸香，拌面特别顺口。', time: 20, difficulty: '简单', servings: 2,
    calories: 560, protein: 22, carbs: 72, fat: 20, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭', '一人食'], tags: ['主食', '面食', '快手'],
    contains: ['麸质', '猪肉'], cuisine: '面食/主食', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '一勺炸酱，一碗面就很满足', doneness: '肉酱浓稠、面条刚断生',
    ingredients: [
      { n: '面条', q: '2 把', main: true }, { n: '猪肉末', q: '150g', main: true },
      { n: '黄瓜', q: '1 根', main: true }, { n: '黄豆酱', q: '2 勺' }
    ],
    steps: ['肉末炒散，加黄豆酱炒香。', '加半碗水，小火熬 5 分钟。', '面条煮熟，过水。', '铺黄瓜丝，浇炸酱。'],
    tip: '黄豆酱本身咸，盐要少放。'
  });

  R.push({
    id: 'beef-noodles', name: '牛肉面', emoji: '🍜', hue: 20,
    desc: '一碗有肉有汤的面，冬天很治愈。', time: 30, difficulty: '中等', servings: 1,
    calories: 520, protein: 30, carbs: 62, fat: 16, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食', '家庭'], tags: ['主食', '面食', '汤'],
    contains: ['麸质', '牛肉'], cuisine: '面食/主食', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '有汤有肉有面，一碗搞定', doneness: '牛肉软烂、面条刚断生',
    ingredients: [
      { n: '面条', q: '1 把', main: true }, { n: '牛肉', q: '150g', main: true }, { n: '青菜', q: '100g', main: true }
    ],
    steps: ['牛肉切片，加生抽和淀粉腌 10 分钟。', '水开下面条，煮熟捞出。', '另起锅煮开高汤/水，下牛肉和青菜。', '加盐调味，浇在面上。'],
    tip: '牛肉最后下，变色就关火。'
  });

  R.push({
    id: 'curry-fried-rice', name: '咖喱炒饭', emoji: '🍛', hue: 45,
    desc: '咖喱香浓，粒粒分明。', time: 15, difficulty: '简单', servings: 1,
    calories: 520, protein: 16, carbs: 68, fat: 20, spice: 0,
    taste: ['咸鲜'], crowd: ['一人食', '儿童'], tags: ['主食', '快手', '一人食'],
    contains: ['鸡蛋'], cuisine: '面食/主食', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '剩饭的高光时刻，一锅出', doneness: '米饭粒粒分明、咖喱均匀裹住',
    ingredients: [
      { n: '米饭', q: '1 碗', main: true }, { n: '鸡蛋', q: '2 个', main: true },
      { n: '胡萝卜', q: '半根', main: true }, { n: '咖喱块', q: '1 小块', main: true }
    ],
    steps: ['鸡蛋炒散盛出。', '下胡萝卜丁炒软，加米饭压散。', '放咖喱块和少许水，炒到化开。', '倒回鸡蛋，加盐翻匀。'],
    tip: '咖喱块先切碎，更容易化开。'
  });

  R.push({
    id: 'mushroom-soup', name: '菌菇汤', emoji: '🍄', hue: 200,
    desc: '几种菌菇煮一锅，鲜得很干净。', time: 20, difficulty: '简单', servings: 2,
    calories: 160, protein: 8, carbs: 18, fat: 6, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['长辈', '家庭'], tags: ['汤', '低卡'],
    contains: [], cuisine: '汤/炖菜', role: '汤', meals: ['午餐', '晚餐'],
    highlight: '不用放味精，菌菇自带鲜味', doneness: '菌菇软塌、汤色清亮',
    ingredients: [
      { n: '香菇', q: '4 朵', main: true }, { n: '金针菇', q: '1 把', main: true }, { n: '青菜', q: '100g', main: true }
    ],
    steps: ['香菇切片，金针菇去根。', '少油炒香香菇。', '加两碗水煮开，下金针菇。', '煮 5 分钟，加青菜和盐。'],
    tip: '香菇先炒一下，汤更香。'
  });

  R.push({
    id: 'crucian-tofu-soup', name: '鲫鱼豆腐汤', emoji: '🐟', hue: 190,
    desc: '汤色奶白，鲜而不腻。', time: 40, difficulty: '中等', servings: 2,
    calories: 280, protein: 26, carbs: 8, fat: 16, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['长辈', '家庭'], tags: ['汤', '高蛋白'],
    contains: ['海鲜'], cuisine: '汤/炖菜', role: '汤', meals: ['午餐', '晚餐'],
    highlight: '奶白鱼汤，补蛋白又暖胃', doneness: '鱼眼凸出、汤色奶白',
    ingredients: [
      { n: '鲫鱼', q: '1 条', main: true }, { n: '豆腐', q: '1 盒', main: true }, { n: '姜', q: '3 片' }
    ],
    steps: ['鲫鱼擦干，两面煎至微黄。', '加姜片和开水，大火煮 10 分钟。', '转小火，下豆腐再煮 10 分钟。', '加盐和白胡椒。'],
    tip: '一定加开水，汤才会奶白。'
  });


  /* ---------- v3.2 创意融合 ---------- */

  R.push({
    id: 'mapo-pasta', name: '麻婆意面', emoji: '🍝', hue: 10,
    desc: '麻婆豆腐的麻辣，裹住意大利面。', time: 25, difficulty: '中等', servings: 1,
    calories: 620, protein: 26, carbs: 72, fat: 26, spice: 2,
    taste: ['香辣'], crowd: ['一人食', '家庭'], tags: ['创意融合', '主食', '下饭'],
    contains: ['辣', '猪肉', '麸质'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '川味和意面的混搭，意外地很搭', doneness: '意面刚断生、肉酱裹住面',
    ingredients: [
      { n: '意面', q: '100g', main: true }, { n: '豆腐', q: '半盒', main: true },
      { n: '猪肉末', q: '80g', main: true }, { n: '豆瓣酱', q: '1 勺' }
    ],
    steps: ['意面煮至微硬，留面汤。', '肉末炒散，加豆瓣酱炒出红油。', '下豆腐和面汤煮 3 分钟。', '倒入意面拌匀，撒花椒粉。'],
    tip: '用面汤代替水，酱汁更容易挂面。'
  });

  R.push({
    id: 'thai-basil-chicken-rice', name: '泰式打抛鸡饭', emoji: '🍛', hue: 40,
    desc: '香辣鸡肉配米饭，一颗溏心蛋是灵魂。', time: 20, difficulty: '简单', servings: 1,
    calories: 580, protein: 32, carbs: 62, fat: 22, spice: 2,
    taste: ['香辣'], crowd: ['一人食', '家庭'], tags: ['创意融合', '主食', '快手'],
    contains: ['辣', '鸡蛋'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '泰式街头味，20 分钟复刻', doneness: '鸡肉刚熟、九层塔香气出来',
    ingredients: [
      { n: '米饭', q: '1 碗', main: true }, { n: '鸡胸肉', q: '150g', main: true },
      { n: '青菜', q: '100g', main: true }, { n: '鸡蛋', q: '1 个', main: true }, { n: '干辣椒', q: '3 个' }
    ],
    steps: ['鸡胸切末，加生抽和少许糖腌 5 分钟。', '热油炒香干辣椒，下鸡肉炒散。', '加青菜和鱼露/生抽，大火炒熟。', '盖在米饭上，放一个煎蛋。'],
    tip: '鸡肉别炒太久，嫩一点更好吃。'
  });

  R.push({
    id: 'korean-cheese-chicken', name: '韩式芝士辣鸡', emoji: '🧀', hue: 12,
    desc: '甜辣鸡腿裹上拉丝芝士，很上头。', time: 30, difficulty: '中等', servings: 2,
    calories: 680, protein: 40, carbs: 42, fat: 38, spice: 2,
    taste: ['香辣', '酸甜'], crowd: ['一人食', '家庭'], tags: ['创意融合', '高蛋白'],
    contains: ['辣', '乳制品'], cuisine: '创意融合', role: '荤', meals: ['午餐', '晚餐'],
    highlight: '甜辣加芝士，年轻人很难拒绝', doneness: '鸡腿熟透、芝士完全融化',
    ingredients: [
      { n: '鸡腿', q: '2 个', main: true }, { n: '芝士', q: '2 片', main: true },
      { n: '土豆', q: '1 个', main: true }, { n: '韩式辣酱', q: '1 勺', main: true }
    ],
    steps: ['鸡腿去骨切块，加辣酱、生抽和糖腌 15 分钟。', '土豆切块煎至金黄。', '鸡腿煎熟，和土豆一起翻炒。', '铺上芝士，盖盖焖到融化。'],
    tip: '芝士最后放，小火焖，别糊底。'
  });

  R.push({
    id: 'miso-butter-salmon', name: '味噌黄油三文鱼', emoji: '🐟', hue: 25,
    desc: '味噌的咸鲜加黄油的奶香，很日式。', time: 20, difficulty: '简单', servings: 1,
    calories: 460, protein: 34, carbs: 12, fat: 30, spice: 0,
    taste: ['咸鲜'], crowd: ['健身', '一人食'], tags: ['创意融合', '高蛋白'],
    contains: ['海鲜', '乳制品'], cuisine: '创意融合', role: '荤', meals: ['午餐', '晚餐'],
    highlight: '三文鱼和味噌，鲜味叠加', doneness: '三文鱼表面焦香、中心微粉',
    ingredients: [
      { n: '三文鱼', q: '150g', main: true }, { n: '黄油', q: '10g', main: true },
      { n: '香菇', q: '3 朵', main: true }, { n: '味噌', q: '1 勺', main: true }
    ],
    steps: ['味噌加少许热水调开，抹在三文鱼上腌 10 分钟。', '平底锅融化黄油，三文鱼皮朝下煎。', '翻面，加香菇一起煎。', '出锅前淋一点味噌汁。'],
    tip: '味噌本身咸，别再放盐。'
  });

  R.push({
    id: 'coconut-curry-shrimp', name: '椰香咖喱虾', emoji: '🍤', hue: 35,
    desc: '椰奶让咖喱更柔和，虾仁弹嫩。', time: 25, difficulty: '简单', servings: 2,
    calories: 520, protein: 28, carbs: 36, fat: 30, spice: 1,
    taste: ['咸鲜', '香辣'], crowd: ['家庭', '一人食'], tags: ['创意融合', '下饭'],
    contains: ['海鲜', '辣'], cuisine: '创意融合', role: '荤', meals: ['午餐', '晚餐'],
    highlight: '椰奶和咖喱，一锅就很有东南亚味', doneness: '虾仁卷曲、咖喱微稠',
    ingredients: [
      { n: '虾仁', q: '200g', main: true }, { n: '椰奶', q: '200ml', main: true },
      { n: '洋葱', q: '半个', main: true }, { n: '咖喱块', q: '1 小块', main: true }
    ],
    steps: ['洋葱炒软，加咖喱块炒化。', '倒入椰奶，小火煮开。', '下虾仁煮 2 分钟。', '加盐调味，配米饭。'],
    tip: '椰奶别大火久煮，容易油水分离。'
  });

  R.push({
    id: 'mexican-chicken-wrap', name: '墨西哥鸡肉卷', emoji: '🌮', hue: 30,
    desc: '饼皮卷鸡肉和蔬菜，带走也方便。', time: 20, difficulty: '简单', servings: 1,
    calories: 560, protein: 32, carbs: 52, fat: 24, spice: 1,
    taste: ['咸鲜', '香辣'], crowd: ['一人食', '健身'], tags: ['创意融合', '主食', '快手'],
    contains: ['麸质', '辣'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '有肉有菜有主食，一卷搞定', doneness: '鸡肉熟透、饼皮微热',
    ingredients: [
      { n: '墨西哥饼', q: '2 张', main: true }, { n: '鸡胸肉', q: '150g', main: true },
      { n: '生菜', q: '4 片', main: true }, { n: '番茄', q: '1 个', main: true }
    ],
    steps: ['鸡胸切条，加辣椒粉和盐腌 10 分钟。', '热锅煎熟鸡肉。', '饼皮加热，铺生菜、番茄和鸡肉。', '卷紧，对切。'],
    tip: '饼皮先加热才不容易裂。'
  });

  R.push({
    id: 'quinoa-poke', name: '藜麦波奇碗', emoji: '🥗', hue: 85,
    desc: '藜麦、三文鱼、牛油果，一碗很轻盈。', time: 20, difficulty: '简单', servings: 1,
    calories: 520, protein: 30, carbs: 44, fat: 24, spice: 0,
    taste: ['清淡', '咸鲜'], crowd: ['健身', '一人食'], tags: ['创意融合', '高蛋白', '低卡'],
    contains: ['海鲜'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '优质碳水、蛋白和脂肪都在一碗里', doneness: '藜麦出芽、三文鱼中心微粉',
    ingredients: [
      { n: '藜麦', q: '80g', main: true }, { n: '三文鱼', q: '120g', main: true },
      { n: '牛油果', q: '1 个', main: true }, { n: '黄瓜', q: '1 根', main: true }
    ],
    steps: ['藜麦煮 15 分钟，沥干放凉。', '三文鱼煎熟切块。', '牛油果和黄瓜切片。', '摆碗，淋生抽和柠檬汁。'],
    tip: '藜麦煮前多洗几遍，去涩味。'
  });

  R.push({
    id: 'korean-army-stew', name: '韩式部队锅', emoji: '🍲', hue: 8,
    desc: '泡菜、火腿、豆腐、面条，一锅热辣。', time: 30, difficulty: '简单', servings: 2,
    calories: 620, protein: 28, carbs: 56, fat: 32, spice: 2,
    taste: ['香辣'], crowd: ['家庭', '一人食'], tags: ['创意融合', '汤', '一锅出'],
    contains: ['辣', '猪肉', '麸质'], cuisine: '创意融合', role: '汤', meals: ['午餐', '晚餐'],
    highlight: '冰箱里有什么都能往里放', doneness: '面条熟透、汤底浓郁',
    ingredients: [
      { n: '泡菜', q: '150g', main: true }, { n: '火腿', q: '4 片', main: true },
      { n: '豆腐', q: '半盒', main: true }, { n: '面条', q: '1 把', main: true }
    ],
    steps: ['泡菜炒香，加韩式辣酱和生抽。', '加两碗水煮开。', '下豆腐、火腿煮 5 分钟。', '下面条煮熟，撒芝士/葱花。'],
    tip: '泡菜本身有咸味，盐最后再补。'
  });

  R.push({
    id: 'tom-yum-soup', name: '泰式冬阴功汤', emoji: '🍲', hue: 15,
    desc: '酸辣鲜香，椰奶让汤更顺口。', time: 25, difficulty: '中等', servings: 2,
    calories: 320, protein: 22, carbs: 20, fat: 18, spice: 2,
    taste: ['香辣', '酸甜'], crowd: ['家庭', '一人食'], tags: ['创意融合', '汤'],
    contains: ['海鲜', '辣'], cuisine: '创意融合', role: '汤', meals: ['午餐', '晚餐'],
    highlight: '一口酸辣，瞬间开胃', doneness: '虾仁卷曲、汤色橙红',
    ingredients: [
      { n: '虾仁', q: '150g', main: true }, { n: '香菇', q: '4 朵', main: true },
      { n: '椰奶', q: '150ml', main: true }, { n: '柠檬', q: '1 个', main: true }, { n: '冬阴功酱', q: '1 勺', main: true }
    ],
    steps: ['香菇切片，和冬阴功酱一起炒香。', '加两碗水煮开。', '下虾仁煮 2 分钟。', '倒椰奶，挤柠檬汁，加盐。'],
    tip: '柠檬汁最后放，香气才不会跑。'
  });

  R.push({
    id: 'oyako-don', name: '日式亲子丼', emoji: '🍚', hue: 38,
    desc: '滑蛋裹鸡腿，一碗很治愈。', time: 20, difficulty: '简单', servings: 1,
    calories: 560, protein: 34, carbs: 60, fat: 20, spice: 0,
    taste: ['咸鲜', '酸甜'], crowd: ['一人食', '家庭'], tags: ['创意融合', '主食'],
    contains: ['鸡蛋', '麸质'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '鸡蛋半熟最滑，米饭吸满酱汁', doneness: '蛋液半凝固、鸡腿熟透',
    ingredients: [
      { n: '鸡腿', q: '1 个', main: true }, { n: '鸡蛋', q: '2 个', main: true },
      { n: '米饭', q: '1 碗', main: true }, { n: '洋葱', q: '半个', main: true }
    ],
    steps: ['鸡腿切块，洋葱切丝。', '生抽、味淋/糖和水煮开，下洋葱和鸡腿。', '鸡腿煮熟，淋蛋液。', '盖盖焖 30 秒，连汁盖在米饭上。'],
    tip: '蛋液分两次淋，口感更有层次。'
  });

  R.push({
    id: 'spanish-seafood-rice', name: '西班牙海鲜饭', emoji: '🥘', hue: 30,
    desc: '一锅海鲜和米饭，颜色很热闹。', time: 35, difficulty: '中等', servings: 2,
    calories: 620, protein: 32, carbs: 76, fat: 20, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭'], tags: ['创意融合', '主食', '一锅出'],
    contains: ['海鲜'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '请客时端上桌，很有面子', doneness: '米饭熟透、锅底微焦',
    ingredients: [
      { n: '米饭', q: '2 碗', main: true }, { n: '虾仁', q: '150g', main: true },
      { n: '青椒', q: '1 个', main: true }, { n: '番茄', q: '2 个', main: true }
    ],
    steps: ['番茄、青椒切丁炒软。', '加米饭和少许水，铺平。', '摆上虾仁，盖盖焖 10 分钟。', '撒黑胡椒和柠檬汁。'],
    tip: '用隔夜饭更粒粒分明。'
  });

  R.push({
    id: 'vietnamese-spring-roll', name: '越南春卷', emoji: '🌯', hue: 70,
    desc: '米纸卷虾和蔬菜，清爽低卡。', time: 20, difficulty: '简单', servings: 2,
    calories: 220, protein: 18, carbs: 24, fat: 6, spice: 0,
    taste: ['清淡', '酸甜'], crowd: ['健身', '一人食'], tags: ['创意融合', '凉菜', '低卡'],
    contains: ['海鲜'], cuisine: '创意融合', role: '凉菜', meals: ['午餐', '晚餐'],
    highlight: '不用开火，卷一卷就很清爽', doneness: '米纸变软即可，别泡太久',
    ingredients: [
      { n: '米纸', q: '6 张', main: true }, { n: '虾仁', q: '100g', main: true },
      { n: '生菜', q: '4 片', main: true }, { n: '黄瓜', q: '1 根', main: true }
    ],
    steps: ['虾仁煮熟，黄瓜切条。', '米纸温水泡 5 秒。', '铺生菜、黄瓜、虾仁，卷紧。', '蘸生抽+柠檬汁+少许糖。'],
    tip: '米纸泡到刚变软就拿出来，太软会破。'
  });

  R.push({
    id: 'truffle-mushroom-risotto', name: '黑松露蘑菇烩饭', emoji: '🍚', hue: 35,
    desc: '奶油和蘑菇的香气，很餐厅感。', time: 30, difficulty: '中等', servings: 2,
    calories: 580, protein: 18, carbs: 72, fat: 24, spice: 0,
    taste: ['咸鲜'], crowd: ['家庭', '一人食'], tags: ['创意融合', '主食'],
    contains: ['乳制品'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '在家也能做出餐厅的浓郁感', doneness: '米饭软糯、酱汁乳化',
    ingredients: [
      { n: '米饭', q: '2 碗', main: true }, { n: '香菇', q: '6 朵', main: true },
      { n: '黄油', q: '20g', main: true }, { n: '芝士', q: '2 片', main: true }
    ],
    steps: ['香菇切片，黄油炒香。', '加米饭翻炒，加两碗水/高汤。', '小火煮到米饭软糯。', '加芝士和黑胡椒，拌匀。'],
    tip: '没有松露酱，用香菇也能做出类似的鲜味。'
  });

  R.push({
    id: 'guacamole', name: '墨西哥牛油果酱', emoji: '🥑', hue: 90,
    desc: '牛油果、番茄、洋葱，配玉米片。', time: 10, difficulty: '简单', servings: 2,
    calories: 300, protein: 8, carbs: 28, fat: 18, spice: 0,
    taste: ['清淡', '酸甜'], crowd: ['一人食', '家庭'], tags: ['创意融合', '凉菜', '免开火'],
    contains: ['麸质'], cuisine: '创意融合', role: '凉菜', meals: ['午餐', '加餐'],
    highlight: '追剧时最合适的清爽小食', doneness: '牛油果压泥、番茄洋葱拌匀',
    ingredients: [
      { n: '牛油果', q: '1 个', main: true }, { n: '番茄', q: '1 个', main: true },
      { n: '洋葱', q: '半个', main: true }, { n: '玉米片', q: '1 袋', main: true }
    ],
    steps: ['牛油果压泥。', '番茄和洋葱切小丁。', '加柠檬汁、盐和黑胡椒拌匀。', '配玉米片。'],
    tip: '牛油果别压太细，留点颗粒口感更好。'
  });

  R.push({
    id: 'sichuan-taco', name: '川味 Taco', emoji: '🌮', hue: 12,
    desc: '麻辣牛肉配墨西哥饼，混搭得很过瘾。', time: 20, difficulty: '简单', servings: 2,
    calories: 560, protein: 30, carbs: 44, fat: 28, spice: 2,
    taste: ['香辣'], crowd: ['一人食', '家庭'], tags: ['创意融合', '主食', '快手'],
    contains: ['麸质', '牛肉', '辣'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '川味和墨西哥饼的碰撞', doneness: '牛肉变色、饼皮微热',
    ingredients: [
      { n: '墨西哥饼', q: '4 张', main: true }, { n: '牛肉', q: '200g', main: true },
      { n: '生菜', q: '4 片', main: true }, { n: '番茄', q: '1 个', main: true }
    ],
    steps: ['牛肉末加豆瓣酱和辣椒粉炒香。', '番茄切丁，生菜切丝。', '饼皮加热。', '铺生菜、牛肉和番茄，卷起。'],
    tip: '牛肉末炒干一点，才有焦香。'
  });

  R.push({
    id: 'curry-udon', name: '咖喱乌冬', emoji: '🍜', hue: 40,
    desc: '浓稠咖喱汤裹住乌冬，暖胃。', time: 20, difficulty: '简单', servings: 1,
    calories: 540, protein: 18, carbs: 78, fat: 16, spice: 1,
    taste: ['咸鲜'], crowd: ['一人食', '家庭'], tags: ['创意融合', '主食', '快手'],
    contains: ['麸质'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '一锅咖喱汤，乌冬吸满味道', doneness: '乌冬软弹、咖喱微稠',
    ingredients: [
      { n: '面条', q: '1 把', main: true }, { n: '咖喱块', q: '1 小块', main: true },
      { n: '土豆', q: '1 个', main: true }, { n: '洋葱', q: '半个', main: true }
    ],
    steps: ['洋葱和土豆炒软。', '加两碗水煮开，放咖喱块。', '下面条煮熟。', '加盐，撒葱花。'],
    tip: '汤别收太干，乌冬会吸汤。'
  });

  R.push({
    id: 'kimchi-tomato-pasta', name: '番茄泡菜意面', emoji: '🍝', hue: 8,
    desc: '泡菜的酸辣和番茄的酸甜，很开胃。', time: 25, difficulty: '简单', servings: 1,
    calories: 540, protein: 18, carbs: 78, fat: 16, spice: 1,
    taste: ['酸甜', '香辣'], crowd: ['一人食'], tags: ['创意融合', '主食', '快手'],
    contains: ['麸质', '辣'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '泡菜不只是配饭，拌面也很绝', doneness: '意面刚断生、酱汁浓郁',
    ingredients: [
      { n: '意面', q: '100g', main: true }, { n: '泡菜', q: '80g', main: true }, { n: '番茄', q: '2 个', main: true }
    ],
    steps: ['意面煮至微硬。', '泡菜切碎，番茄炒出汁。', '加泡菜和少许泡菜汁。', '倒入意面拌匀。'],
    tip: '泡菜汁是天然调味，别浪费。'
  });

  R.push({
    id: 'cheese-tofu-baked-rice', name: '芝士豆腐焗饭', emoji: '🧀', hue: 45,
    desc: '豆腐和芝士，蛋白质很足。', time: 25, difficulty: '简单', servings: 1,
    calories: 560, protein: 28, carbs: 62, fat: 24, spice: 0,
    taste: ['酸甜', '咸鲜'], crowd: ['一人食', '健身'], tags: ['创意融合', '主食', '高蛋白'],
    contains: ['乳制品'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '高蛋白焗饭，比外卖干净', doneness: '芝士融化、边缘微焦',
    ingredients: [
      { n: '米饭', q: '1 碗', main: true }, { n: '豆腐', q: '半盒', main: true },
      { n: '芝士', q: '2 片', main: true }, { n: '番茄', q: '2 个', main: true }
    ],
    steps: ['番茄炒出汁，加豆腐压碎。', '加米饭拌匀，加盐。', '盛入烤碗，铺芝士。', '200 度烤 8 分钟。'],
    tip: '豆腐先煎一下更香。'
  });

  R.push({
    id: 'peanut-noodles', name: '花生酱拌面', emoji: '🍜', hue: 35,
    desc: '花生酱的浓香，拌面很顺滑。', time: 15, difficulty: '简单', servings: 1,
    calories: 560, protein: 20, carbs: 72, fat: 22, spice: 0,
    taste: ['咸鲜', '酸甜'], crowd: ['一人食'], tags: ['创意融合', '主食', '快手'],
    contains: ['麸质', '花生'], cuisine: '创意融合', role: '主食', meals: ['午餐', '晚餐'], complete: true,
    highlight: '花生酱加一点醋，香而不腻', doneness: '面条刚熟、酱汁顺滑',
    ingredients: [
      { n: '面条', q: '1 把', main: true }, { n: '花生米', q: '30g', main: true }, { n: '黄瓜', q: '1 根', main: true }
    ],
    steps: ['花生酱加生抽、醋、糖和少许水调开。', '面条煮熟过水。', '黄瓜切丝。', '拌匀，撒花生碎。'],
    tip: '酱汁太稠就加一勺面汤。'
  });

  R.push({
    id: 'yogurt-curry-chicken', name: '酸奶咖喱鸡', emoji: '🍛', hue: 30,
    desc: '酸奶让咖喱更柔和，鸡肉更嫩。', time: 35, difficulty: '中等', servings: 2,
    calories: 560, protein: 36, carbs: 32, fat: 30, spice: 1,
    taste: ['咸鲜'], crowd: ['家庭', '健身'], tags: ['创意融合', '高蛋白'],
    contains: ['乳制品', '辣'], cuisine: '创意融合', role: '荤', meals: ['午餐', '晚餐'],
    highlight: '酸奶腌过的鸡肉，嫩得不像是鸡胸', doneness: '鸡肉熟透、咖喱浓稠',
    ingredients: [
      { n: '鸡腿', q: '2 个', main: true }, { n: '酸奶', q: '100g', main: true },
      { n: '咖喱块', q: '1 小块', main: true }, { n: '洋葱', q: '1 个', main: true }
    ],
    steps: ['鸡腿切块，用酸奶和咖喱粉腌 15 分钟。', '洋葱炒软，下鸡肉煎香。', '加水和咖喱块，小火煮 15 分钟。', '加盐，配米饭。'],
    tip: '酸奶别大火煮，容易结块。'
  });

  RB.RECIPES = R;

  /* ---------- 食材 ---------- */

  RB.EMOJI = {
    '鸡蛋': '🥚', '番茄': '🍅', '土豆': '🥔', '鸡胸肉': '🍗', '牛肉': '🥩',
    '牛腩': '🥩', '肥牛': '🥩', '猪肉末': '🥓', '里脊肉': '🥓', '排骨': '🍖',
    '鸡翅': '🍗', '鸡腿': '🍗', '鸡腿肉': '🍗', '虾仁': '🦐', '鲜虾': '🦐',
    '鲈鱼': '🐟', '豆腐': '🫘', '西兰花': '🥦', '洋葱': '🧅', '青椒': '🫑',
    '胡萝卜': '🥕', '黄瓜': '🥒', '生菜': '🥬', '包菜': '🥬', '娃娃菜': '🥬',
    '青菜': '🥬', '菠菜': '🥬', '香菇': '🍄', '木耳': '🍄', '山药': '🍠',
    '茄子': '🍆', '芹菜': '🌿', '小葱': '🌿', '蒜': '🧄', '姜': '🫚',
    '米饭': '🍚', '面条': '🍜', '吐司': '🍞', '面粉': '🌾', '燕麦': '🥣',
    '酸奶': '🥛', '香蕉': '🍌', '蓝莓': '🫐', '牛油果': '🥑', '小番茄': '🍅',
    '意面': '🍝', '可乐': '🥤', '咖喱块': '🍛', '韩式辣酱': '🌶️', '干辣椒': '🌶️',
    '花生米': '🥜', '紫菜': '🌊', '虾皮': '🦐', '冬瓜': '🍈', '香干': '🫘',
    '枸杞': '🔴', '蒜苔': '🌱', '金针菇': '🍄', '粉丝': '🍜', '芦笋': '🌿',
    '秋葵': '🌿', '龙利鱼': '🐟', '腊肠': '🌭', '南瓜': '🎃', '牛奶': '🥛',
    '玉米': '🌽', '大米': '🍚', '牛排': '🥩', '三文鱼': '🐟', '金枪鱼': '🐟',
    '小米': '🌾', '海带': '🌿', '藜麦': '🌾', '鲫鱼': '🐟', '芝士': '🧀', '黄油': '🧈',
    '椰奶': '🥥', '泡菜': '🥬', '年糕': '🍡', '墨西哥饼': '🌮', '米纸': '🫓', '柠檬': '🍋', '芒果': '🥭', '玉米片': '🌽', '味噌': '🥣', '冬阴功酱': '🌶️'
  };

  RB.PRICES = {
    '鸡蛋': 3, '番茄': 4, '土豆': 3, '鸡胸肉': 12, '牛肉': 25, '牛腩': 28,
    '肥牛': 30, '猪肉末': 12, '里脊肉': 18, '排骨': 22, '鸡翅': 16, '鸡腿': 12,
    '鸡腿肉': 14, '虾仁': 20, '鲜虾': 25, '鲈鱼': 28, '豆腐': 4, '西兰花': 6,
    '洋葱': 3, '青椒': 3, '胡萝卜': 2, '黄瓜': 3, '生菜': 4, '包菜': 5,
    '娃娃菜': 5, '青菜': 4, '菠菜': 5, '香菇': 6, '木耳': 6, '山药': 6,
    '茄子': 4, '芹菜': 4, '小葱': 2, '蒜': 2, '姜': 2, '米饭': 2,
    '面条': 3, '吐司': 8, '面粉': 4, '燕麦': 8, '酸奶': 7, '香蕉': 5,
    '蓝莓': 15, '牛油果': 10, '小番茄': 7, '意面': 9, '可乐': 4, '咖喱块': 8,
    '韩式辣酱': 12, '干辣椒': 3, '花生米': 5, '紫菜': 4, '虾皮': 4,
    '冬瓜': 4, '香干': 5, '蒜苔': 5, '金针菇': 5, '粉丝': 4, '芦笋': 12,
    '秋葵': 8, '龙利鱼': 20, '腊肠': 15, '南瓜': 6, '牛奶': 12, '玉米': 6,
    '大米': 5, '牛排': 35, '三文鱼': 35, '金枪鱼': 15, '小米': 5,
    '海带': 5, '藜麦': 15, '鲫鱼': 15, '芝士': 12, '黄油': 8,
    '椰奶': 10, '泡菜': 10, '年糕': 8, '墨西哥饼': 10, '米纸': 8, '柠檬': 3, '芒果': 10, '玉米片': 8, '味噌': 10, '冬阴功酱': 10
  };

  RB.ALIASES = {
    '番茄': ['番茄', '西红柿'],
    '鸡蛋': ['鸡蛋', '土鸡蛋', '蛋液', '蛋'],
    '西兰花': ['西兰花', '西蓝花', '绿花菜'],
    '鸡胸肉': ['鸡胸肉', '鸡胸', '鸡脯肉'],
    '胡萝卜': ['胡萝卜', '红萝卜'],
    '豆腐': ['豆腐', '嫩豆腐', '老豆腐', '北豆腐'],
    '猪肉末': ['猪肉末', '肉末', '猪肉馅', '肉馅'],
    '鸡腿肉': ['鸡腿肉', '去骨鸡腿'],
    '鸡腿': ['鸡腿', '琵琶腿'],
    '花生米': ['花生米', '花生'],
    '黄瓜': ['黄瓜', '青瓜'],
    '土豆': ['土豆', '马铃薯', '洋芋'],
    '青椒': ['青椒', '柿子椒', '彩椒'],
    '包菜': ['包菜', '卷心菜', '圆白菜'],
    '干辣椒': ['干辣椒', '辣椒干', '小米辣'],
    '鸡翅': ['鸡翅', '翅中', '鸡中翅'],
    '可乐': ['可乐'],
    '鲈鱼': ['鲈鱼', '鲜鱼'],
    '虾仁': ['虾仁', '虾', '大虾', '鲜虾'],
    '牛腩': ['牛腩'],
    '牛肉': ['牛肉', '牛柳', '牛里脊'],
    '洋葱': ['洋葱', '圆葱'],
    '咖喱块': ['咖喱块', '咖喱'],
    '香菇': ['香菇', '蘑菇', '鲜香菇'],
    '生菜': ['生菜'],
    '娃娃菜': ['娃娃菜', '白菜', '大白菜'],
    '排骨': ['排骨', '肋排'],
    '冬瓜': ['冬瓜'],
    '紫菜': ['紫菜'],
    '虾皮': ['虾皮'],
    '米饭': ['米饭', '剩饭', '隔夜饭'],
    '面条': ['面条', '挂面'],
    '小葱': ['小葱', '香葱', '葱'],
    '面粉': ['面粉'],
    '青菜': ['青菜', '小白菜', '油菜', '上海青'],
    '木耳': ['木耳', '黑木耳'],
    '山药': ['山药'],
    '菠菜': ['菠菜'],
    '韩式辣酱': ['韩式辣酱', '辣酱'],
    '肥牛': ['肥牛', '肥牛卷'],
    '意面': ['意大利面', '意面'],
    '燕麦': ['燕麦片', '燕麦'],
    '酸奶': ['酸奶'],
    '香蕉': ['香蕉'],
    '蓝莓': ['蓝莓'],
    '牛油果': ['牛油果', '鳄梨'],
    '小番茄': ['小番茄', '圣女果'],
    '里脊肉': ['里脊肉', '猪里脊', '里脊'],
    '吐司': ['吐司', '全麦面包', '面包'],
    '火腿': ['火腿', '火腿片'],
    '茄子': ['茄子'],
    '芹菜': ['芹菜'],
    '蒜': ['蒜', '大蒜', '蒜瓣'],
    '姜': ['姜', '生姜'],
    '枸杞': ['枸杞'],
    '香干': ['香干', '豆干'],
    '蒜苔': ['蒜苔', '蒜薹'],
    '金针菇': ['金针菇'],
    '粉丝': ['粉丝', '龙口粉丝'],
    '芦笋': ['芦笋'],
    '秋葵': ['秋葵'],
    '龙利鱼': ['龙利鱼', '巴沙鱼'],
    '腊肠': ['腊肠', '香肠'],
    '南瓜': ['南瓜'],
    '牛奶': ['牛奶', '纯牛奶'],
    '玉米': ['玉米', '甜玉米'],
    '大米': ['大米', '米'],
    '牛排': ['牛排', '西冷', '眼肉'],
    '三文鱼': ['三文鱼', '鲑鱼'],
    '金枪鱼': ['金枪鱼', '吞拿鱼'],
    '小米': ['小米'],
    '海带': ['海带', '海带丝'],
    '藜麦': ['藜麦'],
    '鲫鱼': ['鲫鱼'],
    '芝士': ['芝士', '奶酪'],
    '黄油': ['黄油'],
    '椰奶': ['椰奶', '椰浆', '椰子奶'], '泡菜': ['泡菜', '韩式泡菜', '辣白菜'],
    '年糕': ['年糕', '韩式年糕'], '墨西哥饼': ['墨西哥饼', '卷饼', 'tortilla'],
    '米纸': ['米纸', '越南米纸', '春卷皮'], '柠檬': ['柠檬', '青柠'],
    '芒果': ['芒果'], '玉米片': ['玉米片', '玉米脆片', 'tortilla chips'],
    '味噌': ['味噌', '白味噌', 'miso'], '冬阴功酱': ['冬阴功酱', '冬阴功', 'tom yum']
  };

  RB.QUICK = [
    { n: '鸡蛋', e: '🥚' }, { n: '番茄', e: '🍅' }, { n: '土豆', e: '🥔' },
    { n: '鸡胸肉', e: '🍗' }, { n: '牛肉', e: '🥩' }, { n: '虾仁', e: '🦐' },
    { n: '豆腐', e: '🫘' }, { n: '西兰花', e: '🥦' }, { n: '洋葱', e: '🧅' },
    { n: '青椒', e: '🫑' }, { n: '胡萝卜', e: '🥕' }, { n: '黄瓜', e: '🥒' },
    { n: '生菜', e: '🥬' }, { n: '香菇', e: '🍄' }, { n: '米饭', e: '🍚' },
    { n: '面条', e: '🍜' }
  ];


  /* ---------- 数量单位与默认库存 ---------- */

  RB.UNITS = {
    '鸡蛋': '个', '番茄': '个', '土豆': '个', '鸡胸肉': 'g', '牛肉': 'g',
    '牛腩': 'g', '肥牛': 'g', '猪肉末': 'g', '里脊肉': 'g', '排骨': 'g',
    '鸡翅': '个', '鸡腿': '个', '鸡腿肉': '个', '虾仁': 'g', '鲜虾': 'g',
    '鲈鱼': '条', '豆腐': '盒', '西兰花': '颗', '洋葱': '个', '青椒': '个',
    '胡萝卜': '根', '黄瓜': '根', '生菜': '颗', '包菜': '颗', '娃娃菜': '颗',
    '青菜': 'g', '菠菜': '把', '香菇': '朵', '木耳': 'g', '山药': '根',
    '茄子': '个', '芹菜': '把', '小葱': '把', '蒜': '头', '姜': '块',
    '米饭': '碗', '面条': '把', '吐司': '片', '面粉': 'g', '燕麦': 'g',
    '酸奶': 'g', '香蕉': '根', '蓝莓': '盒', '牛油果': '个', '小番茄': '盒',
    '意面': 'g', '可乐': '罐', '咖喱块': '块', '韩式辣酱': '瓶', '干辣椒': '个',
    '花生米': 'g', '紫菜': '把', '虾皮': 'g', '冬瓜': 'g', '香干': '块',
    '枸杞': 'g', '火腿': '片', '蒜苔': '把', '金针菇': '把', '粉丝': '把',
    '芦笋': '把', '秋葵': '根', '龙利鱼': 'g', '腊肠': '根', '南瓜': 'g',
    '牛奶': 'ml', '玉米': '根', '大米': 'g', '牛排': '块', '三文鱼': 'g',
    '金枪鱼': '罐', '小米': 'g', '海带': 'g', '藜麦': 'g', '鲫鱼': '条',
    '芝士': '片', '黄油': 'g',
    '椰奶': 'ml', '泡菜': 'g', '年糕': 'g', '墨西哥饼': '张', '米纸': '张',
    '柠檬': '个', '芒果': '个', '玉米片': '袋', '味噌': '盒', '冬阴功酱': '瓶'
  };

  RB.DEFAULT_QTY = {
    '鸡蛋': 3, '番茄': 2, '土豆': 2, '鸡胸肉': 200, '牛肉': 300, '牛腩': 500,
    '肥牛': 200, '猪肉末': 150, '里脊肉': 300, '排骨': 400, '鸡翅': 8,
    '鸡腿': 2, '鸡腿肉': 2, '虾仁': 200, '鲜虾': 300, '鲈鱼': 1, '豆腐': 1,
    '西兰花': 1, '洋葱': 1, '青椒': 2, '胡萝卜': 1, '黄瓜': 1, '生菜': 1,
    '包菜': 1, '娃娃菜': 1, '青菜': 300, '菠菜': 1, '香菇': 6, '木耳': 50,
    '山药': 1, '茄子': 1, '芹菜': 1, '小葱': 1, '蒜': 1, '姜': 1,
    '米饭': 1, '面条': 1, '吐司': 8, '面粉': 500, '燕麦': 100, '酸奶': 200,
    '香蕉': 2, '蓝莓': 1, '牛油果': 1, '小番茄': 1, '意面': 200, '可乐': 1,
    '咖喱块': 4, '韩式辣酱': 1, '干辣椒': 10, '花生米': 100, '紫菜': 1,
    '虾皮': 20, '冬瓜': 300, '香干': 3, '枸杞': 50, '火腿': 6,
    '蒜苔': 1, '金针菇': 1, '粉丝': 1, '芦笋': 1, '秋葵': 8, '龙利鱼': 200,
    '腊肠': 2, '南瓜': 300, '牛奶': 500, '玉米': 2, '大米': 500,
    '牛排': 2, '三文鱼': 300, '金枪鱼': 1, '小米': 500, '海带': 300,
    '藜麦': 300, '鲫鱼': 1, '芝士': 8, '黄油': 200,
    '椰奶': 400, '泡菜': 300, '年糕': 300, '墨西哥饼': 6, '米纸': 10,
    '柠檬': 2, '芒果': 2, '玉米片': 1, '味噌': 1, '冬阴功酱': 1
  };

  RB.UNIT_OPTIONS = [
    ['个', '个'], ['颗', '颗'], ['根', '根'], ['把', '把'], ['盒', '盒'],
    ['袋', '袋'], ['瓶', '瓶'], ['块', '块'], ['片', '片'], ['条', '条'], ['张', '张'],
    ['碗', '碗'], ['罐', '罐'], ['朵', '朵'], ['瓣', '瓣'], ['份', '份'],
    ['g', '克 (g)'], ['ml', '毫升 (ml)']
  ];

  RB.CAL_TARGETS = {
    any: { label: '不限', min: 0, max: 9999, desc: '都可以' },
    light: { label: '轻卡', min: 0, max: 450, desc: '≤450 kcal / 份' },
    balance: { label: '均衡', min: 450, max: 650, desc: '450–650 kcal / 份' },
    hearty: { label: '满足', min: 650, max: 1200, desc: '>650 kcal / 份' }
  };

  RB.TASTES = ['不限', '清淡', '咸鲜', '香辣', '酸甜'];
  RB.CROWDS = ['不限', '一人食', '两人', '家庭', '儿童', '长辈', '健身'];
  RB.AVOIDS = ['辣', '香菜', '海鲜', '牛肉', '猪肉', '鸡蛋', '乳制品', '花生', '麸质'];

  RB.TASTE_NEAR = {
    '香辣': ['酸辣'],
    '酸辣': ['香辣', '酸甜'],
    '酸甜': ['酸辣'],
    '清淡': ['咸鲜'],
    '咸鲜': ['清淡']
  };
})(typeof window !== 'undefined' ? window : globalThis);
