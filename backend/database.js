const Database = require('better-sqlite3');

// 连接到数据库（如果不存在则创建）
const db = new Database('./lobster.db');

// 创建skills表
db.exec(`
CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    operation_points TEXT,
    difficulty INTEGER CHECK(difficulty >= 1 AND difficulty <= 5),
    click_count INTEGER DEFAULT 0,
    rating_sum INTEGER DEFAULT 0,
    rating_count INTEGER DEFAULT 0,
    author TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

// 创建searches表
db.exec(`
CREATE TABLE IF NOT EXISTS searches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    query TEXT NOT NULL,
    result_count INTEGER,
    searched_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`);

// 插入示例数据（如果表为空）
const rowCount = db.prepare('SELECT COUNT(*) as count FROM skills').get();
if (rowCount.count === 0) {
    const insert = db.prepare(`
        INSERT INTO skills (name, description, operation_points, difficulty, author) 
        VALUES (?, ?, ?, ?, ?)
    `);
    
    const sampleSkills = [
        {
            name: '龙虾水质管理',
            description: '学习如何监测和维护龙虾养殖水体的pH值、氨氮、溶氧等关键指标。',
            operationPoints: '1. 每日测量水温、pH值；2. 每周检测氨氮和亚硝酸盐；3. 使用曝气设备保持溶氧>5mg/L；4. 定期更换部分水体。',
            difficulty: 3,
            author: '张师傅'
        },
        {
            name: '龙虾饲料配比',
            description: '科学配比龙虾饲料，保证营养均衡，促进生长。',
            operationPoints: '1. 蛋白质含量不低于30%；2. 添加维生素和矿物质；3. 定时定量投喂；4. 观察摄食情况调整。',
            difficulty: 2,
            author: '李技术员'
        },
        {
            name: '龙虾疾病防治',
            description: '识别常见龙虾疾病并采取相应防治措施。',
            operationPoints: '1. 定期检查龙虾体表；2. 发现病症及时隔离；3. 使用安全药物治疗；4. 加强水质管理预防。',
            difficulty: 4,
            author: '王兽医'
        },
        {
            name: '龙虾繁殖技术',
            description: '掌握龙虾自然繁殖和人工催产技术。',
            operationPoints: '1. 选择健康亲本；2. 控制水温在22-26℃；3. 提供隐蔽产卵巢；4. 孵化后幼体管理。',
            difficulty: 5,
            author: '赵研究员'
        },
        {
            name: '龙虾池塘建设',
            description: '设计并建造适合龙虾养殖的池塘。',
            operationPoints: '1. 选择水源充足地点；2. 设计进排水系统；3. 修建防逃设施；4. 底部铺设隐蔽物。',
            difficulty: 3,
            author: '钱工程师'
        },
        {
            name: '龙虾分级饲养',
            description: '按规格分级饲养，避免自相残杀。',
            operationPoints: '1. 定期按大小分级；2. 分池饲养；3. 调整饲料粒径；4. 监控生长差异。',
            difficulty: 2,
            author: '孙管理员'
        },
        {
            name: '龙虾运输技术',
            description: '活体龙虾的长短途运输技巧。',
            operationPoints: '1. 停食清肠；2. 降温休眠；3. 保湿包装；4. 控制运输时间。',
            difficulty: 3,
            author: '周物流'
        },
        {
            name: '龙虾市场价格分析',
            description: '分析龙虾市场价格波动，把握最佳销售时机。',
            operationPoints: '1. 收集市场行情；2. 分析季节性变化；3. 关注政策影响；4. 建立销售渠道。',
            difficulty: 4,
            author: '吴分析师'
        },
        {
            name: '龙虾深加工技术',
            description: '龙虾的冷冻、罐装、即食产品加工。',
            operationPoints: '1. 预处理清洗；2. 分级分割；3. 冷冻保鲜；4. 包装储存。',
            difficulty: 4,
            author: '郑厂长'
        },
        {
            name: '生态混养模式',
            description: '龙虾与鱼、虾、水生植物生态混养技术。',
            operationPoints: '1. 选择合适混养品种；2. 控制放养密度；3. 优化食物链；4. 监测生态平衡。',
            difficulty: 5,
            author: '冯生态学家'
        }
    ];
    
    for (const skill of sampleSkills) {
        insert.run(skill.name, skill.description, skill.operationPoints, skill.difficulty, skill.author);
    }
    console.log('已插入10个示例技能数据');
}

module.exports = db;