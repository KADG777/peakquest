
import React from 'react';
import { MountainAPI } from '../services/api';

interface StampGalleryProps {
  onDetail: (view: AppView) => void;
  conqueredIds: Set<string>;
  mountains: MountainAPI[];
}

const StampGallery: React.FC<StampGalleryProps> = ({ onDetail, conqueredIds, mountains }) => {
  const conqueredCount = conqueredIds.size;
  const progress = mountains.length > 0 ? (conqueredCount / mountains.length) * 100 : 0;

  return (
    <div className="h-full flex flex-col bg-background p-6">
      <header className="pt-8 pb-6">
        <h1 className="text-2xl font-black tracking-tight mb-6">印章收藏馆</h1>
        
        <div className="glass-panel p-5 rounded-3xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">当前称号</p>
              <h2 className="text-xl font-black text-white mt-1">登山先锋 Lvl 2</h2>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <span className="material-symbols-outlined">landscape</span>
              <span className="font-bold">{conqueredCount * 1200}m</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold">
              <span className="text-gray-400 uppercase tracking-wider">征服进度</span>
              <span className="text-primary">{conqueredCount}/{mountains.length}</span>
            </div>
            <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-primary shadow-neon transition-all duration-1000" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar grid grid-cols-3 gap-y-8 gap-x-4 pb-12">
        {mountains.map((mountain) => {
          const isConquered = conqueredIds.has(mountain.id);
          return (
            <div 
              key={mountain.id} 
              className="flex flex-col items-center gap-2 group cursor-pointer"
              onClick={() => onDetail({ type: 'mountainDetail', mountainId: mountain.id })}
            >
              <div className={`relative aspect-square w-full rounded-full border-2 overflow-hidden flex items-center justify-center transition-all duration-300 ${isConquered ? 'border-primary shadow-neon' : 'border-white/10'}`}>
                <img 
                  src={mountain.image_url} 
                  className={`w-full h-full object-cover transition-all ${isConquered ? 'scale-110' : 'grayscale opacity-30'}`} 
                  alt={mountain.name} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {!isConquered && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-gray-400 text-xl">lock</span>
                  </div>
                )}
                
                {isConquered && (
                  <span className="material-symbols-outlined text-primary absolute bottom-2 z-10 font-variation-settings-fill text-lg">
                    verified
                  </span>
                )}
              </div>
              <div className="text-center">
                <p className={`text-[11px] font-black tracking-tight ${isConquered ? 'text-white' : 'text-gray-600'}`}>
                  {mountain.name}
                </p>
                <p className="text-[8px] text-primary/70 font-bold tracking-widest">{mountain.altitude}M</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StampGallery;
