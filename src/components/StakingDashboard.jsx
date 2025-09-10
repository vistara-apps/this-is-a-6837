import React, { useState } from 'react';
import { TrendingUp, Clock, Award, DollarSign } from 'lucide-react';
import StakingTierSelector from './StakingTierSelector';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';

const StakingDashboard = () => {
  const [selectedTier, setSelectedTier] = useState(null);
  const [stakeAmount, setStakeAmount] = useState('');
  const [userStakes, setUserStakes] = useState([
    {
      id: 1,
      tier: 30,
      amount: 1000,
      apy: 12,
      startDate: '2024-01-15',
      endDate: '2024-02-14',
      status: 'active',
      rewards: 10.5
    },
    {
      id: 2,
      tier: 90,
      amount: 5000,
      apy: 25,
      startDate: '2024-01-01',
      endDate: '2024-04-01',
      status: 'active',
      rewards: 156.25
    }
  ]);

  const stakingTiers = [
    { days: 7, apy: 5, minStake: 100, color: 'bg-yellow-500' },
    { days: 30, apy: 12, minStake: 500, color: 'bg-primary' },
    { days: 90, apy: 25, minStake: 1000, color: 'bg-accent' }
  ];

  const totalStaked = userStakes.reduce((sum, stake) => sum + stake.amount, 0);
  const totalRewards = userStakes.reduce((sum, stake) => sum + stake.rewards, 0);

  const handleStake = () => {
    if (!selectedTier || !stakeAmount) return;
    
    const newStake = {
      id: Date.now(),
      tier: selectedTier.days,
      amount: parseFloat(stakeAmount),
      apy: selectedTier.apy,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + selectedTier.days * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'active',
      rewards: 0
    };
    
    setUserStakes([...userStakes, newStake]);
    setStakeAmount('');
    setSelectedTier(null);
    
    // Show success notification
    alert('Your PUMP tokens have been staked successfully!');
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-primary/20 rounded-lg p-2">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-on-surface/60">Total Staked</p>
              <p className="text-xl sm:text-2xl font-semibold">{totalStaked.toLocaleString()} PUMP</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4 sm:p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-accent/20 rounded-lg p-2">
              <Award className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-on-surface/60">Total Rewards</p>
              <p className="text-xl sm:text-2xl font-semibold">{totalRewards.toFixed(2)} PUMP</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4 sm:p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-yellow-500/20 rounded-lg p-2">
              <TrendingUp className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-on-surface/60">Active Stakes</p>
              <p className="text-xl sm:text-2xl font-semibold">{userStakes.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Staking Interface */}
      <Card className="p-4 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6">Stake PUMP Tokens</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3">Select Staking Tier</label>
            <StakingTierSelector
              tiers={stakingTiers}
              selectedTier={selectedTier}
              onSelect={setSelectedTier}
            />
          </div>
          
          {selectedTier && (
            <div className="space-y-4 animate-slide-up">
              <div>
                <label className="block text-sm font-medium mb-2">Amount to Stake</label>
                <div className="relative">
                  <input
                    type="number"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    placeholder={`Min: ${selectedTier.minStake} PUMP`}
                    className="w-full bg-surface border border-on-surface/20 rounded-lg px-4 py-3 text-on-surface placeholder-on-surface/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-sm text-on-surface/60">
                    PUMP
                  </span>
                </div>
                <p className="text-xs text-on-surface/60 mt-1">
                  Minimum stake: {selectedTier.minStake} PUMP
                </p>
              </div>
              
              <div className="bg-surface/50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Lock Period:</span>
                  <span className="font-medium">{selectedTier.days} days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>APY:</span>
                  <span className="font-medium text-accent">{selectedTier.apy}%</span>
                </div>
                {stakeAmount && (
                  <div className="flex justify-between text-sm">
                    <span>Estimated Rewards:</span>
                    <span className="font-medium text-primary">
                      {((parseFloat(stakeAmount) * selectedTier.apy / 100) * (selectedTier.days / 365)).toFixed(2)} PUMP
                    </span>
                  </div>
                )}
              </div>
              
              <button
                onClick={handleStake}
                disabled={!stakeAmount || parseFloat(stakeAmount) < selectedTier.minStake}
                className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Stake PUMP Tokens
              </button>
            </div>
          )}
        </div>
      </Card>

      {/* Active Stakes */}
      {userStakes.length > 0 && (
        <Card className="p-4 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-semibold mb-6">Your Active Stakes</h2>
          <div className="space-y-4">
            {userStakes.map((stake) => (
              <div key={stake.id} className="bg-surface/50 rounded-lg p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold">{stake.amount.toLocaleString()} PUMP</span>
                      <span className="bg-primary px-2 py-1 rounded text-xs font-medium">
                        {stake.tier} days
                      </span>
                    </div>
                    <p className="text-sm text-on-surface/60">
                      APY: {stake.apy}% • Rewards: {stake.rewards.toFixed(2)} PUMP
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-on-surface/60">Ends on</p>
                    <p className="font-medium">{new Date(stake.endDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-on-surface/60">Progress</span>
                    <span className="text-sm font-medium">
                      {Math.floor((Date.now() - new Date(stake.startDate)) / (24 * 60 * 60 * 1000))} / {stake.tier} days
                    </span>
                  </div>
                  <ProgressBar
                    progress={(Date.now() - new Date(stake.startDate)) / (new Date(stake.endDate) - new Date(stake.startDate)) * 100}
                    variant="success"
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};

export default StakingDashboard;