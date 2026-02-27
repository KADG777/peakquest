
export enum TabType {
  EXPLORE = 'explore',
  STAMPS = 'stamps',
  RANKING = 'ranking',
  PROFILE = 'profile'
}

export interface Attraction {
  id: string;
  name: string;
  englishName: string;
  imageUrl: string;
  description: string;
  color: string;
}

export type AppView = 
  | { type: 'tabs', tab: TabType }
  | { type: 'mountainDetail', mountainId: string }
  | { type: 'otherProfile', userId: string }
  | { type: 'profileSub', subType: 'summits' | 'provinces' | 'achievements' | 'settings' | 'feedback' }
  | { type: 'attractionsList', mountainId: string };

export interface Mountain {
  id: string;
  name: string;
  englishName: string;
  altitude: number;
  province: string;
  lat: number;
  lng: number;
  isConquered: boolean;
  imageUrl: string;
  description: string;
  history?: string;
  culturalWiki?: string;
  attractions?: Attraction[];
}

export interface UserStats {
  totalSummits: number;
  provincesCount: number;
  highestAltitude: number;
  activeDays: number;
  rank: number;
  exp: number;
}

export interface RankingUser {
  id: string;
  nickname: string;
  avatarUrl: string;
  totalAltitude: number;
  summitCount: number;
  rank: number;
  bio?: string;
  wechat?: string;
  phone?: string;
}
