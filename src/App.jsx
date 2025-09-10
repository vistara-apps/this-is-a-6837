import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import Navigation from './components/Navigation';
import StakingDashboard from './components/StakingDashboard';
import ICODashboard from './components/ICODashboard';
import EscrowManager from './components/EscrowManager';
import ContractDeployer from './components/ContractDeployer';
import KYCManager from './components/KYCManager';

function App() {
  const [activeTab, setActiveTab] = useState('staking');
  const { isConnected } = useAccount();

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'staking':
        return <StakingDashboard />;
      case 'ico':
        return <ICODashboard />;
      case 'escrow':
        return <EscrowManager />;
      case 'deploy':
        return <ContractDeployer />;
      case 'kyc':
        return <KYCManager />;
      default:
        return <StakingDashboard />;
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Header />
      <div className="max-w-screen-lg mx-auto px-4 sm:px-6">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="bg-surface rounded-lg p-8 sm:p-12 shadow-card max-w-md mx-auto">
              <h2 className="text-2xl sm:text-3xl font-semibold mb-4">Welcome to PUMP Staking Hub</h2>
              <p className="text-on-surface/70 mb-8 text-sm sm:text-base">
                Connect your Base Wallet to start staking PUMP tokens, participate in ICOs, and manage your investments.
              </p>
              <ConnectButton />
            </div>
          </div>
        ) : (
          <>
            <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
            <main className="pb-8">
              {renderActiveComponent()}
            </main>
          </>
        )}
      </div>
    </div>
  );
}

export default App;