# 峰迹 (PeakQuest)

**探索山川，记录足迹，成就你的巅峰人生。**

PeakQuest 是一款专为登山爱好者打造的全栈应用。它不仅是你的数字登山护照，更是你的智能向导。在这里，你可以探索中国名山大川，点亮你的征服版图，获取 AI 生成的深度人文百科，并与全国的登山者一较高下。

## ✨ 核心功能

*   **🗺️ 探索名山**: 沉浸式地图浏览，覆盖中国 50+ 座著名山峰（五岳、佛教名山、雪山等）。
*   **🏅 巅峰签到**: 基于 GPS 定位的智能打卡系统。只有当你真正站在山脚或山顶（500米范围内）时，才能点亮专属徽章。
*   **🤖 AI 历史向导**: 集成 DeepSeek AI，为每一座山峰实时生成文采斐然的历史典故与景观介绍。
*   **🏆 排行榜**: 实时更新的登山成就榜单，展示你的攀登高度与征服数量。
*   **🎨 印章收藏馆**: 精美的数字化徽章墙，记录你的每一次登顶荣耀。

---

## 🛠️ 技术栈

*   **前端**: React 19, Vite, TailwindCSS v4, TypeScript
*   **后端**: Node.js, Express, TypeScript
*   **数据库**: Supabase (PostgreSQL)
*   **AI 服务**: DeepSeek (兼容 OpenAI 格式)

---

## 🚀 快速开始

### 1. 环境准备

确保你的电脑已安装 [Node.js](https://nodejs.org/) (v18+)。

### 2. 安装依赖

在项目根目录下运行：

```bash
# 安装前端依赖
npm install

# 安装后端依赖
cd server
npm install
cd ..
```

### 3. 数据库初始化

本项目使用 Supabase。首次运行前，需要初始化数据库数据（山峰、用户、景点等）：

```bash
cd server
npm run seed
cd ..
```

### 4. 启动项目

#### 方式一：分别启动（推荐）

你需要打开两个终端窗口，分别启动后端和前端。

**终端 1：启动后端 (Server)**

⚠️ **注意**：为了安全起见，DeepSeek API 密钥不应存储在代码中。请在启动时通过环境变量传入。

**Windows (PowerShell):**
```powershell
# 将 sk-xxxx 替换为你的真实 DeepSeek API Key
$env:DEEPSEEK_API_KEY='sk-xxxxxxxxxxxxxxxxxxxxxxxx'; npm run dev
```

**Mac/Linux:**
```bash
DEEPSEEK_API_KEY='sk-xxxxxxxxxxxxxxxxxxxxxxxx' npm run dev
```

*后端服务将启动在 `http://localhost:3001`*

**终端 2：启动前端 (Client)**

```bash
npm run dev
```

*前端服务将启动在 `http://localhost:3000`*

#### 方式二：使用启动脚本 (Windows)

根目录下提供了 `start-dev.ps1` 脚本，但需注意手动配置 API Key 的部分可能需要调整。

---

## 🔑 API 密钥获取

本项目使用 **DeepSeek** 提供 AI 百科服务。
1.  访问 [DeepSeek 开放平台](https://platform.deepseek.com/)。
2.  注册/登录账号。
3.  创建新的 API Key。
4.  在启动后端服务时，按照上述“启动后端”的步骤传入 Key。

---

## 📂 项目结构

```
PeakQuest/
├── src/                # 前端源码
│   ├── components/     # React 组件 (地图、详情页、榜单等)
│   ├── services/       # API 请求封装
│   ├── App.tsx         # 主应用入口
│   └── index.css       # Tailwind 样式
├── server/             # 后端源码
│   ├── routes/         # API 路由 (mountains, users, checkins)
│   ├── index.ts        # 服务器入口
│   └── seed.ts         # 数据库种子脚本
└── ...
```

---

## 📄 版权说明 (License)

本项目采用 [MIT License](LICENSE) 开源协议。

Copyright (c) 2026 PeakQuest

欢迎个人学习使用，如需商业用途请联系作者。

## ❤️ 致谢

*   感谢 [Supabase](https://supabase.com/) 提供优秀的后端服务。
*   感谢 [DeepSeek](https://deepseek.com/) 提供强大的 AI 能力。
*   感谢 [TailwindCSS](https://tailwindcss.com/) 提供的原子化 CSS 方案。
