
import React, { useState } from 'react';

interface ProfileSubPageProps {
  subType: 'summits' | 'provinces' | 'achievements' | 'settings' | 'feedback';
  onBack: () => void;
}

const ProfileSubPage: React.FC<ProfileSubPageProps> = ({ subType, onBack }) => {
  const [feedback, setFeedback] = useState('');
  const [sent, setSent] = useState(false);

  const titles = {
    summits: '登顶记录',
    provinces: '足迹地图',
    achievements: '荣誉勋章',
    settings: '系统设置',
    feedback: '意见反馈'
  };

  const renderContent = () => {
    switch (subType) {
      case 'summits':
        return (
          <div className="space-y-4">
             {['泰山', '黄山', '华山', '峨眉山', '武夷山'].map(m => (
               <div key={m} className="glass-panel p-4 rounded-2xl border border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">landscape</span>
                    </div>
                    <span className="font-bold">{m}</span>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">2023-10-12</span>
               </div>
             ))}
          </div>
        );
      case 'provinces':
        return (
          <div className="grid grid-cols-2 gap-4">
            {['北京', '四川', '陕西', '安徽', '山东', '福建', '浙江', '江苏'].map(p => (
              <div key={p} className="glass-panel p-6 rounded-3xl border border-white/5 flex flex-col items-center gap-2">
                 <span className="material-symbols-outlined text-primary">location_on</span>
                 <span className="font-bold">{p}</span>
              </div>
            ))}
          </div>
        );
      case 'achievements':
        return (
          <div className="grid grid-cols-2 gap-4">
            {[
              { t: '初出茅庐', d: '首次登顶一门名山', i: 'explore' },
              { t: '极速挑战', d: '24小时内双峰登顶', i: 'bolt' },
              { t: '海拔之王', d: '累计海拔超过1万米', i: 'military_tech' },
              { t: '省份达人', d: '足迹遍布5个省份', i: 'public' }
            ].map(a => (
              <div key={a.t} className="glass-panel p-5 rounded-3xl border border-white/5 flex flex-col items-center text-center gap-2">
                 <div className="w-12 h-12 rounded-full bg-primary text-black flex items-center justify-center shadow-neon">
                   <span className="material-symbols-outlined">{a.i}</span>
                 </div>
                 <p className="font-black text-sm">{a.t}</p>
                 <p className="text-[9px] text-gray-500 leading-tight">{a.d}</p>
              </div>
            ))}
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-3">
            <ToggleItem label="开启推送通知" active={true} />
            <ToggleItem label="隐私模式 (隐藏足迹)" active={false} />
            <ToggleItem label="允许定位获取" active={true} />
            <div className="h-4"></div>
            <button className="w-full p-4 rounded-2xl bg-red-500/10 text-red-500 font-bold border border-red-500/20 active:bg-red-500 active:text-white transition-all">
              退出登录
            </button>
          </div>
        );
      case 'feedback':
        return (
          <div className="space-y-6">
            {!sent ? (
              <>
                <textarea 
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="请输入您的建议或意见..."
                  className="w-full h-40 bg-white/5 border border-white/10 rounded-3xl p-6 text-sm text-white focus:border-primary outline-none transition-all placeholder:text-gray-600"
                />
                <button 
                  onClick={() => { if(feedback) setSent(true); }}
                  className="w-full py-4 bg-primary text-black rounded-2xl font-black uppercase tracking-widest text-sm shadow-neon active:scale-95 transition-transform"
                >
                  提交反馈
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center py-20 text-center">
                 <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
                   <span className="material-symbols-outlined text-4xl">check_circle</span>
                 </div>
                 <h2 className="text-xl font-black mb-2">感谢反馈！</h2>
                 <p className="text-gray-500 text-sm">我们会认真处理每一条建议。</p>
                 <button onClick={onBack} className="mt-8 text-primary font-bold">返回个人中心</button>
              </div>
            )}
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="h-full bg-background flex flex-col">
      <header className="p-6 pt-12 flex items-center gap-4">
        <button onClick={onBack} className="w-10 h-10 glass-panel rounded-full flex items-center justify-center border border-white/5 shrink-0">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-black tracking-tight">{titles[subType]}</h1>
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-12">
        {renderContent()}
      </div>
    </div>
  );
};

const ToggleItem: React.FC<{ label: string; active: boolean }> = ({ label, active }) => {
  const [isOn, setIsOn] = useState(active);
  return (
    <div className="glass-panel p-5 rounded-2xl border border-white/5 flex justify-between items-center cursor-pointer" onClick={() => setIsOn(!isOn)}>
       <span className="font-bold text-sm text-gray-300">{label}</span>
       <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isOn ? 'bg-primary' : 'bg-white/10'}`}>
          <div className={`w-4 h-4 rounded-full bg-white transform transition-transform duration-300 ${isOn ? 'translate-x-6' : 'translate-x-0'}`}></div>
       </div>
    </div>
  );
};

export default ProfileSubPage;
