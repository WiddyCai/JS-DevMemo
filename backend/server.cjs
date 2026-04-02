// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors()); // 允许前端 Vue 跨域访问
app.use(express.json()); // 解析 JSON 请求体

const dataFile = path.join(__dirname, 'data.json');
const progressFile = path.join(__dirname, 'progress.json');

// API: 获取题库和当前进度
app.get('/api/cards', (req, res) => {
    // 读取我们刚才生成的题库
    const cards = JSON.parse(fs.readFileSync(dataFile, 'utf-8'));
    
    // 读取学习进度（如果存在）
    let progress = {};
    if (fs.existsSync(progressFile)) {
        progress = JSON.parse(fs.readFileSync(progressFile, 'utf-8'));
    }
    
    // 将题库和权重(进度)结合
    const mergedCards = cards.map(card => ({
        ...card,
        // 默认权重为 10，如果进度里有记录则用进度里的权重
        weight: progress[card.id] !== undefined ? progress[card.id] : 10
    }));
    
    res.json(mergedCards);
});

// API: 保存单张卡片的打标签进度
app.post('/api/progress', (req, res) => {
    const { id, weight } = req.body;
    
    let progress = {};
    if (fs.existsSync(progressFile)) {
        progress = JSON.parse(fs.readFileSync(progressFile, 'utf-8'));
    }
    
    // 更新该题目的权重
    progress[id] = weight;
    
    // 写回本地文件持久化
    fs.writeFileSync(progressFile, JSON.stringify(progress, null, 2));
    res.json({ success: true, message: "进度已保存" });
});

app.listen(3000, () => {
    console.log('🚀 本地学习服务已启动: http://localhost:3000');
});