import React from 'react';

export const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  onClick = null,
  glow = false,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl
        backdrop-blur-xl bg-slate-900/40 
        border border-white/10
        transition-all duration-300
        ${hoverEffect ? 'hover:border-purple-500/40 hover:bg-slate-900/60 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-950/40' : ''}
        ${glow ? 'shadow-lg shadow-purple-900/20 border-purple-500/30' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Subtle top glare highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
      {children}
    </div>
  );
};

export default GlassCard;
