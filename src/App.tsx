import React, { useState, useCallback, useEffect } from 'react';
import { TabType, AppView } from './types';
import ExploreScreen from './components/ExploreScreen';
import StampGallery from './components/StampGallery';
import RankingScreen from './components/RankingScreen';
import ProfileScreen from './components/ProfileScreen';
import MountainDetail from './components/MountainDetail';
import OtherProfile from './components/OtherProfile';
import ProfileSubPage from './components/ProfileSubPage';
import AttractionsList from './components/AttractionsList';
import { fetchMyCheckins, createCheckin, fetchMountains, MountainAPI } from './services/api';

const App: React.FC = () => {
  const [viewStack, setViewStack] = useState<AppView[]>([{ type: 'tabs', tab: TabType.EXPLORE }]);
  const [conqueredIds, setConqueredIds] = useState<Set<string>>(new Set());
  const [mountains, setMountains] = useState<MountainAPI[]>([]);
  const [loading, setLoading] = useState(true);

  const currentView = viewStack[viewStack.length - 1];

  // 初始化加载 API 获取山峰列表和签到记录
  useEffect(() => {
    Promise.all([fetchMountains(), fetchMyCheckins()])
      .then(([mountainsData, checkins]) => {
        setMountains(mountainsData);
        setConqueredIds(new Set(checkins.map(c => c.mountain_id)));
      })
      .catch(err => console.error('初始化数据加载失败:', err))
      .finally(() => setLoading(false));
  }, []);

  const pushView = useCallback((view: AppView) => {
    setViewStack(prev => [...prev, view]);
  }, []);

  const popView = useCallback(() => {
    if (viewStack.length > 1) {
      setViewStack(prev => prev.slice(0, -1));
    }
  }, [viewStack]);

  const switchTab = (tab: TabType) => {
    setViewStack([{ type: 'tabs', tab }]);
  };

  const handleCheckIn = useCallback((mountainId: string) => {
    createCheckin(mountainId)
      .then(() => {
        setConqueredIds(prev => new Set([...prev, mountainId]));
      })
      .catch(err => console.error('签到失败:', err));
  }, []);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="h-full flex items-center justify-center bg-ink-black">
          <div className="flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-primary text-5xl animate-pulse">landscape</span>
            <p className="text-primary font-black text-sm tracking-widest uppercase animate-pulse">正在加载峰迹数据...</p>
          </div>
        </div>
      );
    }

    if (currentView.type === 'mountainDetail') {
      return (
        <MountainDetail
          mountainId={currentView.mountainId}
          onBack={popView}
          onNavigate={pushView}
          conqueredIds={conqueredIds}
          onCheckIn={handleCheckIn}
          mountains={mountains}
        />
      );
    }
    if (currentView.type === 'otherProfile') {
      return <OtherProfile userId={currentView.userId} onBack={popView} />;
    }
    if (currentView.type === 'profileSub') {
      return <ProfileSubPage subType={currentView.subType} onBack={popView} />;
    }
    if (currentView.type === 'attractionsList') {
      return <AttractionsList mountainId={currentView.mountainId} onBack={popView} />;
    }

    switch (currentView.tab) {
      case TabType.EXPLORE: return <ExploreScreen onDetail={pushView} mountains={mountains} />;
      case TabType.STAMPS: return <StampGallery onDetail={pushView} conqueredIds={conqueredIds} mountains={mountains} />;
      case TabType.RANKING: return <RankingScreen onUserDetail={pushView} />;
      case TabType.PROFILE: return <ProfileScreen onSubPage={pushView} />;
      default: return <ExploreScreen onDetail={pushView} mountains={mountains} />;
    }
  };

  const activeTab = currentView.type === 'tabs' ? currentView.tab : TabType.EXPLORE;

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-ink-black overflow-hidden relative shadow-2xl">
      <div className="flex-1 overflow-hidden relative">
        {renderContent()}
      </div>

      <nav className="h-20 bg-background/90 backdrop-blur-xl border-t border-white/5 px-6 flex items-center justify-between pb-4 z-50">
        <NavButton
          icon="explore"
          label="探索"
          active={activeTab === TabType.EXPLORE}
          onClick={() => switchTab(TabType.EXPLORE)}
        />
        <NavButton
          icon="landscape"
          label="印章"
          active={activeTab === TabType.STAMPS}
          onClick={() => switchTab(TabType.STAMPS)}
        />
        <NavButton
          icon="bar_chart"
          label="榜单"
          active={activeTab === TabType.RANKING}
          onClick={() => switchTab(TabType.RANKING)}
        />
        <NavButton
          icon="person"
          label="我的"
          active={activeTab === TabType.PROFILE}
          onClick={() => switchTab(TabType.PROFILE)}
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center gap-1 transition-all flex-1 ${active ? 'text-primary' : 'text-gray-500'}`}
  >
    <div className={`relative ${active ? 'bg-primary/10 rounded-full p-2 mb-[-8px] mt-[-8px]' : ''}`}>
      <span className={`material-symbols-outlined text-2xl ${active ? 'font-variation-settings-fill animate-pulse' : ''}`}>
        {icon}
      </span>
      {active && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full shadow-neon"></div>
      )}
    </div>
    {!active && <span className="text-[10px] font-bold tracking-wider">{label}</span>}
    {active && <span className="text-[10px] font-black tracking-wider text-primary mt-1">{label}</span>}
  </button>
);

export default App;
