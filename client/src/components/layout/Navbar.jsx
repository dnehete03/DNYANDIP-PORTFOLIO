import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  FileDown,
  ChevronRight,
  Palette,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import Button from '../ui/Button';
import { useTheme } from '../../context/ThemeContext';

const NAV_LINKS = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Dashboards', href: '#dashboards' },
  { name: 'Training', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [themePickerOpen, setThemePickerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { accent, setAccent, accents } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPos = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch((err) => {
          console.warn('Fullscreen request blocked:', err.message);
        });
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch((err) => {
          console.warn('Exit fullscreen failed:', err.message);
        });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-xl bg-slate-950/80 border-b border-white/[0.08] py-3 shadow-xl shadow-black/40'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-500 p-[1.5px] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="font-heading font-bold text-base bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  DN
                </span>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="font-heading font-bold text-white text-base tracking-tight group-hover:text-purple-300 transition-colors">
                Dnyandip Nehete
              </span>
              <span className="block text-[10px] text-cyan-400 font-medium tracking-widest uppercase">
                Aspiring Data Analyst
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/[0.06]">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-purple-600/30 border border-purple-500/40 shadow-sm shadow-purple-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Fullscreen, Theme, Resume, Mobile Drawer */}
          <div className="flex items-center gap-2">
            {/* Fullscreen Toggle Button */}
            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit Full Screen' : 'View Full Screen'}
              aria-label="Toggle Fullscreen"
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-purple-600/20 text-slate-300 hover:text-white border border-white/10 hover:border-purple-500/30 transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4 text-cyan-400" />
              ) : (
                <Maximize2 className="w-4 h-4 text-purple-400" />
              )}
            </button>

            {/* Theme Accent Picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setThemePickerOpen(!themePickerOpen)}
                aria-label="Customize accent color"
                title="Change Theme Accent"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
              >
                <Palette className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {themePickerOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="absolute right-0 mt-2 p-2 w-44 rounded-xl bg-slate-900 border border-white/15 shadow-2xl backdrop-blur-xl z-50"
                  >
                    <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider px-2 py-1">
                      Accent Theme
                    </div>
                    {Object.entries(accents).map(([key, val]) => (
                      <button
                        key={key}
                        onClick={() => {
                          setAccent(key);
                          setThemePickerOpen(false);
                        }}
                        className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                          accent === key
                            ? 'bg-purple-500/20 text-white'
                            : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: val.primary }}
                        />
                        <span>{val.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Resume Button */}
            <a
              href="/resume/Dnyandip_Nehete_Resume.pdf"
              download
              className="hidden sm:inline-flex"
            >
              <Button
                variant="primary"
                size="sm"
                icon={FileDown}
                iconPosition="left"
              >
                Resume
              </Button>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-slate-950/95 border-b border-white/10 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-5 py-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}
              <div className="pt-4 border-t border-white/10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="p-3 rounded-xl bg-white/[0.06] text-slate-300 flex items-center justify-center flex-1 text-xs font-semibold gap-2 border border-white/10"
                >
                  <Maximize2 className="w-4 h-4 text-purple-400" />
                  <span>Toggle Full Screen</span>
                </button>
                <a
                  href="/resume/Dnyandip_Nehete_Resume.pdf"
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1"
                >
                  <Button
                    variant="primary"
                    size="md"
                    icon={FileDown}
                    className="w-full"
                  >
                    Resume
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
