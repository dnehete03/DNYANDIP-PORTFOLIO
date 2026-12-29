import React from 'react';
import {
  Code2,
  Layers,
  Sparkles,
  Zap,
  CheckCircle,
} from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import { personalInfo } from '../../data/portfolioData';

export const About = ({ profile = personalInfo }) => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background subtle depth */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-sky-500/[0.05] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionTitle
          badge="About Me"
          title="Engineering Web Apps &"
          highlight="Actionable Insights"
          subtitle="Integrated MCA graduate (CGPA 8.94/10) combining full-stack MERN Stack development (MongoDB, Express.js, React.js, Node.js) with Data Analytics and Data Science (SQL, Python, Power BI, Tableau, MS Excel)."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bento Card 1: Core Summary (Spans 8 cols) */}
          <GlassCard className="md:col-span-8 p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
                <Code2 className="w-4 h-4" />
                <span>Professional Summary</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-tight leading-snug">
                MERN Stack Development &amp; Data-Driven Analytics
              </h3>
              <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed">
                {profile.about ||
                  'I am Dnyandip Subhash Nehete, an Integrated MCA graduate (CGPA 8.94/10) from the Institute of Management and Research, Jalgaon, based in Pune, India. I combine MERN Stack development skills (MongoDB, Express.js, React.js, Node.js, REST APIs, and responsive UI engineering) with practical Data Analytics skills across SQL, Python, Power BI, Tableau, and MS Excel, alongside ongoing Data Science with AI & ML training.'}
              </p>
              <p className="mt-3 text-slate-400 text-sm md:text-base leading-relaxed">
                On the software engineering side, I completed a Gen AI &amp; Frontend Internship at DigitalSpring, Pune, built the CodeCraft Projects full-stack marketplace (MERN + TypeScript with JWT auth), and worked as Frontend Developer on the 3PL Supply Chain Control Tower (React, TypeScript, FastAPI, PostgreSQL &amp; RAG chatbot). On the analytics side, I built the Swiggy Sales Analysis Dashboard (197,430 records in MS Excel), Mobile Sales Analysis Dashboard (Power BI &amp; DAX), and Sales &amp; Orders Analytics Dashboard (Power BI), while pursuing Data Science with AI &amp; ML training at Yes Infotech, Pune.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <span className="text-2xl font-heading font-bold text-sky-400">8.94 / 10</span>
                <p className="text-xs text-slate-400 mt-1">IMCA CGPA (2026)</p>
              </div>
              <div>
                <span className="text-2xl font-heading font-bold text-teal-400">MERN Stack</span>
                <p className="text-xs text-slate-400 mt-1">MongoDB, Express, React, Node</p>
              </div>
              <div>
                <span className="text-2xl font-heading font-bold text-emerald-400">BI &amp; Excel</span>
                <p className="text-xs text-slate-400 mt-1">Power BI, Tableau &amp; Excel</p>
              </div>
              <div>
                <span className="text-2xl font-heading font-bold text-slate-100">AI &amp; ML Trainee</span>
                <p className="text-xs text-slate-400 mt-1">Yes Infotech, Pune</p>
              </div>
            </div>
          </GlassCard>

          {/* Bento Card 2: Core Stack & Profile (Spans 4 cols) */}
          <GlassCard className="md:col-span-4 p-7 flex flex-col justify-between">
            <div>
              {/* Compact Author Profile Card */}
              <div className="flex items-center gap-3.5 mb-5 pb-5 border-b border-slate-800/80">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-sky-500/30 shadow-md shadow-black/40 shrink-0 bg-[#0B111E] p-0.5 bg-gradient-to-tr from-sky-500/30 to-teal-400/30">
                  <img
                    src={profile.avatar || '/images/dnyandip-profile.jpg'}
                    alt={profile.name || 'Dnyandip Subhash Nehete'}
                    className="w-full h-full object-cover object-top scale-[1.04] rounded-[14px]"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-heading font-bold text-slate-50 leading-tight">
                    {profile.shortName || profile.name}
                  </h4>
                  <p className="text-xs text-sky-400 font-medium mt-0.5">MERN Stack &amp; Aspiring Data Analyst</p>
                  <p className="text-[11px] text-slate-400">{profile.location || 'Pune, India'}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-400 mb-3">
                <Layers className="w-4 h-4" />
                <span>Specialized Focus</span>
              </div>
              <h4 className="text-xl font-heading font-bold text-white">
                Full Stack &amp; Analytics Synergy
              </h4>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Building responsive MERN web applications and REST APIs alongside interactive BI dashboards, SQL querying, and Python data science learning.
              </p>

              <div className="mt-6 space-y-2.5">
                {[
                  'MERN Stack (MongoDB, Express, React, Node.js)',
                  'REST APIs, TypeScript & JWT Authentication',
                  'MS Excel Dashboards (Pivot Tables & Slicers)',
                  'Power BI, DAX & Tableau Visual Analytics',
                  'SQL Querying (MySQL & PostgreSQL)',
                  'Python, Pandas, NumPy & Scikit-learn (Training)',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs text-sky-200">
              Applying analytical thinking and visual storytelling to solve real data problems.
            </div>
          </GlassCard>

          {/* Bento Card 3: Analytical Philosophy (Spans 6 cols) */}
          <GlassCard className="md:col-span-6 p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
              <Zap className="w-4 h-4" />
              <span>Approach</span>
            </div>
            <h4 className="text-lg font-heading font-bold text-white">
              Clean Code, REST APIs &amp; Data Storytelling
            </h4>
            <p className="mt-2 text-slate-400 text-sm leading-relaxed">
              Combining responsive React UI development, clean REST API &amp; database architecture, and accurate data cleaning, KPI reporting, and visual analysis.
            </p>
          </GlassCard>

          {/* Bento Card 4: Location & Availability (Spans 6 cols) */}
          <GlassCard className="md:col-span-6 p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Status</span>
            </div>
            <h4 className="text-lg font-heading font-bold text-white">
              Open to Work • Available for Immediate Joining
            </h4>
            <p className="mt-2 text-slate-400 text-sm leading-relaxed">
              Based in {profile.location || 'Pune, India'} and actively looking for entry-level opportunities across MERN Stack / Full Stack Development, Data Analytics, and Data Science.
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default About;
