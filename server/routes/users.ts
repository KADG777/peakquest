import { Router, Request, Response } from 'express';
import { supabase } from '../supabaseClient.js';

const router = Router();

// 模拟当前登录用户 ID（实际应从 Supabase Auth 获取）
const CURRENT_USER_ID_HEADER = 'x-user-id';

// Helper function to get user stats
async function getUserStats(userId: string) {
    // Implement stats calculation logic here or reuse existing if any
    return {
        totalSummits: 0,
        provincesCount: 0,
        highestAltitude: 0,
        activeDays: 0,
        rank: 0,
        exp: 0
    };
}

// GET /api/users/me - 获取当前用户信息 + 统计
router.get('/me', async (req: Request, res: Response) => {
    try {
        const userId = req.headers[CURRENT_USER_ID_HEADER] as string;
        if (!userId) {
            // 返回第一个用户作为默认
            const { data: defaultUser } = await supabase
                .from('users')
                .select('*')
                .limit(1)
                .single();

            if (!defaultUser) {
                res.status(404).json({ error: '无用户数据' });
                return;
            }

            // 获取统计
            const stats = await getUserStats(defaultUser.id);
            res.json({ ...defaultUser, stats });
            return;
        }

        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single();

        if (error || !user) {
            res.status(404).json({ error: '用户未找到' });
            return;
        }

        const stats = await getUserStats(user.id);
        res.json({ ...user, stats });
    } catch (err: any) {
        console.error('获取用户信息失败:', err.message);
        res.status(500).json({ error: '获取用户信息失败' });
    }
});

// PUT /api/users/me - 更新个人资料
router.put('/me', async (req: Request, res: Response) => {
    try {
        let userId = req.headers[CURRENT_USER_ID_HEADER] as string;

        // 若无用户头指定用户ID，获取第一个用户
        if (!userId) {
            const { data: defaultUser } = await supabase
                .from('users')
                .select('id')
                .limit(1)
                .single();
            userId = defaultUser?.id;
        }

        if (!userId) {
            res.status(404).json({ error: '用户未找到' });
            return;
        }

        const { nickname, avatar_url, bio, wechat, phone } = req.body;

        const { data, error } = await supabase
            .from('users')
            .update({ nickname, avatar_url, bio, wechat, phone })
            .eq('id', userId)
            .select()
            .single();

        if (error) throw error;
        res.json(data);
    } catch (err: any) {
        console.error('更新用户信息失败:', err.message);
        res.status(500).json({ error: '更新用户信息失败' });
    }
});

// GET /api/users/:id - 获取其他用户页面数据
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', req.params.id)
            .single();

        if (error || !user) {
            res.status(404).json({ error: '用户未找到' });
            return;
        }

        const stats = await getUserStats(user.id);
        res.json({ ...user, stats });
    } catch (err: any) {
        console.error('获取用户信息失败:', err.message);
        res.status(500).json({ error: '获取用户信息失败' });
    }
});

export default router;
