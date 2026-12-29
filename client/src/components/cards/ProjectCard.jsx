import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Layers, Table, BarChart2 } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export const ProjectCard = ({ project, onViewDetails, compact = false }) => {
  const isExcel =
    project.biCategory === 'excel' ||
    project.isExcelProject === true ||
    project.projectType?.toLowerCase().includes('excel');

  const isPowerBi =
    project.biCategory === 'power-bi' ||
    project.projectType?.toLowerCase().includes('power bi');

  const getCategoryBadge = () => {
    if (isExcel) {
      return {
        label: 'MS EXCEL DASHBOARD',
        icon: Table,
        color:
          'text-emerald-300 bg-[#051B11]/95 border-emerald-400/50 shadow-md shadow-black/50',
      };
    }
    if (isPowerBi) {
      return {
        label: 'POWER BI DASHBOARD',
        icon: BarChart2,
        color:
          'text-amber-300 bg-[#1B1304]/95 border-amber-400/55 shadow-md shadow-black/50',
      };
    }
    if (project.category === 'data-analytics' || project.category === 'excel-dashboard') {
      return {
        label: project.projectType || 'ANALYTICS DASHBOARD',
        icon: BarChart2,
        color: 'text-teal-300 bg-[#0B1424]/90 border-teal-500/35',
      };
    }
    return {
      label: project.projectType || 'Web Development',
      icon: Layers,
      color: 'text-sky-300 bg-[#0B1424]/90 border-sky-500/35',
    };
  };

  const badge = getCategoryBadge();
  const BadgeIcon = badge.icon;

  return (
    <GlassCard className="group flex flex-col h-full w-full">
      {/* Thumbnail area */}
      <div
        className={`relative w-full overflow-hidden bg-slate-950/80 ${
          compact ? 'h-36 sm:h-40' : 'h-48 md:h-52'
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-[#131D30] to-slate-950">
            <span className="font-heading font-semibold text-slate-500 tracking-wider">
              {project.title}
            </span>
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent opacity-85" />

        {/* Category tag */}
        <div className="absolute top-3 left-3 max-w-[calc(100%-3.75rem)]">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide border backdrop-blur-md truncate ${badge.color}`}
          >
            <BadgeIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{badge.label}</span>
          </span>
        </div>

        {/* Action icons */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-sky-600 text-slate-300 hover:text-white transition-all backdrop-blur-md border border-slate-700/80"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-teal-500 text-slate-300 hover:text-slate-950 transition-all backdrop-blur-md border border-slate-700/80"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Body Content */}
      <div
        className={`flex flex-col flex-grow justify-between ${
          compact ? 'p-4' : 'p-5 md:p-6'
        }`}
      >
        <div>
          <h3
            className={`font-heading font-bold text-slate-50 group-hover:text-sky-300 transition-colors line-clamp-1 ${
              compact ? 'text-base sm:text-lg' : 'text-xl'
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`text-slate-400 line-clamp-2 leading-relaxed ${
              compact ? 'mt-1.5 text-xs sm:text-sm' : 'mt-2.5 text-sm'
            }`}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          {project.techStack && project.techStack.length > 0 && (
            <div className={`${compact ? 'mt-3' : 'mt-4'} flex flex-wrap gap-1.5`}>
              {project.techStack.slice(0, compact ? 3 : 4).map((tech, idx) => {
                const isPrimaryBiTech = idx === 0 && (isExcel || isPowerBi);
                const techClass = isPrimaryBiTech
                  ? isExcel
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35 font-semibold'
                    : 'bg-amber-500/15 text-amber-300 border-amber-500/35 font-semibold'
                  : 'bg-white/[0.04] text-slate-300 border-white/5 font-medium';
                return (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 rounded-md text-[11px] border ${techClass}`}
                  >
                    {tech}
                  </span>
                );
              })}
              {project.techStack.length > (compact ? 3 : 4) && (
                <span className="px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-white/[0.02] text-slate-400">
                  +{project.techStack.length - (compact ? 3 : 4)}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer trigger */}
        <div
          className={`${
            compact ? 'mt-3.5 pt-3' : 'mt-5 pt-4'
          } border-t border-slate-800/80 flex items-center justify-between gap-2`}
        >
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-teal-300 transition-colors group/btn cursor-pointer font-heading"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800/70 hover:bg-sky-500/20 text-slate-300 hover:text-white border border-slate-700/80 hover:border-sky-500/40 transition-colors cursor-pointer"
                title="View on GitHub"
              >
                <Github className="w-3.5 h-3.5 text-sky-400" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            )}
            {project.metrics && project.metrics.length > 0 && (
              <span className="text-[11px] text-teal-400/90 font-medium hidden md:inline">
                {project.metrics[0].value}
              </span>
            )}
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default ProjectCard;
