import React from 'react';
import { House, Zap, Trophy, Users, Wallet } from 'lucide-react';

export type TabType = 'home' | 'earn' | 'top' | 'invite' | 'withdraw';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home' as TabType, label: 'Home', icon: House },
    { id: 'earn' as TabType, label: 'Earn', icon: Zap },
    { id: 'top' as TabType, label: 'Top', icon: Trophy },
    { id: 'invite' as TabType, label: 'Invite', icon: Users },
    { id: 'withdraw' as TabType, label: 'Withdraw', icon: Wallet },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#1e1e2d]/95 backdrop-blur-lg border-t border-white/10 px-2 py-2 max-w-[450px] mx-auto">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 relative ${
                isActive
                  ? 'text-[#74a0f6]'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-[#5856d6]/20 text-[#74a0f6] scale-105' : ''
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              </div>
              <span className={`text-[11px] mt-0.5 font-medium ${isActive ? 'text-[#74a0f6] font-semibold' : ''}`}>
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute -top-1 w-1.5 h-1.5 bg-[#74a0f6] rounded-full shadow-[0_0_8px_#74a0f6]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
