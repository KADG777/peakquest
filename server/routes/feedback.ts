import { Router, Request, Response } from 'express';
import { supabase } from '../supabaseClient.js';

const router = Router();

const CURRENT_USER_ID_HEADER = 'x-user-id';

// POST /api/feedback - 提交反馈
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

        const { content } = req.body;
        if (!content) {
            res.status(400).json({ error: '反馈内容不能为空' });
            return;
        }

        const { data, error } = await supabase
            .from('feedback')
            .insert({ user_id: userId, content })
            .select()
            .single();

        if (error) throw error;
        res.json(data);
    } catch (err: any) {
        console.error('提交反馈失败:', err.message);
        res.status(500).json({ error: '提交反馈失败' });
    }
});

export default router;
