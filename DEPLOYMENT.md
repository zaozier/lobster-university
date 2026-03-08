# 🚀 部署指南

本指南将帮助您将龙虾大学应用部署到生产环境。我们使用 **Vercel** 部署前端，**Railway** 部署后端和数据库。

## 前置要求

- GitHub 账户
- Vercel 账户（可使用 GitHub 登录）
- Railway 账户（可使用 GitHub 登录）

## 1. 前端部署 (Vercel)

### 方式一：一键部署（推荐）

点击下方按钮，按照指引完成部署：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzaozier%2Flobster-university%2Ftree%2Fmain%2Ffrontend&env=VITE_API_BASE_URL&envDescription=后端API地址&envLink=https%3A%2F%2Frailway.app%2F)

部署时需要设置环境变量：
- `VITE_API_BASE_URL`: 后端API地址（部署后端后获取）

### 方式二：手动部署

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 "Add New" → "Project"
3. 导入 `lobster-university/frontend` 仓库
4. 配置项目：
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. 添加环境变量：
   - `VITE_API_BASE_URL`: 后端API地址（如 `https://your-app.up.railway.app`）
6. 点击 "Deploy"

## 2. 后端部署 (Railway)

### 方式一：一键部署

点击下方按钮，按照指引完成部署：

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/new?template=https%3A%2F%2Fgithub.com%2Fzaozier%2Flobster-university%2Ftree%2Fmain%2Fbackend)

### 方式二：手动部署

1. 访问 [Railway Dashboard](https://railway.app/dashboard)
2. 点击 "New Project" → "Deploy from GitHub repo"
3. 选择 `lobster-university/backend` 仓库
4. Railway 会自动检测并部署
5. 部署完成后，获取生成的服务域名（如 `https://your-app.up.railway.app`）

### 环境变量

Railway 会自动设置 `PORT` 环境变量。无需其他配置。

## 3. 连接前后端

1. 部署后端后，获取服务域名（如 `https://your-app.up.railway.app`）
2. 在 Vercel 项目设置中，更新 `VITE_API_BASE_URL` 为该域名
3. 重新部署前端或等待自动部署

## 4. 验证部署

### 后端健康检查
访问 `https://your-app.up.railway.app/api/health`，应返回：
```json
{"status":"OK","timestamp":"..."}
```

### 前端访问
访问 Vercel 提供的域名（如 `https://lobster-university.vercel.app`），应显示应用首页。

### 完整功能测试
1. 在搜索框中输入关键词（如"水质"）
2. 查看搜索结果列表
3. 点击某个技能查看详情
4. 为技能评分（1-5星）
5. 验证点击计数增加

## 5. 自定义域名（可选）

### Vercel 自定义域名
1. 在 Vercel 项目设置中，选择 "Domains"
2. 添加您的域名，按照指引配置 DNS

### Railway 自定义域名
1. 在 Railway 项目设置中，选择 "Custom Domains"
2. 添加域名，配置 CNAME 记录

## 6. 监控与日志

### Vercel 监控
- 访问 Vercel Dashboard → "Analytics" 查看访问统计
- "Functions" 查看 Serverless 函数性能

### Railway 监控
- 访问 Railway Dashboard → "Metrics" 查看资源使用
- "Logs" 查看实时日志

## 7. 故障排除

### 前端无法连接后端
- 检查 `VITE_API_BASE_URL` 是否正确
- 检查后端是否正常运行
- 检查 CORS 配置（后端已启用 CORS）

### 数据库问题
- SQLite 数据库文件会自动创建
- Railway 的持久化存储会保留数据
- 如需重置数据库，重启服务即可

### 性能优化
- 首页加载 < 2秒：Vercel 边缘网络确保快速加载
- 搜索响应 < 500ms：Railway 低延迟基础设施

## 8. 更新应用

### 前端更新
推送代码到 `main` 分支，Vercel 会自动重新部署。

### 后端更新
推送代码到 `main` 分支，Railway 会自动重新部署。

## 9. 备份与恢复

### 数据库备份
SQLite 数据库文件位于 `lobster.db`，可通过 Railway 的文件系统访问或使用 `railway logs` 导出。

### 完整备份
建议定期备份整个 GitHub 仓库。

## 支持与帮助

- GitHub Issues: [问题反馈](https://github.com/zaozier/lobster-university/issues)
- Vercel 文档: [https://vercel.com/docs](https://vercel.com/docs)
- Railway 文档: [https://docs.railway.app](https://docs.railway.app)