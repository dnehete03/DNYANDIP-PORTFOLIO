import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Table,
  BarChart3,
  Database,
  Terminal,
  Brain,
  FolderOpen,
  ChevronLeft,
  ChevronRight,
  Search,
} from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import ProjectCard from '../../components/cards/ProjectCard';
import ProjectModal from '../../components/cards/ProjectModal';
import {
  businessIntelligenceCategories,
  verifiedProjects,
} from '../../data/portfolioData';

const CATEGORY_ICONS = {
  Table,
  BarChart3,
  Database,
  Terminal,
  Brain,
};

const VALID_BI_CATEGORY_IDS = new Set(
  businessIntelligenceCategories.map((cat) => cat.id)
);

export const Dashboards = ({ projects = verifiedProjects }) => {
  const [selectedBiCategory, setSelectedBiCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDashboard, setSelectedDashboard] = useState(null);
  const rowRef = useRef(null);

  // Only include projects explicitly mapped to one of the 5 BI categories
  const allBiProjects = projects.filter(
    (project) => project.biCategory && VALID_BI_CATEGORY_IDS.has(project.biCategory)
  );

  const getProjectsForCategory = (categoryId) =>
    allBiProjects.filter((project) => project.biCategory === categoryId);

  const activeCategoryMeta = businessIntelligenceCategories.find(
    (cat) => cat.id === selectedBiCategory
  );

  const baseProjects =
    selectedBiCategory === 'all'
      ? allBiProjects
      : getProjectsForCategory(selectedBiCategory);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleProjects = !normalizedQuery
    ? baseProjects
    : baseProjects.filter(
        (project) =>
          project.title?.toLowerCase().includes(normalizedQuery) ||
          project.description?.toLowerCase().includes(normalizedQuery) ||
          (project.techStack &&
            project.techStack.some((t) =>
              t.toLowerCase().includes(normalizedQuery)
            ))
      );

  const ActiveIcon =
    (activeCategoryMeta && CATEGORY_ICONS[activeCategoryMeta.icon]) || BarChart3;

  const scrollRow = (direction) => {
    if (!rowRef.current) return;
    const distance = 340;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="dashboards"
      className="py-16 md:py-20 relative overflow-hidden bg-[#0C1220]/70 border-y border-slate-800/60"
    >
      {/* Subtle background ambient depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-teal-500/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionTitle
          badge="Analytics & Data Science"
          title="Business"
          highlight="Intelligence"
          subtitle="Interactive Excel & Power BI Dashboards, SQL Analysis, Python & AI/ML Projects"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setSelectedBiCategory('all')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
              selectedBiCategory === 'all'
                ? 'bg-sky-600 text-white shadow-sm shadow-sky-950/50 border border-sky-400/40'
                : 'bg-slate-900/70 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-slate-800'
            }`}
          >
            <span>All Projects</span>
            <span
              className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                selectedBiCategory === 'all'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {allBiProjects.length}
            </span>
          </button>

          {businessIntelligenceCategories.map((cat) => {
            const isSelected = selectedBiCategory === cat.id;
            const count = getProjectsForCategory(cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedBiCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-sky-600 text-white shadow-sm shadow-sky-950/50 border border-sky-400/40'
                    : 'bg-slate-900/70 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-slate-800'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right-aligned search bar directly above the < > carousel arrows */}
        <div className="flex justify-end mb-4">
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by tech or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500/50"
            />
          </div>
        </div>

        {/* Category Context & Horizontal Scroll Controls */}
        <div className="flex items-center justify-between gap-4 mb-4">
          {activeCategoryMeta ? (
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-400 shrink-0">
                <ActiveIcon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-100 truncate">
                  {activeCategoryMeta.label}
                </h3>
                <p className="text-xs text-slate-400 truncate">
                  {activeCategoryMeta.description}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-slate-400">
              Showing {visibleProjects.length} Business Intelligence{' '}
              {visibleProjects.length === 1 ? 'project' : 'projects'}
            </p>
          )}

          {visibleProjects.length > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollRow('left')}
                aria-label="Scroll projects left"
                className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow('right')}
                aria-label="Scroll projects right"
                className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Single Horizontal Row (Desktop & Horizontally Scrollable on Mobile) or Clean Coming Soon */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedBiCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {visibleProjects.length > 0 ? (
              <div
                ref={rowRef}
                className="flex flex-nowrap items-stretch gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
              >
                {visibleProjects.map((project) => (
                  <div
                    key={project._id || project.id || project.slug}
                    className="flex-none w-[280px] sm:w-[320px] lg:w-[340px] snap-start flex"
                  >
                    <ProjectCard
                      project={project}
                      compact
                      onViewDetails={(p) => setSelectedDashboard(p)}
                    />
                  </div>
                ))}
              </div>
            ) : baseProjects.length > 0 && normalizedQuery ? (
              <GlassCard
                hoverEffect={false}
                className="p-7 md:p-8 text-center border-slate-800/80"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-3 text-slate-400">
                  <Search className="w-5 h-5" />
                </div>
                <h4 className="text-base md:text-lg font-heading font-semibold text-slate-200">
                  No projects found matching criteria
                </h4>
                <p className="mt-1.5 text-slate-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Try adjusting your search query or switching categories.
                </p>
              </GlassCard>
            ) : (
              <GlassCard
                hoverEffect={false}
                className="p-7 md:p-8 text-center border-slate-800/80"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-3 text-sky-400">
                  <FolderOpen className="w-5 h-5" />
                </div>
                <h4 className="text-base md:text-lg font-heading font-semibold text-slate-200">
                  Coming Soon
                </h4>
                <p className="mt-1.5 text-slate-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  {activeCategoryMeta
                    ? `${activeCategoryMeta.label} projects will be added here soon.`
                    : 'Business Intelligence projects will be added here soon.'}
                </p>
              </GlassCard>
            )}
          </motion.div>
        </AnimatePresence>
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
