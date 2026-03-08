const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const port = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(bodyParser.json());

// 辅助函数：归一化
function normalize(value, max) {
    if (max === 0) return 0;
    return value / max;
}

// 搜索API
app.get('/api/search', (req, res) => {
    const query = req.query.q || '';
    
    // 记录搜索
    if (query.trim()) {
        const insertSearch = db.prepare('INSERT INTO searches (query, result_count) VALUES (?, ?)');
        // 结果数量稍后更新
        insertSearch.run(query, 0);
    }
    
    // 构建SQL查询
    let sql = `
        SELECT id, name, description, operation_points, difficulty, 
               click_count, rating_sum, rating_count, author, created_at
        FROM skills
    `;
    const params = [];
    
    if (query) {
        sql += ` WHERE name LIKE ? OR description LIKE ? OR operation_points LIKE ?`;
        const likeQuery = `%${query}%`;
        params.push(likeQuery, likeQuery, likeQuery);
    }
    
    const skills = db.prepare(sql).all(...params);
    
    // 计算每个技能的综合评分S
    // 找出最大值用于归一化
    const maxClick = Math.max(...skills.map(s => s.click_count), 1);
    const maxRating = Math.max(...skills.map(s => s.rating_count > 0 ? s.rating_sum / s.rating_count : 0), 1);
    const maxDifficulty = 5; // 难度范围1-5
    
    const skillsWithScore = skills.map(skill => {
        const clickCount = skill.click_count;
        const ratingAvg = skill.rating_count > 0 ? skill.rating_sum / skill.rating_count : 0;
        const difficulty = skill.difficulty;
        
        // 归一化
        const C = normalize(clickCount, maxClick);
        const R = normalize(ratingAvg, maxRating);
        const A = normalize(difficulty, maxDifficulty);
        
        // 算法 S = 0.4*C + 0.4*R + 0.2*A
        const score = 0.4 * C + 0.4 * R + 0.2 * A;
        
        return {
            ...skill,
            score: parseFloat(score.toFixed(4)),
            rating_avg: skill.rating_count > 0 ? parseFloat((skill.rating_sum / skill.rating_count).toFixed(2)) : 0
        };
    });
    
    // 按分数降序排序
    skillsWithScore.sort((a, b) => b.score - a.score);
    
    // 更新搜索结果数量
    if (query.trim()) {
        const updateSearch = db.prepare('UPDATE searches SET result_count = ? WHERE id = (SELECT MAX(id) FROM searches)');
        updateSearch.run(skillsWithScore.length);
    }
    
    res.json({
        query,
        count: skillsWithScore.length,
        results: skillsWithScore
    });
});

// 获取单个技能详情
app.get('/api/skills/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const skill = db.prepare(`
        SELECT id, name, description, operation_points, difficulty, 
               click_count, rating_sum, rating_count, author, created_at
        FROM skills 
        WHERE id = ?
    `).get(id);
    
    if (!skill) {
        return res.status(404).json({ error: '技能未找到' });
    }
    
    const ratingAvg = skill.rating_count > 0 ? skill.rating_sum / skill.rating_count : 0;
    
    res.json({
        ...skill,
        rating_avg: parseFloat(ratingAvg.toFixed(2))
    });
});

// 增加点击计数
app.post('/api/skills/:id/click', (req, res) => {
    const id = parseInt(req.params.id);
    
    const update = db.prepare('UPDATE skills SET click_count = click_count + 1 WHERE id = ?');
    const result = update.run(id);
    
    if (result.changes === 0) {
        return res.status(404).json({ error: '技能未找到' });
    }
    
    const skill = db.prepare('SELECT click_count FROM skills WHERE id = ?').get(id);
    
    res.json({
        id,
        click_count: skill.click_count,
        message: '点击计数已更新'
    });
});

// 评分技能
app.post('/api/skills/:id/rate', (req, res) => {
    const id = parseInt(req.params.id);
    const { rating } = req.body;
    
    if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: '评分必须在1-5之间' });
    }
    
    const skill = db.prepare('SELECT rating_sum, rating_count FROM skills WHERE id = ?').get(id);
    if (!skill) {
        return res.status(404).json({ error: '技能未找到' });
    }
    
    const newSum = skill.rating_sum + rating;
    const newCount = skill.rating_count + 1;
    
    const update = db.prepare('UPDATE skills SET rating_sum = ?, rating_count = ? WHERE id = ?');
    update.run(newSum, newCount, id);
    
    const updatedSkill = db.prepare('SELECT rating_sum, rating_count FROM skills WHERE id = ?').get(id);
    const newAvg = updatedSkill.rating_sum / updatedSkill.rating_count;
    
    res.json({
        id,
        rating_sum: updatedSkill.rating_sum,
        rating_count: updatedSkill.rating_count,
        rating_avg: parseFloat(newAvg.toFixed(2)),
        message: '评分已提交'
    });
});

// 获取热搜词
app.get('/api/popular-searches', (req, res) => {
    const popular = db.prepare(`
        SELECT query, COUNT(*) as search_count
        FROM searches 
        WHERE query != ''
        GROUP BY query
        ORDER BY search_count DESC
        LIMIT 10
    `).all();
    
    res.json(popular);
});

// 健康检查
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 启动服务器
app.listen(port, () => {
    console.log(`龙虾大学后端服务运行在 http://localhost:${port}`);
});