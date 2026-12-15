import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';

export const Education = ({ educations = [] }) => {
  // If no genuine education records exist, keep hidden to prevent fake data
  if (!educations || educations.length === 0) {
    return null;
  }

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#0C1220]/70 border-y border-slate-800/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          badge="Academic Background"
          title="Education &"
          highlight="Qualifications"
          subtitle="Verified academic background, technical foundational degrees, and institutions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educations.map((edu, idx) => (
            <motion.div
              key={edu._id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard className="p-6 md:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-heading">
                      {edu.degree}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>
                        {edu.startDate && edu.endDate && edu.startDate !== edu.endDate
                          ? `${edu.startDate} — ${edu.current ? 'Present' : edu.endDate}`
                          : edu.endDate || edu.startDate}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-white">
                    {edu.fieldOfStudy ? `${edu.degree} in ${edu.fieldOfStudy}` : edu.degree}
                  </h3>
                  <div className="text-sm font-medium text-teal-400 mt-1">
                    {edu.institution}
                  </div>

                  {edu.location && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-2">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{edu.location}</span>
                    </div>
                  )}

                  {edu.description && (
                    <p className="text-slate-400 text-sm mt-4 leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </div>

                {edu.grade && (
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-emerald-400 font-medium">
                    <Award className="w-4 h-4" />
                    <span>Grade / Distinction: {edu.grade}</span>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
