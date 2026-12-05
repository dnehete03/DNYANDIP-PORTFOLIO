import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, Languages, Compass } from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import { personalInfo } from '../../data/portfolioData';

export const Certifications = ({ certifications = [] }) => {
  // If no genuine certifications exist, keep section hidden
  if (!certifications || certifications.length === 0) {
    return null;
  }

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          badge="Credentials & Achievements"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Verified technical coursework, symposium recognition, and practical analytics credentials."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert._id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard className="p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <Award className="w-5 h-5" />
                    </div>
                    {cert.issueDate && (
                      <div className="flex items-center gap-1 text-[11px] text-slate-400">
                        <Calendar className="w-3 h-3" />
                        <span>{cert.issueDate}</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-base font-heading font-bold text-white leading-snug">
                    {cert.title}
                  </h3>
                  <div className="text-xs font-medium text-cyan-400 mt-1">
                    {cert.issuer}
                  </div>

                  {cert.description && (
                    <p className="text-xs md:text-sm text-slate-400 mt-3 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                {cert.credentialUrl && (
                  <div className="mt-5 pt-3 border-t border-white/5">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-purple-400 hover:text-cyan-300 font-medium transition-colors"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Languages & Interests from Resume */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-3">
              <Languages className="w-4 h-4" />
              <span>Languages</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {personalInfo.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] text-slate-200 border border-white/10"
                >
                  {lang}
                </span>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400 mb-3">
              <Compass className="w-4 h-4" />
              <span>Interests</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {personalInfo.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] text-slate-200 border border-white/10"
                >
                  {interest}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
