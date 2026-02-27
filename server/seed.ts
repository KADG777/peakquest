import { supabase } from './supabaseClient.js';

// ========= 基础数据 =========

const MOUNTAINS = [
    { name: '黄山', english_name: 'Mount Huang', altitude: 1864, province: '安徽', lat: 30.13, lng: 118.15, image_url: 'https://picsum.photos/seed/huangshan/600/400', description: '天下第一奇山，以奇松、怪石、云海、温泉"四绝"著称。' },
    { name: '泰山', english_name: 'Mount Tai', altitude: 1545, province: '山东', lat: 36.25, lng: 117.10, image_url: 'https://picsum.photos/seed/taishan/600/400', description: '五岳之首，中华民族的象征。' },
    { name: '峨眉山', english_name: 'Mount Emei', altitude: 3099, province: '四川', lat: 29.53, lng: 103.33, image_url: 'https://picsum.photos/seed/emeishan/600/400', description: '中国佛教四大名山之一，普贤菩萨道场。' },
    { name: '华山', english_name: 'Mount Hua', altitude: 2154, province: '陕西', lat: 34.48, lng: 110.08, image_url: 'https://picsum.photos/seed/huashan/600/400', description: '西岳华山，以险峻称雄于世。' },
    { name: '恒山', english_name: 'Mount Heng (North)', altitude: 2016, province: '山西', lat: 39.66, lng: 113.71, image_url: 'https://picsum.photos/seed/hengshan_n/600/400', description: '北岳恒山，塞外第一名山。' },
    { name: '衡山', english_name: 'Mount Heng (South)', altitude: 1300, province: '湖南', lat: 27.24, lng: 112.72, image_url: 'https://picsum.photos/seed/hengshan_s/600/400', description: '南岳衡山，五岳独秀，以寿比南山著称。' },
    { name: '嵩山', english_name: 'Mount Song', altitude: 1491, province: '河南', lat: 34.49, lng: 112.94, image_url: 'https://picsum.photos/seed/songshan/600/400', description: '中岳嵩山，少林寺所在地。' },
    { name: '庐山', english_name: 'Mount Lu', altitude: 1474, province: '江西', lat: 29.56, lng: 115.98, image_url: 'https://picsum.photos/seed/lushan/600/400', description: '不识庐山真面目，只缘身在此山中。' },
    { name: '雁荡山', english_name: 'Mount Yandang', altitude: 1150, province: '浙江', lat: 28.37, lng: 121.05, image_url: 'https://picsum.photos/seed/yandang/600/400', description: '东南第一山。' },
    { name: '武夷山', english_name: 'Mount Wuyi', altitude: 2158, province: '福建', lat: 27.76, lng: 117.65, image_url: 'https://picsum.photos/seed/wuyi/600/400', description: '碧水丹山，乌龙茶故乡。' },
    { name: '普陀山', english_name: 'Mount Putuo', altitude: 286, province: '浙江', lat: 30.00, lng: 122.38, image_url: 'https://picsum.photos/seed/putuo/600/400', description: '海天佛国，观音道场。' },
    { name: '九华山', english_name: 'Mount Jiuhua', altitude: 1342, province: '安徽', lat: 30.48, lng: 117.80, image_url: 'https://picsum.photos/seed/jiuhua/600/400', description: '莲花佛国，地藏道场。' },
    { name: '五台山', english_name: 'Mount Wutai', altitude: 3061, province: '山西', lat: 39.04, lng: 113.58, image_url: 'https://picsum.photos/seed/wutai/600/400', description: '清凉世界，文殊道场。' },
    { name: '青城山', english_name: 'Mount Qingcheng', altitude: 1260, province: '四川', lat: 30.90, lng: 103.56, image_url: 'https://picsum.photos/seed/qingcheng/600/400', description: '青城天下幽，道教发源地。' },
    { name: '贡嘎山', english_name: 'Mount Gongga', altitude: 7556, province: '四川', lat: 29.59, lng: 101.88, image_url: 'https://picsum.photos/seed/gongga/600/400', description: '蜀山之王。' },
    { name: '珠穆朗玛峰', english_name: 'Mount Everest', altitude: 8848, province: '西藏', lat: 27.98, lng: 86.92, image_url: 'https://picsum.photos/seed/everest/600/400', description: '世界最高峰。' },
    { name: '冈仁波齐', english_name: 'Mount Kailash', altitude: 6638, province: '西藏', lat: 31.06, lng: 81.31, image_url: 'https://picsum.photos/seed/kailash/600/400', description: '神灵之山，万山之祖。' },
    { name: '玉龙雪山', english_name: 'Jade Dragon Snow Mountain', altitude: 5596, province: '云南', lat: 27.10, lng: 100.18, image_url: 'https://picsum.photos/seed/yulong/600/400', description: '纳西族神山。' },
    { name: '梅里雪山', english_name: 'Meili Snow Mountain', altitude: 6740, province: '云南', lat: 28.43, lng: 98.67, image_url: 'https://picsum.photos/seed/meili/600/400', description: '雪神山。' },
    { name: '苍山', english_name: 'Cangshan Mountain', altitude: 4122, province: '云南', lat: 25.68, lng: 100.13, image_url: 'https://picsum.photos/seed/cangshan/600/400', description: '大理风花雪月之雪。' },
    { name: '崂山', english_name: 'Mount Lao', altitude: 1132, province: '山东', lat: 36.19, lng: 120.62, image_url: 'https://picsum.photos/seed/laoshan/600/400', description: '海上第一名山。' },
    { name: '香山', english_name: 'Fragrant Hills', altitude: 575, province: '北京', lat: 39.99, lng: 116.18, image_url: 'https://picsum.photos/seed/xiangshan/600/400', description: '北京红叶之最。' },
    { name: '长白山', english_name: 'Changbai Mountain', altitude: 2691, province: '吉林', lat: 42.00, lng: 128.05, image_url: 'https://picsum.photos/seed/changbai/600/400', description: '千年积雪万年松。' },
    { name: '天山', english_name: 'Tianshan Mountain', altitude: 7443, province: '新疆', lat: 42.00, lng: 80.00, image_url: 'https://picsum.photos/seed/tianshan/600/400', description: '亚洲雄峰。' },
    { name: '昆仑山', english_name: 'Kunlun Mountain', altitude: 7649, province: '青海', lat: 36.00, lng: 94.00, image_url: 'https://picsum.photos/seed/kunlun/600/400', description: '万山之祖。' },
    { name: '麦积山', english_name: 'Mount Maiji', altitude: 1742, province: '甘肃', lat: 34.35, lng: 106.00, image_url: 'https://picsum.photos/seed/maiji/600/400', description: '东方雕塑陈列馆。' },
    { name: '井冈山', english_name: 'Jinggang Mountains', altitude: 1597, province: '江西', lat: 26.57, lng: 114.17, image_url: 'https://picsum.photos/seed/jinggang/600/400', description: '革命摇篮。' },
    { name: '三清山', english_name: 'Mount Sanqing', altitude: 1819, province: '江西', lat: 28.90, lng: 118.06, image_url: 'https://picsum.photos/seed/sanqing/600/400', description: '天下无双圣境。' },
    { name: '龙虎山', english_name: 'Mount Longhu', altitude: 247, province: '江西', lat: 28.18, lng: 116.95, image_url: 'https://picsum.photos/seed/longhu/600/400', description: '道教祖庭。' },
    { name: '丹霞山', english_name: 'Mount Danxia', altitude: 408, province: '广东', lat: 25.04, lng: 113.74, image_url: 'https://picsum.photos/seed/danxia/600/400', description: '丹霞地貌命名地。' },
    { name: '武功山', english_name: 'Mount Wugong', altitude: 1918, province: '江西', lat: 27.46, lng: 114.17, image_url: 'https://picsum.photos/seed/wugong/600/400', description: '高山草甸之最。' },
    { name: '天台山', english_name: 'Mount Tiantai', altitude: 1138, province: '浙江', lat: 29.15, lng: 121.03, image_url: 'https://picsum.photos/seed/tiantai/600/400', description: '天台宗发源地。' },
    { name: '莫干山', english_name: 'Mount Mogan', altitude: 719, province: '浙江', lat: 30.61, lng: 119.86, image_url: 'https://picsum.photos/seed/mogan/600/400', description: '避暑胜地。' },
    { name: '四姑娘山', english_name: 'Mount Siguniang', altitude: 6250, province: '四川', lat: 31.11, lng: 102.90, image_url: 'https://picsum.photos/seed/siguniang/600/400', description: '蜀山之后。' },
    { name: '稻城亚丁', english_name: 'Daocheng Yading', altitude: 6032, province: '四川', lat: 28.40, lng: 100.35, image_url: 'https://picsum.photos/seed/yading/600/400', description: '最后的香格里拉。' },
    { name: '绵山', english_name: 'Mount Mian', altitude: 2566, province: '山西', lat: 36.87, lng: 111.95, image_url: 'https://picsum.photos/seed/mianshan/600/400', description: '寒食节发源地。' },
    { name: '终南山', english_name: 'Zhongnan Mountains', altitude: 2604, province: '陕西', lat: 33.91, lng: 108.97, image_url: 'https://picsum.photos/seed/zhongnan/600/400', description: '福地洞天。' },
    { name: '千山', english_name: 'Qian Mountains', altitude: 708, province: '辽宁', lat: 41.02, lng: 123.13, image_url: 'https://picsum.photos/seed/qianshan/600/400', description: '东北明珠。' },
    { name: '白云山', english_name: 'Baiyun Mountain', altitude: 382, province: '广东', lat: 23.18, lng: 113.29, image_url: 'https://picsum.photos/seed/baiyun/600/400', description: '羊城第一秀。' },
    { name: '狼牙山', english_name: 'Mount Langya', altitude: 1105, province: '河北', lat: 39.23, lng: 115.17, image_url: 'https://picsum.photos/seed/langya/600/400', description: '燕赵第一奇峰。' },
    { name: '西樵山', english_name: 'Mount Xiqiao', altitude: 346, province: '广东', lat: 22.93, lng: 112.97, image_url: 'https://picsum.photos/seed/xiqiao/600/400', description: '珠江文明的灯塔。' },
    { name: '罗浮山', english_name: 'Mount Luofu', altitude: 1296, province: '广东', lat: 23.27, lng: 114.05, image_url: 'https://picsum.photos/seed/luofu/600/400', description: '岭南第一山。' },
    { name: '鼎湖山', english_name: 'Mount Dinghu', altitude: 1000, province: '广东', lat: 23.16, lng: 112.55, image_url: 'https://picsum.photos/seed/dinghu/600/400', description: '北回归线上的绿洲。' },
    { name: '崆峒山', english_name: 'Mount Kongtong', altitude: 2123, province: '甘肃', lat: 35.55, lng: 106.52, image_url: 'https://picsum.photos/seed/kongtong/600/400', description: '中华道教第一山。' },
    { name: '贺兰山', english_name: 'Helan Mountains', altitude: 3556, province: '宁夏', lat: 38.60, lng: 105.90, image_url: 'https://picsum.photos/seed/helan/600/400', description: '驾长车踏破贺兰山缺。' },
    { name: '梵净山', english_name: 'Mount Fanjing', altitude: 2572, province: '贵州', lat: 27.91, lng: 108.68, image_url: 'https://picsum.photos/seed/fanjing/600/400', description: '天空之城，弥勒道场。' },
    { name: '万峰林', english_name: 'Wanfenglin', altitude: 1200, province: '贵州', lat: 25.00, lng: 104.93, image_url: 'https://picsum.photos/seed/wanfenglin/600/400', description: '天下奇观。' },
    { name: '天柱山', english_name: 'Mount Tianzhu', altitude: 1488, province: '安徽', lat: 30.72, lng: 116.46, image_url: 'https://picsum.photos/seed/tianzhu/600/400', description: '古南岳。' },
    { name: '齐云山', english_name: 'Mount Qiyun', altitude: 585, province: '安徽', lat: 29.81, lng: 118.04, image_url: 'https://picsum.photos/seed/qiyun/600/400', description: '江南第一名山。' },
    { name: '琅琊山', english_name: 'Langya Mountain', altitude: 317, province: '安徽', lat: 32.28, lng: 118.28, image_url: 'https://picsum.photos/seed/langyashan/600/400', description: '醉翁亭所在地。' },
];

