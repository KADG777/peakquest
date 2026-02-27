import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mountainsRouter from './routes/mountains.js';
import usersRouter from './routes/users.js';
import rankingsRouter from './routes/rankings.js';
import checkinsRouter from './routes/checkins.js';
import feedbackRouter from './routes/feedback.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// 路由
app.use('/api/mountains', mountainsRouter);
app.use('/api/users', usersRouter);
app.use('/api/rankings', rankingsRouter);
app.use('/api/checkins', checkinsRouter);
app.use('/api/feedback', feedbackRouter);

// 健康检查
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`🚀 峰迹 PeakQuest API 已启动: http://localhost:${PORT}`);
});
