
import React from 'react';
import { MOCK_MOUNTAINS } from '../constants';
import { Attraction } from '../types';

interface AttractionsListProps {
  mountainId: string;
  onBack: () => void;
}

const AttractionsList: React.FC<AttractionsListProps> = ({ mountainId, onBack }) => {
  const mountain = MOCK_MOUNTAINS.find(m => m.id === mountainId);
  const attractions = mountain?.attractions || [];

  if (!mountain) return null;

  return (
    <div className="h-full bg-ink-black flex flex-col overflow-hidden">
      <header className="p-6 pt-12 flex items-center gap-4 bg-background/80 backdrop-blur-lg border-b border-white/5 z-10">
        <button onClick={onBack} className="w-10 h-10 glass-panel rounded-full flex items-center justify-center border border-white/5 shrink-0 active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-white">arrow_back</span>
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight text-white">{mountain.name}核心景点</h1>
          <p className="text-[10px] text-primary font-bold uppercase tracking-widest">{attractions.length} 个推荐目的地</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar p-6 pb-20 space-y-6">
        {attractions.map((attraction) => (
          <div key={attraction.id} className="group animate-in slide-in-from-bottom duration-500">
            <div className={`relative w-full h-56 rounded-[32px] overflow-hidden ${attraction.color} shadow-2xl transition-transform active:scale-95`}>
              <img src={attraction.imageUrl} alt={attraction.name} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-black text-white leading-tight">{attraction.name}</h3>
                    <p className="text-white/60 text-xs font-bold uppercase tracking-widest mt-1">{attraction.englishName}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-xl">camera</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 overflow-hidden max-h-0 group-hover:max-h-20 transition-all duration-500">
                  <p className="text-white/80 text-sm leading-relaxed">{attraction.description}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttractionsList;
