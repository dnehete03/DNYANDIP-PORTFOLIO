import React from 'react';
import * as Icons from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export const SkillCard = ({ skill, compact = false }) => {
  // Map icon name safely
  const IconComponent = Icons[skill.icon] || Icons.Code;

  const categoryLabels = {
    'data-analysis': 'Data Analysis & Visualization',
    'ms-excel': 'MS Excel',
    databases: 'Databases & Querying',
    programming: 'Programming',
    'data-science-ai': 'Data Science & AI',
    tools: 'Tools',
    fullstack: 'Full Stack',
    analytics: 'Data Analytics',
    datascience: 'Data Science',
    aiml: 'AI & ML',
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Database',
  };

  const displayCategory = categoryLabels[skill.category] || skill.category;

  if (compact) {
    return (
      <GlassCard className="p-4 md:p-5 h-full flex flex-col items-center text-center justify-between gap-3 group">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300 shrink-0">
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="font-heading font-semibold text-white text-sm group-hover:text-purple-300 transition-colors leading-snug">
            {skill.name}
          </h4>
          <span className="block text-[11px] text-slate-400 line-clamp-1">
            {displayCategory}
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/[0.04] text-cyan-400 border border-cyan-500/20 whitespace-nowrap">
          {skill.level || 'Hands-On'}
        </span>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-4 md:p-5 flex items-center justify-between gap-3 group h-full">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300 shrink-0">
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h4 className="font-heading font-semibold text-white text-sm md:text-base group-hover:text-purple-300 transition-colors truncate">
            {skill.name}
          </h4>
          <span className="text-[11px] text-slate-400 block truncate">
            {displayCategory}
          </span>
        </div>
      </div>

      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.04] text-cyan-400 border border-cyan-500/20 whitespace-nowrap shrink-0">
        {skill.level || 'Hands-On'}
      </span>
    </GlassCard>
  );
};

export default SkillCard;
