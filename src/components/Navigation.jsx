import React from 'react';
import { Coins, BarChart3, Shield, Code, UserCheck } from 'lucide-react';

const Navigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'staking', label: 'Staking', icon: Coins },
    { id: 'ico', label: 'ICOs', icon: BarChart3 },
    { id: 'escrow', label: 'Escrow', icon: Shield },
    { id: 'deploy', label: 'Deploy', icon: Code },
    { id: 'kyc', label: 'KYC', icon: UserCheck },
  ];

  return (
    <nav className="my-6 sm:my-8">
      <div className="flex space-x-1 bg-surface rounded-lg p-1 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-md transition-all duration-200 min-w-0 flex-shrink-0 ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-md'
                  : 'text-on-surface/70 hover:text-on-surface hover:bg-on-surface/5'
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm font-medium whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;