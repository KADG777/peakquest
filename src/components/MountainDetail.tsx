
import React, { useState, useEffect } from 'react';
import { fetchMountainWiki, MountainAPI } from '../services/api';
import { AppView } from '../types';

interface MountainDetailProps {
  mountainId: string;
  onBack: () => void;
  onNavigate: (view: AppView) => void;
  conqueredIds: Set<string>;
  onCheckIn: (id: string) => void;
  mountains: MountainAPI[];
}

// Haversine formula to calculate distance in meters
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371e3; // Earth radius in meters
  const φ1 = lat1 * Math.PI / 180;
  const φ2 = lat2 * Math.PI / 180;
  const Δφ = (lat2 - lat1) * Math.PI / 180;
  const Δλ = (lon2 - lon1) * Math.PI / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

const MountainDetail: React.FC<MountainDetailProps> = ({ mountainId, onBack, onNavigate, conqueredIds, onCheckIn, mountains }) => {
  const mountain = mountains.find(m => m.id === mountainId);
  const isConquered = conqueredIds.has(mountainId);
  
  const [wiki, setWiki] = useState<string>('');
  const [loadingWiki, setLoadingWiki] = useState(true);
  const [distance, setDistance] = useState<number | null>(null);
  const [locating, setLocating] = useState(false);
  const [showStamp, setShowStamp] = useState(false);

  const checkLocation = () => {
    if (!mountain || !navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const d = getDistance(
          pos.coords.latitude, 
          pos.coords.longitude, 
          mountain.lat, 
          mountain.lng
        );
        setDistance(d);
        setLocating(false);
      },
      () => {
        setLocating(false);
        // Fallback for demo: if it fails, simulate being slightly outside
        setDistance(9999);
      },
      { enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    if (mountain) {
      fetchMountainWiki(mountain.id).then(res => {
        setWiki(res.wiki);
        setLoadingWiki(false);
      });
      // Initial distance check
      checkLocation();
    }
  }, [mountain]);

  if (!mountain) return null;

  const canCheckIn = distance !== null && distance < 500;

  const handleCheckInClick = () => {
    if (canCheckIn) {
      onCheckIn(mountain.id);
      setShowStamp(true);
    }
  };

  return (
    <div className="h-full bg-ink-black flex flex-col overflow-y-auto no-scrollbar relative">
      {/* Digital Stamp Overlay */}
      {showStamp && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl animate-in fade-in duration-500"
          onClick={() => setShowStamp(false)}
        >
          <div className="flex flex-col items-center">
            <div className="w-64 h-64 rounded-full border-8 border-primary flex flex-col items-center justify-center p-8 text-primary animate-in zoom-in spin-in duration-700 relative shadow-neon-strong">
               <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse"></div>
               <p className="text-[10px] font-black tracking-[0.5em] mb-4 uppercase">PeakQuest征服者</p>
               <h3 className="text-4xl font-black mb-1">{mountain.name}</h3>
               <div className="w-16 h-1 bg-primary mb-4"></div>
               <p className="text-[12px] font-black uppercase tracking-widest">{new Date().toLocaleDateString()}</p>
               <span className="material-symbols-outlined text-6xl mt-4 font-variation-settings-fill animate-bounce">verified</span>
            </div>
            <p className="text-white font-black mt-12 text-xl tracking-wider animate-in slide-in-from-bottom duration-1000">登顶成功！印章已入库</p>
            <p className="text-gray-500 text-sm mt-2">点击任意位置继续</p>
          </div>
        </div>
      )}

      {/* Header Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-10 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        <button onClick={onBack} className="text-white hover:text-primary transition-colors pointer-events-auto">
          <span className="material-symbols-outlined text-3xl font-bold">arrow_back</span>
        </button>
        <h1 className="text-xl font-black text-white">{mountain.name}</h1>
        <button className="text-primary pointer-events-auto">
          <span className={`material-symbols-outlined text-3xl ${isConquered ? 'font-variation-settings-fill' : ''}`}>
            {isConquered ? 'check_circle' : 'bookmark'}
          </span>
        </button>
      </header>

      {/* Hero Section */}
      <div className="relative w-full h-[65vh] shrink-0">
        <img src={mountain.image_url} className="w-full h-full object-cover" alt={mountain.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-black via-ink-black/20 to-transparent"></div>
        
        <div className="absolute bottom-12 left-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/20 backdrop-blur-md rounded-full border border-primary/30 mb-4">
            <span className="material-symbols-outlined text-primary text-sm">verified</span>
            <span className="text-primary text-[10px] font-black tracking-widest uppercase">
              {isConquered ? '已登顶' : '未登顶'}
            </span>
          </div>
          <h2 className="text-5xl font-black text-white leading-tight">
            {mountain.name}<br />百科
          </h2>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="px-8 pb-40 -mt-6 relative z-10 space-y-10">
        
        {/* GPS Check-in Logic Section */}
        <section className="glass-panel p-6 rounded-[32px] border border-white/5 space-y-4 shadow-2xl overflow-hidden relative">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-primary/5 rounded-full blur-2xl"></div>
          
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-400">巅峰签到</h3>
            {locating && <div className="animate-spin text-primary"><span className="material-symbols-outlined">sync</span></div>}
          </div>

          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all ${canCheckIn ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-gray-600'}`}>
               <span className="material-symbols-outlined text-3xl">my_location</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-gray-500 mb-1">当前距山顶直线距离</p>
              <p className={`text-2xl font-black font-mono ${canCheckIn ? 'text-primary' : 'text-white'}`}>
                {distance === null ? '定位中...' : distance > 1000 ? `${(distance / 1000).toFixed(1)} km` : `${Math.round(distance)} m`}
              </p>
            </div>
            <button 
              onClick={checkLocation}
              className="p-3 bg-white/5 rounded-xl text-primary active:scale-90 transition-transform"
            >
              <span className="material-symbols-outlined">refresh</span>
            </button>
          </div>

          {!isConquered && (
            <div className={`p-4 rounded-2xl border flex items-center gap-3 ${canCheckIn ? 'bg-primary/5 border-primary/20 text-primary' : 'bg-red-500/5 border-red-500/10 text-red-400'}`}>
              <span className="material-symbols-outlined text-sm">{canCheckIn ? 'check_circle' : 'error'}</span>
              <p className="text-[11px] font-bold">
                {canCheckIn ? '您已进入500米签到范围！' : '签到需在山顶 500 米范围内。'}
              </p>
            </div>
          )}
          
          <button 
            disabled={!canCheckIn || isConquered}
            onClick={handleCheckInClick}
            className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
              isConquered 
              ? 'bg-surface border border-white/10 text-primary' 
              : canCheckIn 
                ? 'bg-primary text-black shadow-neon animate-pulse' 
                : 'bg-white/5 text-gray-600 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined">
              {isConquered ? 'check' : 'landscape'}
            </span>
            <span>{isConquered ? '已打卡征服' : '即刻打卡'}</span>
          </button>
        </section>

        {/* Historical Context Section */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-primary rounded-full"></div>
            <h3 className="text-primary font-black text-sm tracking-widest">历史底蕴</h3>
          </div>
          <div className="text-gray-300 text-base leading-relaxed space-y-4">
            <p>
              {mountain.name}自唐代以来在中国艺术和文学史上扮演了举足轻重的角色，是<span className="text-white font-black underline decoration-primary decoration-2 underline-offset-4">山水画</span>派的重要灵感源泉。
            </p>
            {loadingWiki ? (
               <div className="h-20 flex items-center gap-2 text-primary/40 animate-pulse">
                  <span className="material-symbols-outlined animate-spin">sync</span>
                  <span className="text-sm font-bold">同步 AI 向导资料...</span>
               </div>
            ) : (
               <p className="text-gray-400 text-sm italic border-l-2 border-white/10 pl-4 py-1">
                 {wiki}
               </p>
            )}
          </div>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <WikiStat label="海拔" value={`${mountain.altitude}M`} />
          <WikiStat label="难度" value="★★★★" />
          <WikiStat label="古寺" value="20+" />
        </div>
      </div>
    </div>
  );
};

const WikiStat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="bg-[#1a281d] border border-white/5 rounded-2xl p-4">
    <p className="text-primary text-[10px] font-black mb-2 tracking-widest">{label}</p>
    <p className="text-white text-xl font-black">{value}</p>
  </div>
);

export default MountainDetail;
