import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Table,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  Layers,
  ArrowUpRight,
  Filter,
  Github,
  Sparkles,
  MapPin,
  Calendar,
  Award,
} from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import ProjectModal from '../../components/cards/ProjectModal';
import { verifiedProjects } from '../../data/portfolioData';

export const Dashboards = ({ projects = verifiedProjects }) => {
  const [selectedDashboard, setSelectedDashboard] = useState(null);

  // Filter Excel Dashboards and Data Analytics projects
  const dashboardProjects = projects.filter(
    (p) => p.category === 'excel-dashboard' || p.category === 'data-analytics'
  );

  return (
    <section id="dashboards" className="py-24 relative overflow-hidden bg-slate-950/60">
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionTitle
          badge="Business Intelligence"
          title="Interactive Excel & Power BI"
          highlight="Dashboards"
          subtitle="Transforming complex tabular datasets into intuitive executive decision models, dynamic PivotTables, DAX-based KPIs, and visual insights."
        />

        <div className="space-y-12">
          {dashboardProjects.map((dashboard, index) => {
            const techniques = dashboard.excelFeatures || dashboard.excelTechniques || [];
            const isExcel = dashboard.isExcelProject ?? dashboard.slug?.includes('excel');
            return (
              <GlassCard
                key={dashboard._id || dashboard.id || index}
                className="p-6 md:p-8 lg:p-10 border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Visual Preview */}
                  <div
                    onClick={() => setSelectedDashboard(dashboard)}
                    className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-950 group cursor-pointer relative shadow-xl shadow-slate-950/50"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {dashboard.image ? (
                        <img
                          src={dashboard.image}
                          alt={dashboard.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col justify-center items-center p-6 bg-gradient-to-br from-slate-900 via-purple-950/35 to-slate-950">
                          <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3">
                            <BarChart3 className="w-6 h-6" />
                          </div>
                          <h4 className="font-heading font-bold text-white text-base sm:text-lg text-center">
                            {dashboard.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 text-center max-w-xs">
                            {dashboard.primaryTool || 'Business Intelligence'} • Interactive Visuals &amp; Slicers
                          </p>
                          {dashboard.chartsAndVisualizations && (
                            <div className="mt-4 flex flex-wrap justify-center gap-1.5 max-w-sm">
                              {dashboard.chartsAndVisualizations.map((c, cIdx) => (
                                <span
                                  key={cIdx}
                                  className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white/[0.04] text-emerald-300 border border-emerald-500/20"
                                >
                                  {c.type}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 backdrop-blur-md flex items-center gap-1.5">
                          {isExcel ? <Table className="w-3.5 h-3.5" /> : <BarChart3 className="w-3.5 h-3.5" />}
                          <span>{dashboard.primaryTool || 'Microsoft Excel'}</span>
                        </span>
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                          Data Analytics
                        </span>
                      </div>

                      {/* GitHub Icon (Top Right) */}
                      {dashboard.githubUrl && (
                        <a
                          href={dashboard.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 hover:bg-emerald-500 text-slate-300 hover:text-slate-950 border border-white/10 hover:border-emerald-400 transition-all shadow-lg backdrop-blur-md z-20 group/git"
                          aria-label="View on GitHub"
                          title="View on GitHub"
                        >
                          <Github className="w-4 h-4 transition-transform group-hover/git:scale-110" />
                        </a>
                      )}

                      {/* Hover action overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/40 backdrop-blur-xs">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-950/60 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                          <span>Click to Inspect Full Dashboard</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      {/* Bottom preview info */}
                      {(dashboard.previewTagLeft || dashboard.previewTagRight || isExcel) && (
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-300">
                          <span className="font-medium text-emerald-300 bg-slate-950/70 px-2.5 py-1 rounded-lg border border-white/10 backdrop-blur-md">
                            {dashboard.previewTagLeft || '197,430 Records • 28 Indian States'}
                          </span>
                          <span className="text-slate-400 bg-slate-950/70 px-2 py-1 rounded-lg border border-white/10 backdrop-blur-md">
                            {dashboard.previewTagRight || '7 Pivot Tables'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Dashboard Details */}
                  <div className="lg:col-span-6 space-y-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold font-heading">
                          Data Analytics Case Study
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs text-slate-400 font-medium">
                          {dashboard.caseStudyLabel || 'Food Delivery Intelligence'}
                        </span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-heading font-bold text-white group-hover:text-emerald-300 transition-colors">
                        {dashboard.title}
                      </h3>

                      {dashboard.subtitle && (
                        <p className="text-sm font-medium text-emerald-400/90 mt-1">
                          {dashboard.subtitle}
                        </p>
                      )}

                      <p className="mt-3 text-slate-400 text-sm md:text-base leading-relaxed">
                        {dashboard.description}
                      </p>
                    </div>

                    {/* Quick Metric Scorecards */}
                    {dashboard.metrics && dashboard.metrics.length > 0 && (
                      <div className={`grid ${dashboard.metrics.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-2.5 pt-1`}>
                        {dashboard.metrics.slice(0, dashboard.metrics.length === 4 ? 4 : 3).map((metric, mIdx) => (
                          <div
                            key={mIdx}
                            className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center"
                          >
                            <div className="text-sm md:text-base font-heading font-bold text-emerald-400">
                              {metric.value}
                            </div>
                            <div className="text-[11px] text-slate-400 mt-0.5">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Techniques & Modeling Grid */}
                    {techniques && techniques.length > 0 && (
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 block mb-2.5">
                          {dashboard.architectureHeading || 'Excel Architecture & Modeling'}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {techniques.slice(0, 4).map((tech, tIdx) => (
                            <div
                              key={tIdx}
                              className="flex items-start gap-2 text-xs text-slate-300"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="line-clamp-1">{tech}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action trigger */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedDashboard(dashboard)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-950/40 transition-all cursor-pointer font-heading tracking-wide"
                      >
                        <span>View Full Case Study &amp; Insights</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      {dashboard.githubUrl && (
                        <a
                          href={dashboard.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold bg-white/[0.05] hover:bg-emerald-500/20 text-slate-200 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/40 shadow-lg shadow-slate-950/40 transition-all cursor-pointer font-heading tracking-wide group/btn"
                        >
                          <Github className="w-4 h-4 text-emerald-400 group-hover/btn:scale-110 transition-transform" />
                          <span>View on GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })}

          {dashboardProjects.length === 0 && (
            <GlassCard className="p-10 md:p-14 text-center border-emerald-500/20 max-w-2xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4 text-emerald-400">
                <BarChart3 className="w-7 h-7" />
              </div>
              <h4 className="text-lg md:text-xl font-heading font-semibold text-white">
                Dashboard Showcase Ready for Uploads
              </h4>
              <p className="mt-2 text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
                Section prepared for upcoming business intelligence models, Power BI visual case studies, and interactive analytical dashboards.
              </p>
            </GlassCard>
          )}
        </div>
      </div>

      {selectedDashboard && (
        <ProjectModal
          project={selectedDashboard}
          onClose={() => setSelectedDashboard(null)}
        />
      )}
    </section>
  );
};

export default Dashboards;
