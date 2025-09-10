import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp } from 'lucide-react';

const Header = () => {
  return (
    <header className="border-b border-on-surface/10 backdrop-blur-sm bg-surface/50 sticky top-0 z-50">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary rounded-lg p-2">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold">PUMP Staking Hub</h1>
              <p className="text-xs sm:text-sm text-on-surface/60">Boost your PUMP tokens</p>
            </div>
          </div>
          <div className="hidden sm:block">
            <ConnectButton />
          </div>
        </div>
        <div className="sm:hidden mt-4">
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;