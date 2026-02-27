import { Router, Request, Response } from 'express';
import { supabase } from '../supabaseClient.js';

const router = Router();

// GET /api/rankings - 排行榜
router.get('/', async (_req: Request, res: Response) => {
    try {
        // 获取所有用户（仅示例，实际应分页）
        const { data: users, error: usersError } = await supabase
            .from('users')
            .select('*');

        if (usersError) throw usersError;

        // 获取所有签到记录（含山峰信息）
        const { data: allCheckins, error: checkinsError } = await supabase
            .from('checkins')
            .select('user_id, mountains(altitude)');

        if (checkinsError) throw checkinsError;

        // 计算每个用户的总海拔
        const rankings = (users || []).map(user => {
            const userCheckins = (allCheckins || []).filter((c: any) => c.user_id === user.id);
            const summitCount = userCheckins.length;
            let totalAltitude = 0;
            userCheckins.forEach((c: any) => {
                if (c.mountains) totalAltitude += c.mountains.altitude || 0;
            });

            return {
                id: user.id,
                nickname: user.nickname,
                avatar_url: user.avatar_url,
                bio: user.bio,
                wechat: user.wechat,
                phone: user.phone,
                totalAltitude,
                summitCount,
                rank: 0,
            };
        });

        // 按总海拔降序排序并生成排名
        rankings.sort((a, b) => b.totalAltitude - a.totalAltitude);
        rankings.forEach((r, i) => { r.rank = i + 1; });

        res.json(rankings);
    } catch (err: any) {
        console.error('获取排行榜失败:', err.message);
        res.status(500).json({ error: '获取排行榜失败' });
    }
});

export default router;
