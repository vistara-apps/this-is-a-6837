import React from 'react';

const ProgressBar = ({ progress, variant = 'success', className = '' }) => {
  const variantClasses = {
    success: 'bg-accent',
    warning: 'bg-yellow-500',
    disabled: 'bg-on-surface/20'
  };

  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className={`w-full bg-on-surface/10 rounded-full h-2 ${className}`}>
      <div
        className={`h-2 rounded-full transition-all duration-300 ${variantClasses[variant]}`}
        style={{ width: `${clampedProgress}%` }}
      />
    </div>
  );
};

export default ProgressBar;