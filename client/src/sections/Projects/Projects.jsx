import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FolderGit2 } from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import ProjectCard from '../../components/cards/ProjectCard';
import ProjectModal from '../../components/cards/ProjectModal';
import { projectCategories, verifiedProjects } from '../../data/portfolioData';

const isExcelOrPowerBiProject = (project) => {
  if (project.biCategory === 'excel' || project.biCategory === 'power-bi') {
    return true;
  }
  if (project.isExcelProject === true || project.category === 'excel-dashboard') {
    return true;
  }
  const tool = (project.primaryTool || '').toLowerCase();
  const type = (project.projectType || '').toLowerCase();
  return (
    tool.includes('excel') ||
    tool.includes('power bi') ||
    type.includes('excel') ||
    type.includes('power bi')
  );
};

export const Projects = ({ projects = verifiedProjects }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const featuredList = projects.filter(
    (project) => project.featured !== false && !isExcelOrPowerBiProject(project)
  );

  const filteredProjects = featuredList.filter((project) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      (selectedCategory === 'web-dev' &&
        (project.category === 'web-dev' ||
          project.category === 'fullstack' ||
          project.category === 'software-dev' ||
          project.category === 'aiml'));

    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.techStack &&
        project.techStack.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        ));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Subtle background depth */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sky-500/[0.04] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionTitle
          badge="Selected Showcase"
          title="Featured"
          highlight="Projects"
          subtitle="Engineered Work & Case Studies"
        />

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {projectCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-sky-600 text-white shadow-sm shadow-sky-950/40 border border-sky-400/40'
                      : 'bg-slate-900/70 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search bar */}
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

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project._id || project.id || project.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard
                  project={project}
                  onViewDetails={(p) => setActiveModalProject(p)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white/[0.02] border border-white/5 rounded-2xl p-8">
            <FolderGit2 className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h4 className="text-slate-300 font-heading font-semibold text-base">
              No projects found matching criteria
            </h4>
            <p className="text-slate-500 text-xs mt-1">
              Try adjusting your search query or switching categories.
            </p>
          </div>
        )}
      </div>

      {/* Project Case Study Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