const ATTRACTIONS = [
    { name: '迎客松', english_name: 'Greeting Pine', image_url: 'https://picsum.photos/seed/pine/400/300', description: '黄山奇松之首。', color: 'bg-emerald-600' },
    { name: '光明顶', english_name: 'Bright Summit', image_url: 'https://picsum.photos/seed/bright/400/300', description: '黄山第二高峰。', color: 'bg-blue-600' },
    { name: '飞来石', english_name: 'Flying Over Rock', image_url: 'https://picsum.photos/seed/rock/400/300', description: '自然形成的奇迹。', color: 'bg-cyan-600' },
    { name: '西海大峡谷', english_name: 'West Sea Canyon', image_url: 'https://picsum.photos/seed/canyon/400/300', description: '梦幻景区。', color: 'bg-indigo-600' },
    { name: '莲花峰', english_name: 'Lotus Peak', image_url: 'https://picsum.photos/seed/lotus/400/300', description: '最高峰。', color: 'bg-rose-600' },
];

const USERS = [
    { nickname: '行远山', avatar_url: 'https://picsum.photos/seed/profile/400', bio: '"探索高峰是我追寻的唯一，山在哪里，我就在哪里。"', wechat: 'PeakExp_YuanShan', phone: '138-8888-9999' },
    { nickname: '高峰之王', avatar_url: 'https://picsum.photos/seed/user1/100', bio: '屹立于世界之巅', wechat: 'PeakKing_01', phone: '138****0001' },
    { nickname: '云端行者', avatar_url: 'https://picsum.photos/seed/user2/100', bio: '漫步云端之上', wechat: 'CloudWalker_X', phone: '139****2233' },
    { nickname: '山脊跑者', avatar_url: 'https://picsum.photos/seed/user3/100', bio: '奔跑在山脊线', wechat: 'RidgeRunner_99', phone: '137****5566' },
    { nickname: '高山飞鹰', avatar_url: 'https://picsum.photos/seed/user4/100', bio: '像鹰一样翱翔', wechat: 'EagleEye_Fly', phone: '150****8899' },
    { nickname: '徒步天涯', avatar_url: 'https://picsum.photos/seed/user5/100', bio: '脚步丈量世界', wechat: 'Hiker_World', phone: '186****1234' },
];

