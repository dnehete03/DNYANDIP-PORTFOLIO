import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import HeroScene3D from '../../components/animations/HeroScene3D';
import { personalInfo } from '../../data/portfolioData';

const rotatingSubtitles = [
  'Aspiring Data Analyst',
  'Data Science with AI & ML Trainee',
  'Power BI & Excel Dashboard Developer',
  'SQL & Python Data Learner',
];

export const Hero = ({ profile = personalInfo }) => {
  const [currentSubtitleIndex, setCurrentSubtitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSubtitleIndex((prev) => (prev + 1) % rotatingSubtitles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] lg:h-[100dvh] flex items-center justify-center pt-20 pb-6 lg:pt-16 lg:pb-4 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Cyber subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370f_1px,transparent_1px),linear-gradient(to_bottom,#1f29370f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center">
          {/* Left Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-4 xl:space-y-5">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide bg-purple-500/10 border border-purple-500/20 text-purple-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{profile.availability || 'Available for Full-Time Roles & Opportunities'}</span>
            </motion.div>

            {/* Name & Identity */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="space-y-1.5"
            >
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-cyan-400 font-heading">
                Hi, I'm {profile.name}
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-heading font-extrabold text-white tracking-tight leading-[1.08]">
                Aspiring Data <br />
                <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                  Analyst &amp; Scientist
                </span>
              </h1>

              {/* Animated Rotating Subtitle */}
              <div className="h-11 sm:h-12 flex items-center justify-center lg:justify-start pt-2">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 shadow-lg shadow-purple-950/40 backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-r from-purple-400 to-cyan-400" />
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentSubtitleIndex}
                      initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="text-base sm:text-lg md:text-xl font-heading font-bold bg-gradient-to-r from-purple-300 via-indigo-200 to-cyan-300 bg-clip-text text-transparent tracking-wide"
                    >
                      {rotatingSubtitles[currentSubtitleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Bio description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed"
            >
              {profile.bio ||
                'Aspiring Data Analyst and Data Scientist with an Integrated MCA (CGPA 8.94/10) and hands-on experience in SQL, Python, Power BI, Tableau, and MS Excel. Currently pursuing Data Science with AI and ML training at Yes Infotech, Pune.'}
            </motion.p>

            {/* Floating Tech Chips */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 pt-1"
            >
              {[
                'SQL',
                'Python (Basic)',
                'Power BI & DAX',
                'Tableau',
                'MS Excel',
                'Pivot Tables & Slicers',
                'MySQL & PostgreSQL',
                'Pandas & NumPy',
                'Scikit-learn (Basics)',
              ].map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.04] text-slate-300 border border-white/10 hover:border-purple-400/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2"
            >
              <a href="#projects" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  iconPosition="right"
                  className="w-full sm:w-auto px-6 py-3"
                >
                  View Featured Projects
                </Button>
              </a>

              <a
                href={profile.resumeUrl || '/resume/Dnyandip_Nehete_Resume.pdf'}
                download
                className="w-full sm:w-auto"
              >
                <Button
                  variant="glass"
                  size="md"
                  icon={FileDown}
                  iconPosition="left"
                  className="w-full sm:w-auto px-6 py-3"
                >
                  Download Resume
                </Button>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start gap-3 pt-2 text-slate-400"
            >
              <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold mr-1">
                Connect
              </span>
              <a
                href={profile.github || profile.socials?.github || 'https://github.com/dnehete03'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-purple-600/20 text-slate-300 hover:text-white border border-white/10 hover:border-purple-500/40 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin || profile.socials?.linkedin || 'https://www.linkedin.com/in/dnyandip-nehete-229a76360'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-cyan-600/20 text-slate-300 hover:text-white border border-white/10 hover:border-cyan-500/40 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email || 'dnyandip40@gmail.com'}`}
                aria-label="Email Dnyandip"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-purple-600/20 text-slate-300 hover:text-white border border-white/10 hover:border-purple-500/40 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Profile Presentation with Centered 3D Ambient Halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex items-center justify-center relative w-full pt-8 lg:pt-0"
          >
            {/* Center Stage for 3D Halo + Portrait */}
            <div className="relative w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[380px] xl:max-w-[400px] aspect-square flex items-center justify-center group">
              {/* Centered Background 3D Scene - Pure Axial Rotation, Zero Drift */}
              <div className="absolute -inset-10 sm:-inset-14 lg:-inset-16 -z-10 pointer-events-none flex items-center justify-center opacity-80">
                <HeroScene3D />
              </div>

              {/* Ambient Radial Pulsing Glow centered behind portrait */}
              <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-tr from-purple-600/35 via-indigo-600/25 to-cyan-500/35 rounded-full blur-2xl -z-20 opacity-75 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Subtle Concentric Orbital Ring */}
              <div className="absolute -inset-3 sm:-inset-4 rounded-3xl sm:rounded-[2.4rem] border border-dashed border-purple-500/30 -z-10 pointer-events-none animate-[spin_40s_linear_infinite]" />

              {/* Unified Floating Portrait Box with Badges */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                className="relative w-full h-full"
              >
                {/* Floating Top Badge */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.5 }}
                  className="absolute -top-3.5 left-3 sm:-top-4 sm:left-4 z-30 px-3.5 py-1.5 rounded-full bg-slate-900/95 border border-purple-500/50 backdrop-blur-md shadow-xl shadow-purple-950/70 flex items-center gap-2 text-xs font-semibold text-purple-300"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Aspiring Data Analyst</span>
                </motion.div>

                {/* Floating Bottom Status Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.5 }}
                  className="absolute -bottom-3.5 right-3 sm:-bottom-4 sm:right-4 z-30 px-3.5 py-1.5 rounded-full bg-slate-900/95 border border-emerald-500/50 backdrop-blur-md shadow-xl shadow-emerald-950/70 flex items-center gap-2 text-xs font-semibold text-emerald-400"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Available for Hire</span>
                </motion.div>

                {/* Portrait Frame Container */}
                <div className="relative w-full h-full p-[3px] rounded-3xl sm:rounded-[2.25rem] bg-gradient-to-tr from-purple-500/80 via-indigo-500/50 to-cyan-400/80 shadow-2xl shadow-purple-950/70 transition-transform duration-500 group-hover:scale-[1.02]">
                  <div className="relative w-full h-full rounded-[calc(1.5rem-3px)] sm:rounded-[calc(2.25rem-3px)] overflow-hidden bg-gradient-to-b from-[#140e2b] via-[#0d091e] to-[#070510] border border-white/10">
                    {/* Inner subtle glow for transparent PNG depth */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(168,85,247,0.22),transparent_70%)] pointer-events-none" />

                    <img
                      src={profile.avatar || '/images/dnyandip-profile.png'}
                      alt={`${profile.name || 'Dnyandip Subhash Nehete'} - Aspiring Data Analyst & Data Scientist`}
                      className="w-full h-full object-cover object-top filter brightness-[1.02] contrast-[1.02] transition-transform duration-700 group-hover:scale-105"
                      loading="eager"
                    />

                    {/* Gradient shade at bottom for seamless portrait finish */}
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
