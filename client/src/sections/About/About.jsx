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
      {/* Background radial soft light */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionTitle
          badge="About Me"
          title="Turning Raw Data Into"
          highlight="Actionable Insights"
          subtitle="Integrated MCA graduate (CGPA 8.94/10) with hands-on experience in SQL, Python, Power BI, Tableau, and MS Excel, currently pursuing Data Science with AI and ML training."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bento Card 1: Core Summary (Spans 8 cols) */}
          <GlassCard className="md:col-span-8 p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-purple-400 mb-3">
                <Code2 className="w-4 h-4" />
                <span>Professional Summary</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-tight leading-snug">
                Aspiring Data Analyst &amp; Data Scientist With Practical Dashboard Experience
              </h3>
              <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed">
                {profile.about ||
                  'I am Dnyandip Subhash Nehete, an Integrated MCA graduate (CGPA 8.94/10) from the Institute of Management and Research, Jalgaon, and an aspiring Data Analyst and Data Scientist based in Pune, India. I have hands-on experience with SQL, Python, Power BI, Tableau, and MS Excel, building interactive sales dashboards using Pivot Tables, DAX-based KPIs, Map Charts, and slicers to turn raw data into clear business insights.'}
              </p>
              <p className="mt-3 text-slate-400 text-sm md:text-base leading-relaxed">
                Through practical dashboard projects—including an interactive Swiggy Sales Analysis Dashboard in MS Excel covering 197,430 records and a Mobile Sales Analysis Dashboard in Power BI—I enjoy cleaning tabular datasets, tracking KPIs, and uncovering business trends. Currently pursuing Data Science with AI and ML training at Yes Infotech, Pune, I am strengthening my skills in Pandas, NumPy, Matplotlib, and Scikit-learn while seeking entry-level Data Analytics and Data Science opportunities.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <span className="text-2xl font-heading font-bold text-cyan-400">8.94 / 10</span>
                <p className="text-xs text-slate-400 mt-1">IMCA CGPA (2026)</p>
              </div>
              <div>
                <span className="text-2xl font-heading font-bold text-purple-400">BI &amp; Excel</span>
                <p className="text-xs text-slate-400 mt-1">Power BI, Tableau &amp; Excel</p>
              </div>
              <div>
                <span className="text-2xl font-heading font-bold text-emerald-400">SQL &amp; Python</span>
                <p className="text-xs text-slate-400 mt-1">MySQL, PostgreSQL &amp; Basics</p>
              </div>
              <div>
                <span className="text-2xl font-heading font-bold text-indigo-400">AI &amp; ML Trainee</span>
                <p className="text-xs text-slate-400 mt-1">Yes Infotech, Pune</p>
              </div>
            </div>
          </GlassCard>

          {/* Bento Card 2: Core Stack & Profile (Spans 4 cols) */}
          <GlassCard className="md:col-span-4 p-7 flex flex-col justify-between">
            <div>
              {/* Compact Author Profile Card */}
              <div className="flex items-center gap-3.5 mb-5 pb-5 border-b border-white/5">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-purple-500/30 shadow-lg shadow-purple-950/40 shrink-0 bg-slate-950 p-0.5 bg-gradient-to-tr from-purple-500/30 to-cyan-400/30">
                  <img
                    src={profile.avatar || '/images/dnyandip-profile.png'}
                    alt={profile.name || 'Dnyandip Subhash Nehete'}
                    className="w-full h-full object-cover object-top rounded-[14px]"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-heading font-bold text-white leading-tight">
                    {profile.shortName || profile.name}
                  </h4>
                  <p className="text-xs text-purple-400 font-medium mt-0.5">Aspiring Data Analyst &amp; Scientist</p>
                  <p className="text-[11px] text-slate-400">{profile.location || 'Pune, India'}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-3">
                <Layers className="w-4 h-4" />
                <span>Specialized Focus</span>
              </div>
              <h4 className="text-xl font-heading font-bold text-white">
                Analytics &amp; Data Learning
              </h4>
              <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                Transforming raw datasets into structured visual reports while building practical foundations in Python data science and machine learning.
              </p>

              <div className="mt-6 space-y-2.5">
                {[
                  'MS Excel Dashboards (Pivot Tables & Slicers)',
                  'Power BI & DAX-Based KPI Reporting',
                  'Interactive Dashboarding with Tableau',
                  'SQL Querying (MySQL & PostgreSQL)',
                  'Python, Pandas, NumPy & Scikit-learn (Training)',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-purple-300">
              ⚡ Applying analytical thinking and visual storytelling to solve real data problems.
            </div>
          </GlassCard>

          {/* Bento Card 3: Analytical Philosophy (Spans 6 cols) */}
          <GlassCard className="md:col-span-6 p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400 mb-2">
              <Zap className="w-4 h-4" />
              <span>Approach</span>
            </div>
            <h4 className="text-lg font-heading font-bold text-white">
              Data Cleaning, KPIs &amp; Visual Storytelling
            </h4>
            <p className="mt-2 text-slate-400 text-sm leading-relaxed">
              Focused on accurate data preparation, clear KPI reporting, trend analysis, and hands-on exercises with real datasets across Excel, Power BI, SQL, and Python.
            </p>
          </GlassCard>

          {/* Bento Card 4: Location & Availability (Spans 6 cols) */}
          <GlassCard className="md:col-span-6 p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Status</span>
            </div>
            <h4 className="text-lg font-heading font-bold text-white">
              Seeking Entry-Level Data Roles
            </h4>
            <p className="mt-2 text-slate-400 text-sm leading-relaxed">
              Based in {profile.location || 'Pune, India'} and seeking entry-level Data Analytics and Data Science opportunities to apply analytical and problem-solving skills.
            </p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default About;
