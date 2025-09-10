import React from 'react';
import { Clock, TrendingUp } from 'lucide-react';

const StakingTierSelector = ({ tiers, selectedTier, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      {tiers.map((tier) => (
        <button
          key={tier.days}
          onClick={() => onSelect(tier)}
          className={`p-4 sm:p-6 rounded-lg border-2 transition-all duration-200 text-left ${
            selectedTier?.days === tier.days
              ? 'border-primary bg-primary/10'
              : 'border-on-surface/20 bg-surface/50 hover:border-primary/50'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className={`w-8 h-8 rounded-full ${tier.color} flex items-center justify-center`}>
                <Clock className="w-4 h-4 text-white" />
              </div>
              <div className="text-right">
                <p className="text-lg sm:text-xl font-bold text-accent">{tier.apy}%</p>
                <p className="text-xs text-on-surface/60">APY</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-sm sm:text-base">{tier.days} Days</h3>
              <p className="text-xs text-on-surface/60">Lock Period</p>
            </div>
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-on-surface/60">Min Stake:</span>
              <span className="font-medium">{tier.minStake} PUMP</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default StakingTierSelector;