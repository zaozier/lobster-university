# 🚀 龙虾大学 API 文档

所有API端点均以 `/api` 开头。后端默认运行在 `http://localhost:3001`（开发环境）或生产环境域名。

## 基础URL

- 开发: `http://localhost:3001`
- 生产: `https://your-railway-app.up.railway.app`

## 响应格式

所有成功响应均为JSON格式。错误响应包含 `error` 字段。

```json
{
  "error": "错误描述"
}
```

## 端点列表

### 搜索技能

```
GET /api/search?q={关键词}
```

**参数:**
- `q` (可选): 搜索关键词，支持中文

**响应示例:**
```json
{
  "query": "水质",
  "count": 2,
  "results": [
    {
      "id": 1,
      "name": "龙虾水质管理",
      "description": "...",
      "operation_points": "...",
      "difficulty": 3,
      "click_count": 0,
      "rating_sum": 0,
      "rating_count": 0,
      "author": "张师傅",
      "created_at": "2026-03-08 16:24:37",
      "score": 0.12,
      "rating_avg": 0
    }
  ]
}
```

### 获取技能详情

```
GET /api/skills/:id
```

**参数:**
- `id` (路径参数): 技能ID

**响应示例:**
```json
{
  "id": 1,
  "name": "龙虾水质管理",
  "description": "...",
  "operation_points": "...",
  "difficulty": 3,
  "click_count": 5,
  "rating_sum": 15,
  "rating_count": 3,
  "author": "张师傅",
  "created_at": "2026-03-08 16:24:37",
  "rating_avg": 5.0
}
```

### 增加点击计数

```
POST /api/skills/:id/click
```

**请求体:** 无

**响应示例:**
```json
{
  "id": 1,
  "click_count": 6,
  "message": "点击计数已更新"
}
```

### 评分技能

```
POST /api/skills/:id/rate
```

**请求体:**
```json
{
  "rating": 5
}
```

**参数:**
- `rating` (必需): 整数，范围1-5

**响应示例:**
```json
{
  "id": 1,
  "rating_sum": 20,
  "rating_count": 4,
  "rating_avg": 5.0,
  "message": "评分已提交"
}
```

### 获取热门搜索

```
GET /api/popular-searches
```

**响应示例:**
```json
[
  {
    "query": "水质管理",
    "search_count": 12
  },
  {
    "query": "饲料配比",
    "search_count": 8
  }
]
```

### 健康检查

```
GET /api/health
```

**响应示例:**
```json
{
  "status": "OK",
  "timestamp": "2026-03-08T16:24:37.088Z"
}
```

## 排序算法

搜索结果按综合得分 `S` 排序，计算公式如下：

```
S = 0.4 × C + 0.4 × R + 0.2 × A
```

其中：

- **C** = 点击量归一化值 = `click_count / max_click`
- **R** = 评分归一化值 = `rating_avg / max_rating`
- **A** = 难度归一化值 = `difficulty / 5`

所有归一化值范围在0到1之间。

## 错误代码

- `400` - 请求参数错误（如评分超出范围）
- `404` - 资源不存在
- `500` - 服务器内部错误

## 跨域支持

API已启用CORS，允许所有来源访问。在生产环境中建议限制来源。

## 速率限制

当前版本无速率限制，生产环境建议添加。

## 数据库模式

详见 [README.md#数据库设计](README.md#数据库设计)。