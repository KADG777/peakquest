import { Router, Request, Response } from 'express';
import { supabase } from '../supabaseClient.js';

const router = Router();

// GET /api/mountains - 获取所有山峰（按海拔降序）
router.get('/', async (_req: Request, res: Response) => {
    try {
        const { data: mountains, error } = await supabase
            .from('mountains')
            .select('*, attractions(*)')
            .order('altitude', { ascending: false });

        if (error) throw error;
        res.json(mountains);
    } catch (err: any) {
        console.error('获取山峰列表失败:', err.message);
        res.status(500).json({ error: '获取山峰列表失败' });
    }
});

// GET /api/mountains/:id - 获取单个山峰详情
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { data, error } = await supabase
            .from('mountains')
            .select('*, attractions(*)')
            .eq('id', req.params.id)
            .single();

        if (error) throw error;
        if (!data) {
            res.status(404).json({ error: '山峰未找到' });
            return;
        }
        res.json(data);
    } catch (err: any) {
        console.error('获取山峰详情失败:', err.message);
        res.status(500).json({ error: '获取山峰详情失败' });
    }
});

// GET /api/mountains/:id/wiki - DeepSeek AI 生成 Wiki
router.get('/:id/wiki', async (req: Request, res: Response) => {
    try {
        const { data: mountain, error } = await supabase
            .from('mountains')
            .select('name')
            .eq('id', req.params.id)
            .single();

        if (error || !mountain) {
            res.status(404).json({ error: '山峰未找到' });
            return;
        }

        const apiKey = process.env.DEEPSEEK_API_KEY;
        if (!apiKey) {
            res.json({ wiki: '暂时无法获取相关信息（API Key 未配置）。' });
            return;
        }

        // DeepSeek API call (OpenAI compatible)
        const response = await fetch('https://api.deepseek.com/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    {
                        role: 'system',
                        content: '你是一名资深登山专家和历史学家。请用中文简洁总结该山峰的历史地位、人文趣事和景观特色。要求：文字优美，引人入胜，字数控制在200字以内。'
                    },
                    {
                        role: 'user',
                        content: `请介绍一下中国名山“${mountain.name}”。`
                    }
                ],
                stream: false
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('DeepSeek API Error:', response.status, errorText);
            throw new Error(`API Request Failed: ${response.status}`);
        }

        const data = await response.json();
        const wikiContent = data.choices?.[0]?.message?.content || '暂时无法获取相关信息。';

        res.json({ wiki: wikiContent });
    } catch (err: any) {
        console.error('AI Wiki 生成失败:', err.message);
        res.json({ wiki: 'AI 向导正在休息，请稍后再试。' });
    }
});

export default router;
