# 部署到 Gitee Pages 完整指南

本文档将指导你如何将这个父母资格测试网页部署到 Gitee Pages 上。

## 📋 前置准备

1. 注册并登录 [Gitee](https://gitee.com/) 账号
2. 本地安装 [Git](https://git-scm.com/downloads)
3. 本地安装 [Node.js](https://nodejs.org/)（版本 >= 16）

---

## 🚀 部署步骤

### 第一步：在 Gitee 创建仓库

1. 登录 Gitee，点击右上角 **「+」** → **「新建仓库」**
2. 填写仓库信息：
   - **仓库名称**：`parent-test`（或其他你喜欢的名称）
   - **路径**：会自动生成，记住这个路径（如 `your-username/parent-test`）
   - **是否开源**：选择 **「公开」**（Gitee Pages 免费版需要公开仓库）
   - 其他选项保持默认
3. 点击 **「创建」**

---

### 第二步：修改项目配置

由于 Gitee Pages 部署后的访问路径是 `https://你的用户名.gitee.io/仓库名/`，需要修改 Vite 配置。

#### 2.1 修改 `vite.config.ts`

打开项目根目录的 `vite.config.ts`，添加 `base` 配置：

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/parent-test/',  // 👈 改成你的仓库名称
})
```

> ⚠️ **注意**：`base` 的值必须以 `/` 开头和结尾，并且与你的 Gitee 仓库名称一致。

---

### 第三步：构建项目

在项目根目录打开终端，执行：

```bash
# 安装依赖（如果还没安装）
npm install

# 构建生产版本
npm run build
```

构建成功后，会生成 `dist` 文件夹，这就是要部署的内容。

---

### 第四步：初始化 Git 并推送代码

#### 方式一：推送整个项目（推荐）

```bash
# 1. 初始化 Git 仓库
git init

# 2. 添加所有文件
git add .

# 3. 提交代码
git commit -m "初始提交：父母资格测试网页"

# 4. 添加远程仓库（替换为你的仓库地址）
git remote add origin https://gitee.com/你的用户名/parent-test.git

# 5. 推送到 Gitee
git push -u origin master
```

#### 方式二：只推送 dist 文件夹

如果你只想部署构建后的文件：

```bash
# 进入 dist 目录
cd dist

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "部署父母资格测试网页"

# 添加远程仓库
git remote add origin https://gitee.com/你的用户名/parent-test.git

# 推送
git push -u origin master --force
```

---

### 第五步：开启 Gitee Pages 服务

1. 进入你的 Gitee 仓库页面
2. 点击顶部菜单 **「服务」** → **「Gitee Pages」**
3. 配置部署选项：
   - **部署分支**：选择 `master`
   - **部署目录**：
     - 如果推送了整个项目，填写 `dist`
     - 如果只推送了 dist 文件夹，留空即可
4. 点击 **「启动」** 按钮
5. 等待部署完成（通常需要 1-2 分钟）

---

### 第六步：访问你的网站

部署成功后，Gitee 会显示访问地址，格式为：

```
https://你的用户名.gitee.io/parent-test/
```

点击链接即可访问你的父母资格测试网页！🎉

---

## 🔄 更新部署

当你修改代码后，需要重新部署：

```bash
# 1. 重新构建
npm run build

# 2. 提交更改
git add .
git commit -m "更新：描述你的修改"

# 3. 推送到 Gitee
git push

# 4. 【重要】手动更新 Gitee Pages
#    进入 Gitee 仓库 → 服务 → Gitee Pages → 点击「更新」按钮
```

> ⚠️ **注意**：Gitee Pages 不会自动更新，每次推送后需要手动点击「更新」按钮！

---

## 🛠️ 常见问题

### Q1：页面显示 404

**可能原因**：
- `base` 配置不正确，检查 `vite.config.ts` 中的 `base` 是否与仓库名一致
- 部署目录配置错误

**解决方法**：
1. 确保 `vite.config.ts` 中 `base: '/你的仓库名/'`
2. 重新执行 `npm run build`
3. 推送并更新 Gitee Pages

### Q2：样式/图片加载失败

**原因**：资源路径问题

**解决方法**：确保 `base` 配置正确，所有资源都会自动加上正确的路径前缀

### Q3：Gitee Pages 服务选项找不到

**原因**：仓库可能设置为私有

**解决方法**：
1. 进入仓库设置
2. 将仓库设置为「公开」
3. 刷新页面，即可看到 Gitee Pages 选项

### Q4：手机访问有问题

**检查项**：
- 确保访问的是 HTTPS 地址
- 清除手机浏览器缓存后重试

---

## 📱 自定义域名（可选）

如果你有自己的域名，可以绑定自定义域名：

1. 在 Gitee Pages 设置中填写你的域名
2. 在你的域名 DNS 设置中添加 CNAME 记录，指向 `你的用户名.gitee.io`
3. 等待 DNS 生效（通常几分钟到几小时）

---

## 📝 项目文件说明

```
parent-test/
├── dist/                 # 构建输出目录（部署这个）
│   ├── index.html
│   └── assets/
├── src/                  # 源代码
│   ├── App.tsx          # 主应用组件
│   ├── components/      # 页面组件
│   └── data/            # 题目数据
├── index.html           # HTML 模板
├── vite.config.ts       # Vite 配置（需要修改 base）
├── package.json         # 项目依赖
└── DEPLOY_GITEE.md      # 本部署文档
```

---

## ✅ 部署检查清单

- [ ] Gitee 仓库已创建且为公开状态
- [ ] `vite.config.ts` 中 `base` 已设置为仓库名
- [ ] 执行了 `npm run build` 构建项目
- [ ] 代码已推送到 Gitee
- [ ] Gitee Pages 服务已启动
- [ ] 能够正常访问部署后的网址
- [ ] 手机端访问正常

---

## 🎉 完成！

恭喜你成功部署了父母资格测试网页！

如有问题，可以：
1. 检查浏览器控制台是否有报错
2. 确认 Gitee Pages 部署状态
3. 清除浏览器缓存后重试

祝你的项目顺利上线！🚀
