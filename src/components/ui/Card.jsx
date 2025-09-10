import React from 'react';

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card transition-all duration-200';
  
  const variantClasses = {
    default: '',
    interactive: 'hover:shadow-lg cursor-pointer',
    elevated: 'shadow-lg border border-on-surface/10'
  };

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;