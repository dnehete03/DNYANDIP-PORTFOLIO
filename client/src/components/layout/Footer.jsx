import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070B12] border-t border-slate-800/80 pt-16 pb-12 overflow-hidden">
      {/* Top subtle divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-teal-400 p-[1.5px]">
                <div className="w-full h-full bg-[#090D16] rounded-[10px] flex items-center justify-center">
                  <span className="font-heading font-bold text-base bg-gradient-to-r from-sky-300 to-teal-300 bg-clip-text text-transparent">
                    DN
                  </span>
                </div>
              </div>
              <div>
                <span className="font-heading font-bold text-slate-50 text-lg tracking-tight">
                  Dnyandip Nehete
                </span>
                <span className="block text-xs text-sky-400 font-medium">
                  MERN Stack Developer &amp; Data Analyst
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              Building full-stack MERN web applications and turning raw data into clear business insights with SQL, Python, Power BI, Tableau, and MS Excel dashboards.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/dnehete03"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-slate-900/70 hover:bg-sky-500/15 text-slate-300 hover:text-white border border-slate-800 hover:border-sky-500/40 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/dnyandip-nehete-229a76360"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-slate-900/70 hover:bg-teal-500/15 text-slate-300 hover:text-white border border-slate-800 hover:border-teal-500/40 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:dnyandip40@gmail.com"
                aria-label="Email"
                className="p-2.5 rounded-xl bg-slate-900/70 hover:bg-sky-500/15 text-slate-300 hover:text-white border border-slate-800 hover:border-sky-500/40 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4 font-heading">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#about" className="hover:text-sky-400 transition-colors">
                  About Journey
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-sky-400 transition-colors">
                  Core Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-sky-400 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#dashboards" className="hover:text-sky-400 transition-colors">
                  BI &amp; Excel Dashboards
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-sky-400 transition-colors">
                  Get in Touch
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4 font-heading">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <p className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-slate-200 font-medium">Open to Work • Immediate Joining</span>
              </p>
              <p className="text-xs text-slate-400">
                Actively looking for entry-level opportunities
              </p>
              <p>
                <a
                  href="mailto:dnyandip40@gmail.com"
                  className="text-sky-400 hover:underline break-all"
                >
                  dnyandip40@gmail.com
                </a>
              </p>
              <p className="text-xs text-slate-500">
                Pune, Maharashtra, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Dnyandip Nehete. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5">
            <span>Crafted with React, Tailwind CSS, Three.js &amp; Express</span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
