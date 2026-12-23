import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import SkillCard from '../../components/cards/SkillCard';
import Button from '../../components/ui/Button';
import { skillCategories, verifiedSkills } from '../../data/portfolioData';

const INITIAL_VISIBLE_COUNT = 6;

export const Skills = ({ skills = verifiedSkills }) => {
  const [showAll, setShowAll] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSkills =
    !showAll || selectedCategory === 'all'
      ? skills
      : skills.filter((s) => {
          if (selectedCategory === 'mern') {
            return s.category === 'mern' || s.name === 'MongoDB';
          }
          if (selectedCategory === 'programming') {
            return (
              s.category === 'programming' ||
              s.name === 'JavaScript (ES6+)' ||
              s.name === 'TypeScript'
            );
          }
          return s.category === selectedCategory;
        });

  const visibleSkills = showAll
    ? filteredSkills
    : filteredSkills.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMoreSkills = skills.length > INITIAL_VISIBLE_COUNT;

  const handleToggleShowAll = () => {
    if (showAll) {
      setShowAll(false);
      setSelectedCategory('all');
    } else {
      setShowAll(true);
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0C1220]/70 border-y border-slate-800/60">
      {/* Subtle background depth */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-sky-500/[0.04] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionTitle
          badge="Technical Skills"
          title="Verified Technical"
          highlight="Stack & Tooling"
          subtitle="Combining full-stack MERN Stack development (MongoDB, Express.js, React.js, Node.js, TypeScript, REST APIs) with Data Analysis & Visualization, MS Excel, SQL Databases, and Data Science & AI training."
        />

        {/* Category Filter Pills (revealed cleanly when expanded) */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 40 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {skillCategories.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-sky-600 text-white shadow-sm shadow-sky-950/50 border border-sky-400/40'
                          : 'bg-slate-900/70 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-slate-800'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Skills Grid */}
        <motion.div
          layout
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className={
            showAll
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
              : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4'
          }
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, idx) => (
              <motion.div
                key={skill._id || skill.id || skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -8 }}
                transition={{ duration: 0.25, delay: showAll ? Math.min(idx * 0.015, 0.25) : 0 }}
              >
                <SkillCard skill={skill} compact={!showAll} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {showAll && filteredSkills.length === 0 && (
          <div className="text-center py-12 text-slate-500 text-sm">
            No specific skills listed for this filter yet.
          </div>
        )}

        {/* See All Skills / Show Less Toggle Button */}
        {hasMoreSkills && (
          <div className="mt-10 flex justify-center">
            <Button
              type="button"
              variant={showAll ? 'glass' : 'primary'}
              size="md"
              icon={showAll ? ChevronUp : ChevronDown}
              iconPosition="right"
              onClick={handleToggleShowAll}
              className="px-7 py-3 font-heading tracking-wide"
            >
              {showAll ? 'Show Less' : 'See All Skills'}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
