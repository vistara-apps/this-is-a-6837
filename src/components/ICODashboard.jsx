import React, { useState } from 'react';
import { Calendar, Users, Target, TrendingUp, ExternalLink } from 'lucide-react';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';

const ICODashboard = () => {
  const [selectedICO, setSelectedICO] = useState(null);
  const [investAmount, setInvestAmount] = useState('');

  const activeICOs = [
    {
      id: 1,
      projectName: 'DeFi Nexus',
      tokenName: 'NEXUS',
      tokenSymbol: 'NXS',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      fundsRaised: 2500000,
      targetFunds: 5000000,
      participants: 1247,
      tokenPrice: 0.5,
      description: 'Next-generation DeFi protocol for cross-chain yield farming',
      category: 'DeFi'
    },
    {
      id: 2,
      projectName: 'GameVerse',
      tokenName: 'GAME',
      tokenSymbol: 'GMV',
      startDate: '2024-01-20',
      endDate: '2024-02-28',
      fundsRaised: 1800000,
      targetFunds: 3000000,
      participants: 892,
      tokenPrice: 0.25,
      description: 'Metaverse gaming platform with play-to-earn mechanics',
      category: 'Gaming'
    },
    {
      id: 3,
      projectName: 'EcoChain',
      tokenName: 'ECO',
      tokenSymbol: 'ECO',
      startDate: '2024-02-01',
      endDate: '2024-03-01',
      fundsRaised: 750000,
      targetFunds: 2000000,
      participants: 456,
      tokenPrice: 0.1,
      description: 'Carbon-neutral blockchain for environmental sustainability',
      category: 'Sustainability'
    }
  ];

  const handleInvest = () => {
    if (!selectedICO || !investAmount) return;
    
    // Simulate investment transaction
    alert(`You have successfully invested $${investAmount} in ${selectedICO.projectName}!`);
    setInvestAmount('');
    setSelectedICO(null);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* ICO Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6">
          <div className="text-center">
            <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold">{activeICOs.length}</p>
            <p className="text-sm text-on-surface/60">Active ICOs</p>
          </div>
        </Card>
        
        <Card className="p-4 sm:p-6">
          <div className="text-center">
            <Target className="w-8 h-8 text-accent mx-auto mb-2" />
            <p className="text-2xl font-bold">
              ${(activeICOs.reduce((sum, ico) => sum + ico.fundsRaised, 0) / 1000000).toFixed(1)}M
            </p>
            <p className="text-sm text-on-surface/60">Total Raised</p>
          </div>
        </Card>
        
        <Card className="p-4 sm:p-6">
          <div className="text-center">
            <Users className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-bold">
              {activeICOs.reduce((sum, ico) => sum + ico.participants, 0).toLocaleString()}
            </p>
            <p className="text-sm text-on-surface/60">Investors</p>
          </div>
        </Card>
        
        <Card className="p-4 sm:p-6">
          <div className="text-center">
            <Calendar className="w-8 h-8 text-destructive mx-auto mb-2" />
            <p className="text-2xl font-bold">15</p>
            <p className="text-sm text-on-surface/60">Avg Days Left</p>
          </div>
        </Card>
      </div>

      {/* Active ICOs Grid */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold mb-6">Active ICOs</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {activeICOs.map((ico) => {
            const progress = (ico.fundsRaised / ico.targetFunds) * 100;
            const daysLeft = Math.ceil((new Date(ico.endDate) - new Date()) / (1000 * 60 * 60 * 24));
            
            return (
              <Card key={ico.id} className="p-4 sm:p-6 hover:shadow-lg transition-all duration-200">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{ico.projectName}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="bg-primary px-2 py-1 rounded text-xs font-medium">
                          {ico.tokenSymbol}
                        </span>
                        <span className="bg-surface px-2 py-1 rounded text-xs">
                          {ico.category}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedICO(ico)}
                      className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-all"
                    >
                      Invest
                    </button>
                  </div>
                  
                  {/* Description */}
                  <p className="text-sm text-on-surface/70">{ico.description}</p>
                  
                  {/* Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Funding Progress</span>
                      <span className="text-sm text-accent">{progress.toFixed(1)}%</span>
                    </div>
                    <ProgressBar progress={progress} variant="success" />
                    <div className="flex justify-between text-xs text-on-surface/60 mt-1">
                      <span>${(ico.fundsRaised / 1000000).toFixed(1)}M raised</span>
                      <span>${(ico.targetFunds / 1000000).toFixed(1)}M goal</span>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-lg font-semibold">${ico.tokenPrice}</p>
                      <p className="text-xs text-on-surface/60">Token Price</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold">{ico.participants}</p>
                      <p className="text-xs text-on-surface/60">Participants</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold">{daysLeft}</p>
                      <p className="text-xs text-on-surface/60">Days Left</p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Investment Modal */}
      {selectedICO && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6 animate-slide-up">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold">Invest in {selectedICO.projectName}</h3>
                <p className="text-sm text-on-surface/60 mt-1">{selectedICO.description}</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Investment Amount (USD)</label>
                  <input
                    type="number"
                    value={investAmount}
                    onChange={(e) => setInvestAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                </div>
                
                {investAmount && (
                  <div className="bg-surface/50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Token Price:</span>
                      <span>${selectedICO.tokenPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tokens Received:</span>
                      <span className="font-medium text-accent">
                        {(parseFloat(investAmount) / selectedICO.tokenPrice).toFixed(2)} {selectedICO.tokenSymbol}
                      </span>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setSelectedICO(null);
                    setInvestAmount('');
                  }}
                  className="flex-1 bg-surface text-on-surface py-3 rounded-lg font-medium hover:bg-surface/80 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvest}
                  disabled={!investAmount}
                  className="flex-1 bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  Invest Now
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ICODashboard;