// 景点映射 (只为前4座山添加)
const MOUNTAIN_ATTRACTONS_MAP: Record<string, number[]> = {
    '黄山': [0, 1, 2, 3, 4],
    '泰山': [0, 1, 2],
    '峨眉山': [1, 2, 3],
    '华山': [2, 3, 4],
};

// 初始签到数据：将原始 mock 中 isConquered=true 的山 => 给第一个用户“行远山”
const INITIAL_CONQUERED = ['黄山', '泰山', '华山', '武夷山', '香山', '白云山'];

async function seed() {
    console.log('🌱 开始重置并写入数据...');

    // 清空表（顺序很重要，先删子表）
    await supabase.from('feedback').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    await supabase.from('checkins').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    await supabase.from('attractions').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    await supabase.from('mountains').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    await supabase.from('users').delete().neq('id', '00000000-0000-0000-0000-000000000000');

    // 1. 插入山峰
    const { data: mountainsData, error: mErr } = await supabase
        .from('mountains')
        .insert(MOUNTAINS)
        .select();

    if (mErr || !mountainsData) {
        console.error('❌ 插入山峰失败:', mErr);
        return;
    }
    console.log(`✅ 已插入 ${mountainsData.length} 座山峰`);

    // 2. 插入用户
    const { data: usersData, error: uErr } = await supabase
        .from('users')
        .insert(USERS)
        .select();

    if (uErr || !usersData) {
        console.error('❌ 插入用户失败:', uErr);
        return;
    }
    console.log(`✅ 已插入 ${usersData.length} 位用户`);

    // 3. 插入景点
    const attractionsToInsert: any[] = [];
    mountainsData.forEach(m => {
        const attractionIndices = MOUNTAIN_ATTRACTONS_MAP[m.name];
        if (attractionIndices) {
            attractionIndices.forEach(idx => {
                attractionsToInsert.push({
                    ...ATTRACTIONS[idx],
                    mountain_id: m.id
                });
            });
        }
    });

    if (attractionsToInsert.length > 0) {
        const { error: aErr } = await supabase.from('attractions').insert(attractionsToInsert);
        if (aErr) console.error('❌ 插入景点失败:', aErr);
        else console.log(`✅ 已插入 ${attractionsToInsert.length} 个景点`);
    }

    // 4. 插入初始签到 (给第一个用户)
    const mainUser = usersData[0];
    const checkinsToInsert: any[] = [];

    mountainsData.forEach(m => {
        if (INITIAL_CONQUERED.includes(m.name)) {
            checkinsToInsert.push({
                user_id: mainUser.id,
                mountain_id: m.id,
                checked_at: new Date().toISOString() // 简单起见都用当前时间
            });
        }
    });

    if (checkinsToInsert.length > 0) {
        const { error: cErr } = await supabase.from('checkins').insert(checkinsToInsert);
        if (cErr) console.error('❌ 插入签到失败:', cErr);
        else console.log(`✅ 已插入 ${checkinsToInsert.length} 条签到记录 (用户: ${mainUser.nickname})`);
    }

    console.log('🎉 数据库初始化完成！');
}

seed();
