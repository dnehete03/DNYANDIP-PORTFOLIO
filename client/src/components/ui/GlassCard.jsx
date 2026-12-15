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
        backdrop-blur-xl bg-[#101827]/85
        border border-slate-800/90
        shadow-sm shadow-black/25
        transition-all duration-300
        ${hoverEffect ? 'hover:border-sky-500/35 hover:bg-[#131D30]/95 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/40' : ''}
        ${glow ? 'shadow-lg shadow-black/40 border-sky-500/30' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Subtle top edge highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-400/15 to-transparent pointer-events-none" />
      {children}
    </div>
  );
};

export default GlassCard;
