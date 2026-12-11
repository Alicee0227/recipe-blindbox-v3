# 菜谱盲盒 v3.0 · Vercel 部署说明

> 目标：把 `v3/` 变成一个公开链接，面试官可以直接打开；DeepSeek Key 只放在 Vercel 的服务端环境变量里，不会出现在网页源码中。

---

## 0. 你需要准备的两个账号

### DeepSeek（真实大模型）

1. 打开 <https://platform.deepseek.com/>，注册并完成登录。
2. 充值少量金额（¥10–20 足够面试使用；用量很小）。
3. 进入「API Keys」→ 创建一个 Key（通常以 `sk-` 开头）。
4. **不要把 Key 发到聊天里，也不要写进 GitHub 文件。** 下一步会填到 Vercel 的环境变量。

### Vercel（公网部署）

1. 打开 <https://vercel.com/>，用 GitHub / Google / 邮箱注册。
2. 完成邮箱验证。
3. 如果使用「GitHub 导入」方式，还需要一个 GitHub 账号（免费）。

---

## 方式 A：GitHub + Vercel（最直观，推荐给非开发者）

### 1. 把 `v3/` 上传到 GitHub

1. 登录 GitHub，点右上角 `+` → **New repository**。
2. 名字填 `recipe-blindbox-v3`，Private / Public 都可以，点 **Create repository**。
3. 在空仓库页面点 **uploading an existing file**。
4. 把 `v3/` **里面的内容**拖进去（不是把 `v3` 文件夹整个套一层）：
   - `index.html`
   - `styles.css`
   - `data.js`
   - `engine.js`
   - `app.js`
   - `package.json`
   - `api/` 文件夹（里面是 `parse.js`、`explain.js`）
5. 点 **Commit changes**。

> 上传后，仓库根目录应该能直接看到 `index.html` 和 `api/`。如果看到的是 `v3/index.html`，说明多套了一层，Vercel 会找不到入口。

### 2. 在 Vercel 导入

1. 登录 Vercel，点 **Add New… → Project**。
2. 选择刚创建的 GitHub 仓库，点 **Import**。
3. 配置：
   - **Framework Preset**：Other
   - **Root Directory**：`./`
   - **Build Command**：留空
   - **Output Directory**：留空
4. 点 **Deploy**，等待 1–2 分钟。
5. 得到类似 `https://recipe-blindbox-v3.vercel.app` 的地址。

### 3. 填 DeepSeek Key

1. 进入 Vercel 项目 → **Settings → Environment Variables**。
2. Name 填 `DEEPSEEK_API_KEY`。
3. Value 粘贴你的 DeepSeek Key。
4. 勾选 Production / Preview / Development（至少 Production）。
5. 保存后，回到 **Deployments**，点最新一条右侧 `…` → **Redeploy**。
6. 打开公网链接，在「一句话」里输入：`4个人晚餐，想吃炒菜和汤，3道菜`，点「AI 识别」；右上角应变成 **AI 已连接**。

---

## 方式 B：Vercel CLI（如果你愿意用终端）

在 `v3/` 目录下：

```bash
cd v3
npx vercel login
npx vercel --prod
```

首次会提示创建项目；部署完成后，在 Vercel 网页端加环境变量 `DEEPSEEK_API_KEY`，再执行一次 `npx vercel --prod`。

---

## 没有 Key / Vercel 打不开时

- v3 页面会自动回退到**本地规则**：多菜组合、人数份量、合并购物清单仍然可用，只是没有 DeepSeek 的自然语言解析和解释。
- 如果 Vercel 在国内访问不稳定，可以先用 **Netlify Drop** 上传 `v3/` 做静态应急（AI 会回退本地规则）；等 Vercel 正常后再切回来。
- `versions/v3.html` 是冻结的单文件快照，也可以直接打开用于存档演示（同样回退本地规则）。

---

## 成本与安全

- 当前前端有**每浏览器每天 20 次**的 AI 调用上限，防止误点；但这不是服务端限流，公开链接被大量转发仍可能产生费用。
- 建议在 DeepSeek 后台设置余额上限，并定期看用量。
- Key 只存在 Vercel 环境变量；不要提交 `.env`、不要发聊天、不要写进 `data.js` / `app.js`。
- Vercel 免费额度对面试演示足够；国内访问速度可能偶尔慢，重要面试建议提前 10 分钟打开一次。

---

## 部署后自检清单

- [ ] 首页能打开，右上角显示版本 v3.0
- [ ] 选「晚餐 / 4 人 / 3 道 / 中式炒菜 + 汤」→ 能出 3 道菜
- [ ] 单道「换一个」只换同类（素菜位还是素菜）
- [ ] 「换一桌」能重新搭配
- [ ] 「把缺口加入购物清单」能打开清单
- [ ] 输入一句话 → 右上角「AI 已连接」
- [ ] 手机打开，页面没有横向滚动
- [ ] 断网/删掉 Key 后，页面仍能出菜（本地规则）
