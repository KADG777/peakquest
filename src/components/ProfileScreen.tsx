
import React, { useRef, useState } from 'react';
import { AppView } from '../types';

interface ProfileScreenProps {
  onSubPage: (view: AppView) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onSubPage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState('https://picsum.photos/seed/profile/400');
  
  // Editable Fields
  const [isEditing, setIsEditing] = useState(false);
  const [nickname, setNickname] = useState('陈远山');
  const [bio, setBio] = useState('“探索巅峰是我的唯一追求，山在那里，我也在那里。”');
  const [wechat, setWechat] = useState('PeakExp_YuanShan');
  const [phone, setPhone] = useState('138-8888-9999');

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) setAvatar(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="h-full bg-background flex flex-col overflow-hidden">
      <header className="p-6 pt-12 flex items-center justify-between z-10">
        <h1 className="text-xl font-black tracking-tight text-white">个人中心</h1>
        <button 
          onClick={() => setIsEditing(!isEditing)} 
          className={`w-12 h-12 glass-panel rounded-full flex items-center justify-center border transition-all ${isEditing ? 'border-primary bg-primary/20 text-primary shadow-neon' : 'border-white/5 text-gray-400'}`}
        >
          <span className="material-symbols-outlined">{isEditing ? 'save' : 'edit'}</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-24">
        {/* User Info Card */}
        <div className="flex flex-col items-center py-6">
          <div className="relative group cursor-pointer" onClick={handleAvatarClick}>
            <div className={`absolute -inset-1 rounded-full bg-gradient-to-tr from-primary to-emerald-400 opacity-60 blur transition-opacity ${isEditing ? 'opacity-100 animate-pulse' : 'opacity-60'}`}></div>
            <div className="relative w-32 h-32 rounded-full border-4 border-background overflow-hidden shadow-2xl bg-ink-black">
              <img src={avatar} className="w-full h-full object-cover" alt="Avatar" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="material-symbols-outlined text-white">photo_camera</span>
              </div>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
            <div className="absolute bottom-1 right-1 w-8 h-8 bg-background rounded-full border-2 border-primary flex items-center justify-center text-primary shadow-lg">
              <span className="material-symbols-outlined text-sm font-variation-settings-fill">verified</span>
            </div>
          </div>
          
          <div className="mt-5 text-center w-full">
            {isEditing ? (
              <input 
                type="text" 
                value={nickname} 
                onChange={(e) => setNickname(e.target.value)}
                className="bg-white/5 border border-primary/30 rounded-xl px-4 py-1.5 text-2xl font-black tracking-tight text-white text-center focus:border-primary outline-none transition-all w-3/4"
              />
            ) : (
              <h2 className="text-2xl font-black tracking-tight text-white">{nickname}</h2>
            )}
            
            <div className="mt-3 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl font-variation-settings-fill">landscape</span>
              <p className="text-xs font-black text-primary uppercase tracking-[0.2em]">登山大师 Lvl. 5</p>
            </div>

            <div className="mt-4 px-4">
              {isEditing ? (
                <textarea 
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-white/5 border border-primary/20 rounded-2xl p-4 text-sm text-gray-400 text-center outline-none focus:border-primary h-24 no-scrollbar"
                />
              ) : (
                <p className="text-sm text-gray-500 italic leading-relaxed">
                  {bio}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Contact Fields (Only editable when in Edit Mode) */}
        {isEditing && (
          <div className="space-y-3 mb-10 animate-in fade-in slide-in-from-top-4 duration-500">
             <div className="glass-panel p-4 rounded-2xl border border-primary/20 bg-primary/5 flex items-center gap-4">
               <span className="material-symbols-outlined text-primary">chat_bubble</span>
               <div className="flex-1">
                 <p className="text-[10px] text-primary/60 font-black uppercase tracking-widest">微信号</p>
                 <input 
                   type="text" 
                   value={wechat}
                   onChange={(e) => setWechat(e.target.value)}
                   className="bg-transparent border-none outline-none text-white font-bold w-full p-0 h-6"
                 />
               </div>
             </div>
             <div className="glass-panel p-4 rounded-2xl border border-primary/20 bg-primary/5 flex items-center gap-4">
               <span className="material-symbols-outlined text-primary">call</span>
               <div className="flex-1">
                 <p className="text-[10px] text-primary/60 font-black uppercase tracking-widest">手机号</p>
                 <input 
                   type="text" 
                   value={phone}
                   onChange={(e) => setPhone(e.target.value)}
                   className="bg-transparent border-none outline-none text-white font-bold w-full p-0 h-6"
                 />
               </div>
             </div>
          </div>
        )}

        {/* Stat Grid */}
        {!isEditing && (
          <div className="grid grid-cols-2 gap-4 mb-10">
            <StatCard 
              label="总登顶" value="38" icon="hiking" 
              onClick={() => onSubPage({ type: 'profileSub', subType: 'summits' })} 
            />
            <StatCard 
              label="足迹省份" value="14" icon="map" 
              onClick={() => onSubPage({ type: 'profileSub', subType: 'provinces' })} 
            />
          </div>
        )}

        {/* Menu Items */}
        <div className="space-y-3">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">功能列表</p>
          <MenuButton 
            icon="emoji_events" label="我的荣誉勋章" 
            onClick={() => onSubPage({ type: 'profileSub', subType: 'achievements' })} 
          />
          <MenuButton 
            icon="tune" label="账号与隐私设置" 
            onClick={() => onSubPage({ type: 'profileSub', subType: 'settings' })} 
          />
          <MenuButton 
            icon="alternate_email" label="意见反馈与支持" 
            onClick={() => onSubPage({ type: 'profileSub', subType: 'feedback' })} 
          />
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ label: string; value: string; unit?: string; icon: string; onClick: () => void }> = ({ label, value, unit, icon, onClick }) => (
  <div onClick={onClick} className="glass-panel p-5 rounded-3xl border border-white/5 flex flex-col justify-between h-32 group hover:border-primary/40 transition-colors cursor-pointer active:scale-95">
    <div className="flex justify-between items-start">
      <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{label}</span>
      <span className="material-symbols-outlined text-gray-600 group-hover:text-primary transition-colors text-xl">{icon}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <p className="text-3xl font-black text-primary">{value}</p>
      {unit && <span className="text-[10px] text-gray-500 font-bold uppercase">{unit}</span>}
    </div>
  </div>
);

const MenuButton: React.FC<{ icon: string; label: string; onClick: () => void }> = ({ icon, label, onClick }) => (
  <button onClick={onClick} className="w-full glass-panel p-4 rounded-2xl flex items-center gap-4 group hover:border-primary/20 active:scale-[0.98] transition-all">
    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors">
      <span className="material-symbols-outlined text-xl">{icon}</span>
    </div>
    <span className="flex-1 text-left text-sm font-bold text-gray-300 group-hover:text-white">{label}</span>
    <span className="material-symbols-outlined text-gray-600 text-sm">chevron_right</span>
  </button>
);

export default ProfileScreen;
