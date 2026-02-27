
import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import { AppView } from '../types';
import { MountainAPI } from '../services/api';

interface ExploreScreenProps {
  onDetail: (view: AppView) => void;
  mountains: MountainAPI[];
}

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 1600;

// Coordinate Mapping Constants for China region
const LNG_MIN = 73;
const LNG_MAX = 135;
const LAT_MIN = 18;
const LAT_MAX = 54;

const POPULAR_SEARCHES = ['五岳', '安徽', '西藏', '四川', '黄山'];

const ExploreScreen: React.FC<ExploreScreenProps> = ({ onDetail, mountains }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapOffset, setMapOffset] = useState({ x: -400, y: -400 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, offX: 0, offY: 0 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const filteredMountains = useMemo(() => {
    return mountains.filter(m =>
      m.name.includes(searchQuery) ||
      m.province.includes(searchQuery) ||
      m.english_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (searchQuery === '五岳' && ['泰山', '华山', '衡山', '恒山', '嵩山'].some(v => m.name.includes(v)))
    );
  }, [searchQuery, mountains]);

  const getMapCoords = (m: MountainAPI) => {
    const x = ((m.lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * MAP_WIDTH;
    const y = (1 - (m.lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * MAP_HEIGHT;
    return { x, y };
  };

  const centerMountain = useCallback((mountain: MountainAPI, targetZoom?: number) => {
    if (!mapContainerRef.current) return;
    const container = mapContainerRef.current;
    const { width, height } = container.getBoundingClientRect();

    const { x, y } = getMapCoords(mountain);
    const currentZoom = targetZoom || zoom;

    setMapOffset({
      x: -(x * currentZoom - width / 2),
      y: -(y * currentZoom - height / 2)
    });
  }, [zoom]);

  const handleZoom = (delta: number) => {
    setZoom(prev => {
      const newZoom = Math.min(2.5, Math.max(0.5, prev + delta));
      if (filteredMountains[selectedIndex]) {
        setTimeout(() => centerMountain(filteredMountains[selectedIndex], newZoom), 0);
      }
      return newZoom;
    });
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const cardWidth = 300;
      const index = Math.round(scrollLeft / cardWidth);
      if (index !== selectedIndex && index >= 0 && index < filteredMountains.length) {
        setSelectedIndex(index);
        centerMountain(filteredMountains[index]);
      }
    }
  };

  const scrollToMountain = (index: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: index * 300,
        behavior: 'smooth'
      });
      setSelectedIndex(index);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      offX: mapOffset.x,
      offY: mapOffset.y
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    const scaledWidth = MAP_WIDTH * zoom;
    const scaledHeight = MAP_HEIGHT * zoom;

    const newX = Math.min(scaledWidth * 0.2, Math.max(dragStart.current.offX + dx, -scaledWidth + scaledWidth * 0.8));
    const newY = Math.min(scaledHeight * 0.2, Math.max(dragStart.current.offY + dy, -scaledHeight + scaledHeight * 0.8));

    setMapOffset({ x: newX, y: newY });
  };

  const onPointerUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (filteredMountains.length > 0) {
      setSelectedIndex(0);
      centerMountain(filteredMountains[0]);
    }
  }, [searchQuery]);

  useEffect(() => {
    if (filteredMountains[selectedIndex]) {
      centerMountain(filteredMountains[selectedIndex]);
    }
  }, []);

  return (
    <div className="h-full relative flex flex-col bg-ink-black overflow-hidden select-none">
      {/* Map Content */}
      <div
        ref={mapContainerRef}
        className="absolute inset-0 z-0 touch-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <div
          className="absolute origin-top-left transition-transform duration-100 ease-out"
          style={{
            transform: `translate3d(${mapOffset.x}px, ${mapOffset.y}px, 0) scale(${zoom})`,
            width: MAP_WIDTH,
            height: MAP_HEIGHT,
            backgroundColor: '#070f09'
          }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-large" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#13ec5b" strokeWidth="0.5" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-large)" />
            <g fill="none" stroke="#13ec5b" strokeWidth="1.5" strokeOpacity="0.4">
              {[...Array(40)].map((_, i) => (
                <path key={i} d={`M ${-100 + i * 80},0 L ${MAP_WIDTH + i * 80},${MAP_HEIGHT}`} strokeWidth="0.5" />
              ))}
            </g>
          </svg>

          {filteredMountains.map((m, idx) => {
            const isSelected = idx === selectedIndex;
            const { x, y } = getMapCoords(m);
            return (
              <div
                key={m.id}
                onClick={(e) => { e.stopPropagation(); scrollToMountain(idx); }}
                className={`absolute transition-all duration-500 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer flex flex-col items-center group ${isSelected ? 'z-30' : 'z-20 opacity-60'}`}
                style={{ top: y, left: x, transform: `translate(-50%, -50%) scale(${(isSelected ? 1.25 : 1) / zoom})` }}
              >
                {isSelected && <div className="absolute inset-0 bg-primary/40 rounded-full blur-2xl animate-pulse"></div>}
                <div className={`mb-2 px-3 py-1 rounded-xl backdrop-blur-md border transition-all whitespace-nowrap ${isSelected ? 'bg-primary text-black border-primary font-black shadow-neon' : 'bg-surface/90 text-primary border-primary/40 font-bold text-[10px]'}`}>
                  {m.name}
                </div>
                <div className={`p-2 rounded-full transition-all ${isSelected ? 'bg-primary text-black shadow-neon-strong' : 'bg-surface/80 text-primary border border-primary/20'}`}>
                  <span className="material-symbols-outlined text-xl font-variation-settings-fill">landscape</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating UI */}
      <div className="relative z-10 p-6 flex flex-col h-full pointer-events-none">
        <div className="pointer-events-auto space-y-4">
          <div className="glass-panel px-5 py-3.5 rounded-2xl flex items-center gap-3 border border-white/10 shadow-2xl focus-within:border-primary/50 transition-all">
            <span className="material-symbols-outlined text-primary">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索山峰或省份..."
              className="bg-transparent border-none outline-none text-sm w-full focus:ring-0 placeholder-gray-500 text-white font-medium"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-gray-500 hover:text-white">
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {POPULAR_SEARCHES.map(tag => (
              <button
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className={`shrink-0 px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest transition-all ${searchQuery === tag ? 'bg-primary text-black border-primary' : 'bg-black/40 text-gray-400 border-white/10'}`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute right-6 top-1/2 -translate-y-1/2 space-y-4 pointer-events-auto">
          <div className="flex flex-col glass-panel rounded-2xl border border-white/10">
            <button onClick={() => handleZoom(0.25)} className="w-12 h-12 text-primary hover:bg-primary/10 transition-colors flex items-center justify-center border-b border-white/5 active:scale-90"><span className="material-symbols-outlined font-bold">add</span></button>
            <button onClick={() => handleZoom(-0.25)} className="w-12 h-12 text-primary hover:bg-primary/10 transition-colors flex items-center justify-center active:scale-90"><span className="material-symbols-outlined font-bold">remove</span></button>
          </div>
          <button onClick={() => filteredMountains[selectedIndex] && centerMountain(filteredMountains[selectedIndex])} className="w-12 h-12 bg-surface/90 border border-white/10 text-primary rounded-2xl flex items-center justify-center shadow-2xl active:scale-90"><span className="material-symbols-outlined">center_focus_strong</span></button>
        </div>

        <div className="mt-auto pointer-events-auto pb-6">
          <div ref={scrollRef} onScroll={handleScroll} className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-2">
            {filteredMountains.length > 0 ? filteredMountains.map((m, idx) => (
              <div key={m.id} className={`snap-center shrink-0 w-[284px] bg-surface/90 backdrop-blur-2xl p-4 rounded-[32px] border transition-all duration-500 ${idx === selectedIndex ? 'border-primary/50 shadow-neon-strong scale-100' : 'border-white/5 opacity-40 scale-90 translate-y-4'}`}>
                <div className="relative h-32 w-full rounded-[24px] overflow-hidden mb-4">
                  <img src={m.image_url} alt={m.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-primary text-black px-2 py-1 rounded-xl text-[10px] font-black">{m.altitude}m</div>
                  <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/60 rounded-lg text-[9px] text-white font-bold uppercase">{m.province}</div>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex-1 min-w-0 pr-2"><h3 className="text-xl font-black text-white truncate leading-none">{m.name}</h3></div>
                  <button onClick={() => onDetail({ type: 'mountainDetail', mountainId: m.id })} className="w-10 h-10 bg-primary text-black rounded-full flex items-center justify-center shadow-neon active:scale-90"><span className="material-symbols-outlined font-black">arrow_outward</span></button>
                </div>
              </div>
            )) : (
              <div className="w-full glass-panel py-10 rounded-[32px] border border-white/5 text-center px-10 text-gray-500 font-bold">未找到匹配山峰</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreScreen;
