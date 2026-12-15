import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Layers, Table, BarChart2 } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export const ProjectCard = ({ project, onViewDetails }) => {
  const getCategoryBadge = (category, projectType) => {
    if (category === 'data-analytics' || category === 'excel-dashboard') {
      return {
        label: projectType || 'Data Analytics & Dashboards',
        icon: BarChart2,
        color: 'text-teal-300 bg-[#0B1424]/90 border-teal-500/35',
      };
    }
    return {
      label: projectType || 'Web Development',
      icon: Layers,
      color: 'text-sky-300 bg-[#0B1424]/90 border-sky-500/35',
    };
  };

  const badge = getCategoryBadge(project.category, project.projectType);
  const BadgeIcon = badge.icon;

  return (
    <GlassCard className="group flex flex-col h-full">
      {/* Thumbnail area */}
      <div className="relative w-full h-48 md:h-52 overflow-hidden bg-slate-950/80">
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
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

        {/* Category tag */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border backdrop-blur-md ${badge.color}`}
          >
            <BadgeIcon className="w-3.5 h-3.5" />
            {badge.label}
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
      <div className="p-5 md:p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-heading font-bold text-slate-50 group-hover:text-sky-300 transition-colors line-clamp-1">
            {project.title}
          </h3>
          <p className="mt-2.5 text-slate-400 text-sm line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          {/* Tech tags */}
          {project.techStack && project.techStack.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 4).map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/[0.04] text-slate-300 border border-white/5"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 4 && (
                <span className="px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-white/[0.02] text-slate-400">
                  +{project.techStack.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Footer trigger */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-teal-300 transition-colors group/btn cursor-pointer font-heading"
          >
            <span>View Details</span>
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
