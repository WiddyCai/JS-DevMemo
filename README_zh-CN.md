# 🧠 JS-DevMemo

[**🇨🇳 简体中文**](./README_zh-CN.md) | [**🇬🇧 English**](./README.md)

**JS-DevMemo** (Developer Memory) 是一个基于 `js-challenges` 改造的本地前端学习项目。它将**知识图谱**与**间隔重复（Spaced Repetition）记忆卡片**完美结合，帮助你更高效地掌握 JavaScript 与前端核心概念。

## ✨ 核心特性

* **🗺️ 知识图谱:** 引入 `markmap` 将题库渲染为直观的思维导图，帮你建立系统化的前端知识网络。
* **🧠 智能刷题模式:** 采用加权随机算法的记忆卡片系统。通过给卡片打上【没记住】、【模糊】、【记住】的标签，系统会自动调整该题目的出现概率，精准攻克薄弱点。
* **📂 自动化题库生成:** 内置 Node.js 脚本，自动扫描解析项目目录下的 `README.md` 与答案代码，一键生成结构化题库。
* **💾 本地进度持久化:** 搭建轻量级本地 Node.js 服务，学习进度与权重数据实时保存在本地文件中，刷新网页绝不丢失。

## 🛠️ 技术栈

* **前端框架:** Vue 3, markmap-lib, markmap-view
* **本地服务:** Node.js, Express
* **数据处理:** 正则表达式匹配, Node 文件系统 (fs)

## 🚀 快速启动

### 1. 安装依赖
在项目根目录下运行以下命令安装 Node.js 服务端依赖：
```bash
npm install express cors
```
*（注：如果你的前端是一个独立的 Vue 工程，请同时在前端目录下执行 `npm install`）*

### 2. 生成题库数据
运行数据提取脚本，自动生成 `data.json`：
```bash
node generate-data.js
```

### 3. 启动本地服务
启动负责记录学习进度和分发数据的后台服务（默认运行在 `localhost:3000`）：
```bash
node server.js
```

### 4. 启动前端页面
启动你的 Vue 前端项目：
```bash
npm run dev
```
在浏览器中打开本地地址，开启你的全栈记忆之旅！

## 🤝 致谢

本项目的题目来源与基础灵感得益于优秀的开源项目 [js-challenges](https://github.com/sunny-117/js-challenges)。感谢原作者提供的高质量 JavaScript 挑战题与参考代码。

## 📄 开源协议

MIT License