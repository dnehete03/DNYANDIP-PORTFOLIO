import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ACCENTS = {
  cobalt: {
    name: 'Analytical Cobalt',
    primary: '#0EA5E9',
    primaryLight: '#38BDF8',
    secondary: '#14B8A6',
    secondaryLight: '#2DD4BF',
    glow: 'rgba(14, 165, 233, 0.25)',
    border: 'rgba(56, 189, 248, 0.28)',
    badgeClass: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
    buttonGrad: 'from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500',
  },
  teal: {
    name: 'Emerald Teal',
    primary: '#14B8A6',
    primaryLight: '#2DD4BF',
    secondary: '#10B981',
    secondaryLight: '#34D399',
    glow: 'rgba(20, 184, 166, 0.25)',
    border: 'rgba(45, 212, 191, 0.28)',
    badgeClass: 'text-teal-400 border-teal-500/30 bg-teal-500/10',
    buttonGrad: 'from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500',
  },
  slate: {
    name: 'Executive Indigo',
    primary: '#6366F1',
    primaryLight: '#818CF8',
    secondary: '#0EA5E9',
    secondaryLight: '#38BDF8',
    glow: 'rgba(99, 102, 241, 0.25)',
    border: 'rgba(129, 140, 248, 0.28)',
    badgeClass: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
    buttonGrad: 'from-indigo-600 to-slate-700 hover:from-indigo-500 hover:to-slate-600',
  },
};

export const ThemeProvider = ({ children }) => {
  const [accent, setAccent] = useState(() => {
    const stored = localStorage.getItem('dn_portfolio_accent');
    const resolved = stored && ACCENTS[stored] ? stored : 'cobalt';
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-accent', resolved);
    }
    return resolved;
  });

  useEffect(() => {
    const resolved = ACCENTS[accent] ? accent : 'cobalt';
    localStorage.setItem('dn_portfolio_accent', resolved);
    document.documentElement.setAttribute('data-accent', resolved);
  }, [accent]);

  return (
    <ThemeContext.Provider
      value={{
        accent,
        setAccent,
        currentAccent: ACCENTS[accent] || ACCENTS.cobalt,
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
