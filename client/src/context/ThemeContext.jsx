import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ACCENTS = {
  purple: {
    name: 'Electric Purple',
    primary: '#8B5CF6',
    secondary: '#06B6D4',
    glow: 'rgba(139, 92, 246, 0.4)',
    border: 'rgba(139, 92, 246, 0.3)',
    badgeClass: 'text-purple-400 border-purple-500/30 bg-purple-500/10',
    buttonGrad: 'from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500',
  },
  cyan: {
    name: 'Neon Cyan',
    primary: '#06B6D4',
    secondary: '#8B5CF6',
    glow: 'rgba(6, 182, 212, 0.4)',
    border: 'rgba(6, 182, 212, 0.3)',
    badgeClass: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    buttonGrad: 'from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500',
  },
  emerald: {
    name: 'Cyber Emerald',
    primary: '#10B981',
    secondary: '#06B6D4',
    glow: 'rgba(16, 185, 129, 0.4)',
    border: 'rgba(16, 185, 129, 0.3)',
    badgeClass: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    buttonGrad: 'from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500',
  },
};

export const ThemeProvider = ({ children }) => {
  const [accent, setAccent] = useState(() => {
    return localStorage.getItem('dn_portfolio_accent') || 'purple';
  });

  useEffect(() => {
    localStorage.setItem('dn_portfolio_accent', accent);
  }, [accent]);

  return (
    <ThemeContext.Provider
      value={{
        accent,
        setAccent,
        currentAccent: ACCENTS[accent] || ACCENTS.purple,
        accents: ACCENTS,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
