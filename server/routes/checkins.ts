import { Router, Request, Response } from 'express';
import { supabase } from '../supabaseClient.js';

const router = Router();

const CURRENT_USER_ID_HEADER = 'x-user-id';

// POST /api/checkins - 签到
router.post('/', async (req: Request, res: Response) => {
    try {
        let userId = req.headers[CURRENT_USER_ID_HEADER] as string;
        if (!userId) {
            const { data: defaultUser } = await supabase
                .from('users')
                .select('id')
                .limit(1)
                .single();
            userId = defaultUser?.id;
        }

        if (!userId) {
            res.status(401).json({ error: '用户未登录' });
            return;
        }

        const { mountain_id } = req.body;
        if (!mountain_id) {
            res.status(400).json({ error: '缺少 mountain_id' });
            return;
        }

        const { data, error } = await supabase
            .from('checkins')
            .upsert({ user_id: userId, mountain_id }, { onConflict: 'user_id,mountain_id' })
            .select()
            .single();

        if (error) throw error;
        res.json(data);
    } catch (err: any) {
        console.error('签到失败:', err.message);
        res.status(500).json({ error: '签到失败' });
    }
});

// GET /api/checkins/me - 获取当前用户的所有签到记录
router.get('/me', async (req: Request, res: Response) => {
    try {
        let userId = req.headers[CURRENT_USER_ID_HEADER] as string;
        if (!userId) {
            const { data: defaultUser } = await supabase
                .from('users')
                .select('id')
                .limit(1)
                .single();
            userId = defaultUser?.id;
        }

        if (!userId) {
            res.json([]);
            return;
        }

        const { data, error } = await supabase
            .from('checkins')
            .select('*, mountains(name, altitude, province)')
            .eq('user_id', userId)
            .order('checked_at', { ascending: false });

        if (error) throw error;
        res.json(data || []);
    } catch (err: any) {
        console.error('获取签到记录失败:', err.message);
        res.status(500).json({ error: '获取签到记录失败' });
    }
});

export default router;
