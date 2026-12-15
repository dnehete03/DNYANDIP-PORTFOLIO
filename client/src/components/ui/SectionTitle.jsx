import React from 'react';
import { motion } from 'framer-motion';

export const SectionTitle = ({
  badge = '',
  title = '',
  highlight = '',
  subtitle = '',
  center = true,
  className = '',
}) => {
  return (
    <div
      className={`mb-12 md:mb-14 ${
        center ? 'text-center max-w-3xl mx-auto' : 'text-left max-w-2xl'
      } ${className}`}
    >
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase bg-sky-500/10 border border-sky-500/20 text-sky-300 mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
          {badge}
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-bold text-slate-50 tracking-tight leading-tight"
      >
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-sky-300 to-teal-300 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="mt-4 text-slate-400 text-base md:text-[17px] font-sans leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionTitle;
