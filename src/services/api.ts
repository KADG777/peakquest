// 峰迹 PeakQuest - 统一 API 适配层

const API_BASE = '/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${url}`, {
        headers: { 'Content-Type': 'application/json', ...options?.headers },
        ...options,
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({ error: '请求失败' }));
        throw new Error(err.error || `HTTP ${res.status}`);
    }
    return res.json();
}

// ========= 山峰 =========

export interface MountainAPI {
    id: string;
    name: string;
    english_name: string;
    altitude: number;
    province: string;
    lat: number;
    lng: number;
    image_url: string;
    description: string;
    attractions?: AttractionAPI[];
}

export interface AttractionAPI {
    id: string;
    mountain_id: string;
    name: string;
    english_name: string;
    image_url: string;
    description: string;
    color: string;
}

export function fetchMountains(): Promise<MountainAPI[]> {
    return request('/mountains');
}

export function fetchMountain(id: string): Promise<MountainAPI> {
    return request(`/mountains/${id}`);
}

export function fetchMountainWiki(id: string): Promise<{ wiki: string }> {
    return request(`/mountains/${id}/wiki`);
}

// ========= 用户 =========

export interface UserAPI {
    id: string;
    nickname: string;
    avatar_url: string;
    bio: string;
    wechat: string;
    phone: string;
    stats?: {
        summitCount: number;
        provincesCount: number;
        totalAltitude: number;
        highestAltitude: number;
    };
}

export function fetchCurrentUser(): Promise<UserAPI> {
    return request('/users/me');
}

export function updateCurrentUser(data: Partial<UserAPI>): Promise<UserAPI> {
    return request('/users/me', {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

export function fetchUser(id: string): Promise<UserAPI> {
    return request(`/users/${id}`);
}

// ========= 排行榜 =========

export interface RankingUserAPI {
    id: string;
    nickname: string;
    avatar_url: string;
    bio?: string;
    wechat?: string;
    phone?: string;
    totalAltitude: number;
    summitCount: number;
    rank: number;
}

export function fetchRankings(): Promise<RankingUserAPI[]> {
    return request('/rankings');
}

// ========= 打卡 =========

export interface CheckinAPI {
    id: string;
    user_id: string;
    mountain_id: string;
    checked_at: string;
    mountains?: {
        name: string;
        altitude: number;
        province: string;
    };
}

export function fetchMyCheckins(): Promise<CheckinAPI[]> {
    return request('/checkins/me');
}

export function createCheckin(mountainId: string): Promise<CheckinAPI> {
    return request('/checkins', {
        method: 'POST',
        body: JSON.stringify({ mountain_id: mountainId }),
    });
}

// ========= 反馈 =========

export function submitFeedback(content: string): Promise<void> {
    return request('/feedback', {
        method: 'POST',
        body: JSON.stringify({ content }),
    });
}
