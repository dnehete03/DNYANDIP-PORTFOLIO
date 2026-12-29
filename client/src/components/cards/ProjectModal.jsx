import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Table,
  Award,
  Cpu,
  BarChart3,
  PieChart,
  MapPin,
  Calendar,
  Layers,
  Database,
  SlidersHorizontal,
  FileSpreadsheet,
  TrendingUp,
  Lightbulb,
  ShieldCheck,
  Server,
  Code2,
  Download,
} from 'lucide-react';
import Button from '../ui/Button';

export const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const isAnalytics =
    project.category === 'data-analytics' || project.category === 'excel-dashboard';
  const isExcel = project.isExcelProject ?? project.slug?.includes('excel');

  const excelFeatures = project.excelFeatures || project.excelTechniques || [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className={`relative w-full ${
            isAnalytics ? 'max-w-4xl' : 'max-w-3xl'
          } my-6 bg-[#0E1525]/95 border ${
            isAnalytics ? 'border-teal-500/30' : 'border-sky-500/30'
          } rounded-2xl shadow-2xl shadow-black/70 overflow-hidden z-10 flex flex-col max-h-[90vh]`}
        >
          {/* Header Bar */}
          <div className="flex items-start justify-between p-5 md:p-6 border-b border-slate-800 bg-[#090D16]/80 shrink-0">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs uppercase tracking-wider font-semibold ${
                    isExcel
                      ? 'text-emerald-400'
                      : project.biCategory === 'power-bi'
                      ? 'text-amber-400'
                      : isAnalytics
                      ? 'text-teal-400'
                      : 'text-sky-400'
                  }`}
                >
                  {project.projectType || project.category.replace('-', ' ')}
                </span>
                {isAnalytics && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      isExcel
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : project.biCategory === 'power-bi'
                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                        : 'bg-teal-500/15 text-teal-300 border-teal-500/30'
                    }`}
                  >
                    {isExcel ? 'MS EXCEL' : project.biCategory === 'power-bi' ? 'POWER BI' : (project.primaryTool || 'BI Report')}
                  </span>
                )}
              </div>

              <h3 className="text-xl md:text-2xl font-heading font-bold text-white mt-1">
                {project.title}
              </h3>

              {project.subtitle && (
                <p className="text-xs md:text-sm text-slate-400 mt-1 font-medium">
                  {project.subtitle}
                </p>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 ml-4"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-7 custom-scrollbar">
            {/* Visual Preview */}
            {project.image && (
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-slate-950 group shadow-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto max-h-[380px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/80 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                    Actual Dashboard Preview
                  </span>
                </div>
              </div>
            )}

            {/* Key Metrics / KPIs Grid */}
            {project.metrics && project.metrics.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">
                  <BarChart3 className="w-4 h-4 text-teal-400" />
                  <span>Key Performance Indicators (KPIs)</span>
                </div>
                <div className={`grid grid-cols-2 sm:grid-cols-3 ${project.metrics.length <= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-6'} gap-2.5`}>
                  {project.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-center hover:border-teal-500/30 transition-colors"
                    >
                      <div className="text-base sm:text-lg font-heading font-bold text-teal-300">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Overview */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Project Overview
              </h4>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Business Objective */}
            {project.businessObjective && (
              <div className="p-4 md:p-5 rounded-xl bg-teal-500/10 border border-teal-500/20">
                <div className="flex items-center gap-2 text-teal-300 font-semibold text-sm mb-1.5 font-heading">
                  <Award className="w-4 h-4" />
                  <span>Project Objective</span>
                </div>
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                  {project.businessObjective}
                </p>
              </div>
            )}

            {/* Problem Statement */}
            {project.problemStatement && (
              <div className="p-4 md:p-5 rounded-xl bg-sky-500/10 border border-sky-500/20">
                <div className="flex items-center gap-2 text-sky-300 font-semibold text-sm mb-1.5 font-heading">
                  <Lightbulb className="w-4 h-4" />
                  <span>Problem Statement &amp; Business Context</span>
                </div>
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>
            )}

            {/* Dataset Description */}
            {project.datasetDescription && (
              <div>
                <div className="flex items-center gap-2 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">
                  <Database className="w-4 h-4 text-cyan-400" />
                  <span>Dataset Scope &amp; Architecture</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-[11px] text-slate-400 block">Total Records</span>
                    <span className="text-sm font-bold text-cyan-400 font-heading">
                      {project.datasetDescription.records}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-[11px] text-slate-400 block">Attributes</span>
                    <span className="text-sm font-bold text-cyan-400 font-heading">
                      {project.datasetDescription.columns}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-[11px] text-slate-400 block">Geographic Scope</span>
                    <span className="text-sm font-bold text-cyan-400 font-heading">
                      {project.datasetDescription.scope}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-center">
                    <span className="text-[11px] text-slate-400 block">Time Period</span>
                    <span className="text-sm font-bold text-cyan-400 font-heading">
                      {project.datasetDescription.timeframe}
                    </span>
                  </div>
                </div>

                {project.datasetDescription.fields && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.datasetDescription.fields.map((f, fIdx) => (
                      <span
                        key={fIdx}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800/80 text-slate-300 border border-white/5"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Excel Features & Modeling Techniques */}
            {excelFeatures.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider mb-3">
                  {isExcel ? <Table className="w-4 h-4" /> : <BarChart3 className="w-4 h-4" />}
                  <span>
                    {project.architectureHeading ||
                      (isExcel
                        ? 'Excel Features & Modeling Techniques Used'
                        : 'BI Architecture & Modeling Techniques')}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {excelFeatures.map((tech, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Charts & Visualizations */}
            {project.chartsAndVisualizations && (
              <div>
                <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-wider mb-3">
                  <PieChart className="w-4 h-4" />
                  <span>Charts &amp; Visualizations Architecture</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.chartsAndVisualizations.map((chart, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/30 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white font-heading">
                          {chart.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
                          {chart.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        {chart.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Slicers and Interactive Features */}
            {project.interactiveFeatures && (
              <div>
                <div className="flex items-center gap-2 text-sky-400 font-semibold text-xs uppercase tracking-wider mb-3">
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Slicers &amp; Interactive Filters</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
              </div>
            )}

            {/* Key Insights */}
            {project.keyInsights && (
              <div>
                <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs uppercase tracking-wider mb-3">
                  <TrendingUp className="w-4 h-4" />
                  <span>Key Analytical Insights</span>
                </div>
                <div className="space-y-2">
                  {project.keyInsights.map((insight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/5 border border-amber-500/15 text-xs md:text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                      <span>{insight}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Workbook Architecture */}
            {project.workbookArchitecture && (
              <div>
                <div className="flex items-center gap-2 text-slate-300 text-xs font-semibold uppercase tracking-wider mb-3">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                  <span>Excel Workbook Architecture (4 Sheets)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.workbookArchitecture.map((sheet, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-start gap-3"
                    >
                      <span className="px-2 py-1 rounded-md text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 shrink-0">
                        {sheet.sheet}
                      </span>
                      <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                        {sheet.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features & System Implementations */}
            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-sky-400 font-semibold text-xs uppercase tracking-wider mb-3 font-heading">
                  <Cpu className="w-4 h-4" />
                  <span>Key Features &amp; System Capabilities</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-500/5 border border-sky-500/15 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Authentication & Security Implementations */}
            {project.securityFeatures && project.securityFeatures.length > 0 && (
              <div className="p-4 md:p-5 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-wider mb-2.5 font-heading">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Authentication, Security &amp; Data Protection</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
              </div>
            )}

            {/* Skills Demonstrated */}
            {project.skillsDemonstrated && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                  Skills Demonstrated
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.skillsDemonstrated.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Technologies & Tools */}
            {project.techStack && project.techStack.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                  Tools &amp; Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white/[0.04] text-slate-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Excel Download Architecture Status */}
            {isAnalytics && isExcel && (
              <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/20 text-xs text-slate-400 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Excel Workbook Architecture (.xlsx) ready • Original workbook file will be enabled for download once uploaded.
                  </span>
                </div>
                <span className="text-[10px] uppercase font-semibold text-emerald-400/80 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 shrink-0">
                  Ready
                </span>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-5 md:p-6 border-t border-white/10 bg-slate-950/60 flex items-center justify-between gap-3 shrink-0">
            <span className="text-xs text-slate-500 hidden sm:inline">
              Dnyandip Nehete Portfolio • Data Analytics Showcase
            </span>
            <div className="flex items-center gap-3 ml-auto">
              {project.pbixUrl && (
                <a
                  href={project.pbixUrl}
                  download
                >
                  <Button variant="primary" size="sm" icon={Download}>
                    Download PBIX
                  </Button>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary" size="sm" icon={Github}>
                    View on GitHub
                  </Button>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" size="sm" icon={ExternalLink}>
                    Live Demo
                  </Button>
                </a>
              )}
              <Button variant="glass" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
