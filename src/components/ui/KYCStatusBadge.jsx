import React from 'react';
import { CheckCircle, Clock, AlertTriangle, XCircle } from 'lucide-react';

const KYCStatusBadge = ({ status, size = 'normal' }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'verified':
        return {
          icon: CheckCircle,
          label: 'Verified',
          bgColor: 'bg-accent/20',
          textColor: 'text-accent',
          borderColor: 'border-accent/30'
        };
      case 'pending':
        return {
          icon: Clock,
          label: 'Pending',
          bgColor: 'bg-yellow-500/20',
          textColor: 'text-yellow-500',
          borderColor: 'border-yellow-500/30'
        };
      case 'rejected':
        return {
          icon: XCircle,
          label: 'Rejected',
          bgColor: 'bg-destructive/20',
          textColor: 'text-destructive',
          borderColor: 'border-destructive/30'
        };
      default:
        return {
          icon: AlertTriangle,
          label: 'Unverified',
          bgColor: 'bg-on-surface/10',
          textColor: 'text-on-surface/60',
          borderColor: 'border-on-surface/20'
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;
  
  const sizeClasses = {
    small: 'px-2 py-1 text-xs',
    normal: 'px-3 py-1 text-sm',
    large: 'px-4 py-2 text-base'
  };
  
  const iconSizes = {
    small: 'w-3 h-3',
    normal: 'w-4 h-4',
    large: 'w-5 h-5'
  };

  return (
    <div className={`
      inline-flex items-center space-x-2 rounded-full border font-medium
      ${config.bgColor} ${config.textColor} ${config.borderColor}
      ${sizeClasses[size]}
    `}>
      <Icon className={iconSizes[size]} />
      <span>{config.label}</span>
    </div>
  );
};

export default KYCStatusBadge;