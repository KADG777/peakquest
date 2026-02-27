
import React, { useState } from 'react';
import { MOCK_RANKING } from '../constants';

interface OtherProfileProps {
  userId: string;
  onBack: () => void;
}

const OtherProfile: React.FC<OtherProfileProps> = ({ userId, onBack }) => {
  const user = MOCK_RANKING.find(u => u.id === userId);
  const [isFollowing, setIsFollowing] = useState(false);

  if (!user) return null;

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="h-full bg-background flex flex-col overflow-y-auto no-scrollbar">
      <header className="p-6 pt-12 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <button onClick={onBack} className="w-10 h-10 glass-panel rounded-full flex items-center justify-center border border-white/5 active:scale-90 transition-transform">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-black tracking-tight text-white">达人主页</h1>
        <button className="w-10 h-10 glass-panel rounded-full flex items-center justify-center border border-white/5 active:scale-90 transition-transform">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </header>

      <div className="flex-1 px-6 pb-20">
        {/* Profile Card */}
        <div className="flex flex-col items-center py-6">
          <div className="relative">
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-primary to-emerald-400 rounded-full blur-sm opacity-50"></div>
            <div className="relative w-32 h-32 rounded-full border-4 border-background p-1 bg-ink-black overflow-hidden shadow-2xl">
              <img src={user.avatarUrl} className="w-full h-full rounded-full object-cover" alt={user.nickname} />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full border-4 border-background flex items-center justify-center shadow-lg">
               <span className="material-symbols-outlined text-black text-sm font-black">check</span>
            </div>
          </div>
          
          <div className="mt-5 text-center">
            <h2 className="text-2xl font-black tracking-tight text-white">{user.nickname}</h2>
            <div className="flex items-center justify-center gap-2 mt-1">
              <p className="text-primary font-mono font-black text-sm tracking-widest uppercase">Rank #{user.rank}</p>
              <div className="w-1 h-1 bg-white/20 rounded-full"></div>
              <p className="text-gray-500 font-bold text-xs">实名认证山友</p>
            </div>
            <p className="text-sm text-gray-500 mt-4 px-8 leading-relaxed">
              {user.bio || "“探索巅峰是我的唯一追求，山在那里，我也在那里。”"}
            </p>
          </div>
        </div>

        {/* Action Button: Follow */}
        <div className="mt-2 mb-8">
          <button 
            onClick={handleFollow}
            className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
              isFollowing 
              ? 'bg-surface border border-white/10 text-gray-400' 
              : 'bg-primary text-black shadow-neon active:scale-95'
            }`}
          >
            <span className="material-symbols-outlined text-xl">
              {isFollowing ? 'person_remove' : 'person_add'}
            </span>
            <span>{isFollowing ? '取消关注' : '关注 TA'}</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 my-8">
           <div className="glass-panel p-5 rounded-[24px] border border-white/5 text-center group hover:border-primary/20 transition-colors">
              <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">累计海拔</p>
              <p className="text-2xl font-black text-primary group-hover:scale-110 transition-transform">{user.totalAltitude}m</p>
           </div>
           <div className="glass-panel p-5 rounded-[24px] border border-white/5 text-center group hover:border-primary/20 transition-colors">
              <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">登顶次数</p>
              <p className="text-2xl font-black text-primary group-hover:scale-110 transition-transform">{user.summitCount}</p>
           </div>
        </div>

        {/* Contact Info (Conditional Visibility) */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center justify-between px-2 mb-2">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">联系方式</p>
            {!isFollowing && (
              <div className="flex items-center gap-1 text-[9px] text-primary/60 font-bold animate-pulse">
                <span className="material-symbols-outlined text-[14px]">lock</span>
                <span>关注后解锁详情</span>
              </div>
            )}
          </div>

          <div className="space-y-3">
             {/* WeChat Card */}
             <div className={`glass-panel p-4 rounded-2xl border transition-all duration-500 flex items-center gap-4 ${isFollowing ? 'border-primary/20 bg-primary/5' : 'border-white/5'}`}>
               <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isFollowing ? 'bg-[#07C160]/20 text-[#07C160]' : 'bg-white/5 text-gray-600'}`}>
                 <span className="material-symbols-outlined">chat_bubble</span>
               </div>
               <div className="flex-1 overflow-hidden">
                 <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">微信 ID</p>
                 <div className="relative">
                    <p className={`text-sm font-black transition-all duration-700 ${isFollowing ? 'text-white blur-0' : 'text-gray-700 blur-[4px]'}`}>
                      {isFollowing ? (user.wechat || '未公开') : 'WECHAT_HIDDEN'}
                    </p>
                 </div>
               </div>
               {isFollowing && (
                 <button className="text-primary active:scale-90 transition-transform">
                   <span className="material-symbols-outlined text-xl">content_copy</span>
                 </button>
               )}
             </div>

             {/* Phone Card */}
             <div className={`glass-panel p-4 rounded-2xl border transition-all duration-500 flex items-center gap-4 ${isFollowing ? 'border-primary/20 bg-primary/5' : 'border-white/5'}`}>
               <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isFollowing ? 'bg-primary/20 text-primary' : 'bg-white/5 text-gray-600'}`}>
                 <span className="material-symbols-outlined">call</span>
               </div>
               <div className="flex-1 overflow-hidden">
                 <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">手机号码</p>
                 <div className="relative">
                    <p className={`text-sm font-black transition-all duration-700 ${isFollowing ? 'text-white blur-0' : 'text-gray-700 blur-[4px]'}`}>
                      {isFollowing ? (user.phone || '未公开') : 'PHONE_HIDDEN'}
                    </p>
                 </div>
               </div>
               {isFollowing && (
                 <button className="text-primary active:scale-90 transition-transform">
                   <span className="material-symbols-outlined text-xl">content_copy</span>
                 </button>
               )}
             </div>
          </div>
          
          {!isFollowing && (
            <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-sm mt-0.5">info</span>
              <p className="text-[10px] text-primary/70 font-bold leading-relaxed">
                出于隐私保护，用户的个人联系信息仅对关注者可见。点击上方的“关注 TA”按钮即可查看详细联系方式。
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OtherProfile;
