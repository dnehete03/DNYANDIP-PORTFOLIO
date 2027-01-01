import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  Table,
  Layers,
  Award,
  BarChart3,
  PieChart,
  Database,
  SlidersHorizontal,
  FileSpreadsheet,
  TrendingUp,
  Lightbulb,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CustomCursor from '../components/animations/CustomCursor';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { fetchProjectBySlug } from '../services/api';
import { verifiedProjects } from '../data/portfolioData';

export const ProjectDetailsPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const load = async () => {
      const staticMatch = verifiedProjects.find((vp) => vp.slug === slug);
      try {
        setLoading(true);
        const data = await fetchProjectBySlug(slug);
        setProject(
          staticMatch
            ? {
                ...data,
                ...staticMatch,
                githubUrl: staticMatch.githubUrl || data?.githubUrl,
                image: staticMatch.image || data?.image,
              }
            : data
        );
      } catch (err) {
        if (staticMatch) {
          setProject(staticMatch);
        } else {
          setError('Project details could not be found.');
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090D16] flex items-center justify-center text-slate-400 text-sm">
        Loading case study...
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-[#090D16] flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-heading font-bold text-white mb-3">
          Case Study Not Found
        </h2>
        <p className="text-slate-400 text-sm mb-6">
          The requested project might have been moved or updated.
        </p>
        <Link to="/#projects">
          <Button variant="primary" size="md" icon={ArrowLeft}>
            Back to Projects
          </Button>
        </Link>
      </div>
    );
  }

  const isAnalytics =
    project.category === 'data-analytics' || project.category === 'excel-dashboard';
  const isExcel = project.isExcelProject ?? project.slug?.includes('excel');
  const excelFeatures = project.excelFeatures || project.excelTechniques || [];

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-200">
      <CustomCursor />
      <Navbar />

      <main className="pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/#dashboards"
            className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 hover:text-teal-300 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio Dashboards</span>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                  isAnalytics
                    ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30'
                    : 'bg-sky-500/10 text-sky-300 border border-sky-500/30'
                }`}
              >
                {project.category.replace('-', ' ')}
              </span>
              {isAnalytics && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {isExcel ? 'Microsoft Excel Dashboard' : `${project.primaryTool || 'Power BI & DAX'} Dashboard`}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white leading-tight">
              {project.title}
            </h1>

            {project.subtitle && (
              <p className="mt-2 text-sm md:text-base font-medium text-emerald-400/90">
                {project.subtitle}
              </p>
            )}

            <p className="mt-4 text-slate-400 text-base md:text-lg leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Visual Showcase Banner */}
          {project.image && (
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950 mb-10 shadow-2xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Key Metrics / KPIs Grid */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                <span>Key Performance Indicators (KPIs)</span>
              </div>
              <div className={`grid grid-cols-2 sm:grid-cols-3 ${project.metrics.length <= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-6'} gap-3`}>
                {project.metrics.map((m, idx) => (
                  <GlassCard
                    key={idx}
                    className="p-3.5 text-center hover:border-emerald-500/30 transition-colors"
                  >
                    <div className="text-base sm:text-lg font-heading font-bold text-emerald-400">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                      {m.label}
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}

          {/* Project Details Content */}
          <div className="space-y-8">
            {/* Overview & Objective */}
            <GlassCard className="p-7 md:p-9">
              <h2 className="text-xl font-heading font-bold text-white mb-3">
                Project Overview
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {project.longDescription || project.description}
              </p>

              {project.businessObjective && (
                <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <span className="text-xs uppercase font-semibold text-emerald-400 block mb-1">
                    Business Objective
                  </span>
                  <p className="text-slate-200 text-sm leading-relaxed">
                    {project.businessObjective}
                  </p>
                </div>
              )}
            </GlassCard>

            {/* Problem Statement */}
            {project.problemStatement && (
              <GlassCard className="p-7 md:p-9 border-sky-500/20">
                <div className="flex items-center gap-2 text-sky-300 font-semibold text-sm mb-2 font-heading">
                  <Lightbulb className="w-4 h-4" />
                  <span>Problem Statement &amp; Business Context</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {project.problemStatement}
                </p>
              </GlassCard>
            )}

            {/* Dataset Description */}
            {project.datasetDescription && (
              <GlassCard className="p-7 md:p-9">
                <div className="flex items-center gap-2 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-4">
                  <Database className="w-4 h-4 text-cyan-400" />
                  <span>Dataset Scope &amp; Architecture</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-[11px] text-slate-400 block">Total Records</span>
                    <span className="text-base font-bold text-cyan-400 font-heading">
                      {project.datasetDescription.records}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-[11px] text-slate-400 block">Attributes</span>
                    <span className="text-base font-bold text-cyan-400 font-heading">
                      {project.datasetDescription.columns}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-[11px] text-slate-400 block">Geographic Scope</span>
                    <span className="text-base font-bold text-cyan-400 font-heading">
                      {project.datasetDescription.scope}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-[11px] text-slate-400 block">Time Period</span>
                    <span className="text-base font-bold text-cyan-400 font-heading">
                      {project.datasetDescription.timeframe}
                    </span>
                  </div>
                </div>

                {project.datasetDescription.fields && (
                  <div>
                    <span className="text-xs text-slate-400 block mb-2 font-medium">
                      Key Attributes Analyzed:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.datasetDescription.fields.map((f, fIdx) => (
                        <span
                          key={fIdx}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900 text-slate-300 border border-white/10"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </GlassCard>
            )}

            {/* Techniques & Excel Features */}
            {excelFeatures.length > 0 && (
              <GlassCard className="p-7 md:p-9 border-emerald-500/20">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm mb-4">
                  {isExcel ? <Table className="w-5 h-5" /> : <BarChart3 className="w-5 h-5" />}
                  <span>
                    {project.architectureHeading ||
                      (isExcel
                        ? 'Excel Features & Analytical Modeling Techniques'
                        : 'BI Architecture & Analytical Modeling Techniques')}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {excelFeatures.map((tech, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/15 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Charts & Visualizations */}
            {project.chartsAndVisualizations && (
              <GlassCard className="p-7 md:p-9">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-wider mb-4">
                  <PieChart className="w-4 h-4" />
                  <span>Charts &amp; Visualizations Architecture</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.chartsAndVisualizations.map((chart, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/[0.03] border border-white/5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white font-heading">
                          {chart.name}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                          {chart.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                        {chart.description}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Slicers & Interactive Features */}
            {project.interactiveFeatures && (
              <GlassCard className="p-7 md:p-9">
                <div className="flex items-center gap-2 text-sky-400 font-semibold text-xs uppercase tracking-wider mb-4">
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Slicers &amp; Interactive Filtering</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.interactiveFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-500/5 border border-sky-500/15 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Key Insights */}
            {project.keyInsights && (
              <GlassCard className="p-7 md:p-9 border-amber-500/20">
                <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs uppercase tracking-wider mb-4">
                  <TrendingUp className="w-4 h-4" />
                  <span>Key Analytical Insights</span>
                </div>
                <div className="space-y-2.5">
                  {project.keyInsights.map((insight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/15 text-xs md:text-sm text-slate-200 leading-relaxed"
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span>{insight}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Workbook Architecture */}
            {project.workbookArchitecture && (
              <GlassCard className="p-7 md:p-9">
                <div className="flex items-center gap-2 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-4">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                  <span>Excel Workbook Architecture (4 Sheets)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.workbookArchitecture.map((sheet, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-start gap-3"
                    >
                      <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 shrink-0">
                        {sheet.sheet}
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                        {sheet.description}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Key Features & System Implementations */}
            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <GlassCard className="p-7 md:p-9">
                <div className="flex items-center gap-2 text-sky-400 font-semibold text-xs uppercase tracking-wider mb-4 font-heading">
                  <Cpu className="w-4 h-4" />
                  <span>Key Features &amp; System Capabilities</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-sky-500/5 border border-sky-500/15 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Authentication & Security Implementations */}
            {project.securityFeatures && project.securityFeatures.length > 0 && (
              <GlassCard className="p-7 md:p-9 border-cyan-500/20">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-wider mb-4 font-heading">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authentication, Security &amp; Data Protection</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.securityFeatures.map((sec, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{sec}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Skills Demonstrated */}
            {project.skillsDemonstrated && (
              <GlassCard className="p-7">
                <h3 className="text-xs uppercase font-semibold text-slate-300 tracking-wider mb-3">
                  Skills Demonstrated
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.skillsDemonstrated.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Tech Stack Chips */}
            {project.techStack && project.techStack.length > 0 && (
              <GlassCard className="p-7">
                <h3 className="text-xs uppercase font-semibold text-slate-300 tracking-wider mb-3">
                  Tools &amp; Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-sky-500/10 text-sky-300 border border-sky-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Architecture Download Notice */}
            {isAnalytics && isExcel && (
              <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/20 text-xs text-slate-400 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Excel Workbook Architecture (.xlsx) ready • File download endpoint will be activated upon workbook file deployment.
                  </span>
                </div>
                <span className="text-[10px] uppercase font-semibold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 shrink-0">
                  Ready
                </span>
              </div>
            )}

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary" size="md" icon={Github}>
                    View on GitHub
                  </Button>
                </a>
              )}
              <Link to="/#dashboards">
                <Button variant="glass" size="md" icon={ArrowLeft}>
                  Back to Dashboards
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetailsPage;
