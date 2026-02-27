
import React from 'react';
import { MOCK_RANKING } from '../constants';
import { AppView } from '../types';

interface RankingScreenProps {
  onUserDetail: (view: AppView) => void;
}

const RankingScreen: React.FC<RankingScreenProps> = ({ onUserDetail }) => {
  const top3 = MOCK_RANKING.slice(0, 3);
  const others = MOCK_RANKING.slice(3);

  const goToUser = (userId: string) => onUserDetail({ type: 'otherProfile', userId });

  return (
    <div className="h-full flex flex-col bg-background">
      <header className="p-6 pt-12 flex items-center justify-between bg-background/90 backdrop-blur-md sticky top-0 z-20">
        <h1 className="text-xl font-black tracking-tight">巅峰榜单</h1>
        <button className="px-4 py-1.5 glass-panel rounded-full text-xs font-bold flex items-center gap-1 border border-white/5">
          <span>总榜</span>
          <span className="material-symbols-outlined text-sm">expand_more</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-32">
        {/* Podium */}
        <div className="flex items-end justify-center gap-4 py-10 relative">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/10 rounded-full blur-[80px] -z-10"></div>
          
          {/* No. 2 */}
          <div className="flex flex-col items-center gap-2 mb-4 w-1/3 cursor-pointer" onClick={() => goToUser(top3[1].id)}>
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-2 border-gray-400 p-1 bg-ink-black overflow-hidden">
                <img src={top3[1].avatarUrl} className="w-full h-full rounded-full" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gray-500 text-[9px] font-black px-2 py-0.5 rounded-full border border-gray-400">NO.2</div>
            </div>
            <div className="text-center mt-2">
              <p className="text-xs font-bold truncate w-20">{top3[1].nickname}</p>
              <p className="text-[10px] text-primary font-mono">{top3[1].totalAltitude}m</p>
            </div>
          </div>

          {/* No. 1 */}
          <div className="flex flex-col items-center gap-2 w-1/3 z-10 -mt-10 cursor-pointer" onClick={() => goToUser(top3[0].id)}>
            <div className="relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-yellow-400 animate-bounce">
                <span className="material-symbols-outlined text-3xl font-variation-settings-fill">crown</span>
              </div>
              <div className="w-24 h-24 rounded-full border-4 border-yellow-400 p-1 bg-ink-black shadow-neon-strong overflow-hidden">
                <img src={top3[0].avatarUrl} className="w-full h-full rounded-full" />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-black px-3 py-0.5 rounded-full shadow-lg">NO.1</div>
            </div>
            <div className="text-center mt-3">
              <p className="text-sm font-black truncate w-24">{top3[0].nickname}</p>
              <p className="text-xs text-primary font-black font-mono">{top3[0].totalAltitude}m</p>
            </div>
          </div>

          {/* No. 3 */}
          <div className="flex flex-col items-center gap-2 mb-4 w-1/3 cursor-pointer" onClick={() => goToUser(top3[2].id)}>
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-2 border-orange-500 p-1 bg-ink-black overflow-hidden">
                <img src={top3[2].avatarUrl} className="w-full h-full rounded-full" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-700 text-[9px] font-black px-2 py-0.5 rounded-full border border-orange-500">NO.3</div>
            </div>
            <div className="text-center mt-2">
              <p className="text-xs font-bold truncate w-20">{top3[2].nickname}</p>
              <p className="text-[10px] text-primary font-mono">{top3[2].totalAltitude}m</p>
            </div>
          </div>
        </div>

        {/* List of others */}
        <div className="space-y-3 mt-6">
          {others.map((user) => (
            <div 
              key={user.id} 
              className="glass-panel p-3.5 rounded-2xl flex items-center gap-4 border border-white/5 cursor-pointer active:scale-[0.98] transition-transform"
              onClick={() => goToUser(user.id)}
            >
              <div className="w-6 text-center text-primary font-mono font-black">{user.rank}</div>
              <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden shrink-0">
                <img src={user.avatarUrl} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">{user.nickname}</p>
                <p className="text-[10px] text-gray-500">{user.summitCount} 座山峰</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-white font-mono">{user.totalAltitude}m</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RankingScreen;
