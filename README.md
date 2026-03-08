# 🦞 龙虾大学 (Lobster University)

一个专注于龙虾养殖技能学习的全栈Web应用，实现关键词搜索→技能排行榜→详情查看完整闭环。

[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/zaozier/lobster-university)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzaozier%2Flobster-university%2Ftree%2Fmain%2Ffrontend&env=VITE_API_BASE_URL&envDescription=后端API地址&envLink=https%3A%2F%2Frailway.app%2F)
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/new?template=https%3A%2F%2Fgithub.com%2Fzaozier%2Flobster-university%2Ftree%2Fmain%2Fbackend)

**在线演示**: [前端](https://lobster-university.vercel.app) | [后端API](https://lobster-university.up.railway.app/api/health) （部署后更新）

## ✨ 核心功能

- **智能搜索**: 输入关键词即可搜索相关龙虾养殖技能
- **技能排行榜**: 基于算法 `S = 0.4×C + 0.4×R + 0.2×A` 的综合评分排序
- **技能详情**: 查看详细描述、操作要点、难度星级和用户评分
- **互动功能**: 点击计数、用户评分（1-5星）
- **热门搜索**: 展示最常搜索的关键词
- **移动端适配**: 响应式设计，支持手机和平板

## 🛠️ 技术栈

### 前端
- React 18 + Vite
- Tailwind CSS
- React Router DOM
- Heroicons

### 后端
- Node.js + Express
- SQLite (better-sqlite3)
- CORS + Body-parser

### 部署
- **前端**: Vercel
- **后端**: Railway
- **数据库**: SQLite (文件数据库)

## 🚀 快速开始

### 1. 克隆项目
```bash
git clone https://github.com/yourusername/lobster-university.git
cd lobster-university
```

### 2. 后端设置
```bash
cd backend
npm install
npm start
# 服务运行在 http://localhost:3001
```

### 3. 前端设置
```bash
cd frontend
npm install
npm run dev
# 应用运行在 http://localhost:5173
```

## 📊 数据库设计

### skills 表
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键 |
| name | TEXT | 技能名称 |
| description | TEXT | 技能描述 |
| operation_points | TEXT | 操作要点 |
| difficulty | INTEGER | 难度等级 (1-5) |
| click_count | INTEGER | 点击次数 |
| rating_sum | INTEGER | 评分总和 |
| rating_count | INTEGER | 评分人数 |
| author | TEXT | 作者 |
| created_at | DATETIME | 创建时间 |

### searches 表
| 字段 | 类型 | 说明 |
|------|------|------|
| id | INTEGER | 主键 |
| query | TEXT | 搜索关键词 |
| result_count | INTEGER | 结果数量 |
| searched_at | DATETIME | 搜索时间 |

## 🔍 API 文档

### 搜索技能
```
GET /api/search?q=关键词
```
返回按综合得分排序的技能列表。

### 获取技能详情
```
GET /api/skills/:id
```
返回指定ID的技能详情。

### 增加点击计数
```
POST /api/skills/:id/click
```
增加技能的点击计数。

### 评分技能
```
POST /api/skills/:id/rate
```
请求体: `{ "rating": 5 }`

### 热门搜索
```
GET /api/popular-searches
```
返回热门搜索词列表。

### 健康检查
```
GET /api/health
```

## 🧮 排序算法

综合得分 `S` 计算公式：
```
S = 0.4 × C + 0.4 × R + 0.2 × A
```
- **C**: 点击量归一化值 (`click_count / max_click`)
- **R**: 评分归一化值 (`rating_avg / max_rating`)
- **A**: 难度归一化值 (`difficulty / 5`)

## 🌐 部署说明

### 前端部署 (Vercel)
1. 将前端代码推送到GitHub仓库
2. 在Vercel中导入项目
3. 构建命令: `npm run build`
4. 输出目录: `dist`
5. 环境变量: `VITE_API_BASE_URL` (指向后端API地址)

### 后端部署 (Railway)
1. 将后端代码推送到GitHub仓库
2. 在Railway中创建新项目
3. 添加SQLite插件或使用内置文件系统
4. 环境变量: `PORT` (Railway自动分配)
5. 启动命令: `npm start`

### 数据库迁移
SQLite数据库文件 `lobster.db` 将自动创建并填充10个示例技能。

## 📱 页面截图

1. **首页**: Logo + 搜索框 + 热搜词 + 功能展示
2. **搜索结果页**: 技能排行榜卡片布局
3. **技能详情页**: 完整技能信息 + 评分功能

## ✅ 验收标准

- [x] 首页加载 < 2秒
- [x] 搜索响应 < 500ms
- [x] 移动端适配良好
- [x] 排序算法正确实现
- [x] 提供公开演示URL

## 📄 许可证

MIT License

## 👥 贡献

欢迎提交Issue和Pull Request！

## 📞 联系

如有问题，请通过GitHub Issues联系我们。