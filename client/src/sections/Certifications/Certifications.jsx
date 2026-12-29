import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ExternalLink,
  Calendar,
  Languages,
  Compass,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  PieChart,
  Database,
  Users,
  Terminal,
  Code2,
  Trophy,
  BadgeCheck,
} from 'lucide-react';
import SectionTitle from '../../components/ui/SectionTitle';
import GlassCard from '../../components/ui/GlassCard';
import { personalInfo, verifiedAchievements } from '../../data/portfolioData';

const getCertificateCoverMeta = (cert) => {
  const title = (cert.title || '').toLowerCase();

  if (title.includes('power bi')) {
    return {
      coverImage: '/certificates/covers/power-bi-cover.jpg',
      tag: 'POWER BI • BI & DAX',
      Icon: BarChart3,
      pill: 'bg-[#1B1304]/90 border-amber-400/45 text-amber-300',
      badgeColor: 'text-amber-300',
    };
  }
  if (title.includes('tableau')) {
    return {
      coverImage: '/certificates/covers/tableau-cover.jpg',
      tag: 'TABLEAU • DATA VIZ',
      Icon: PieChart,
      pill: 'bg-[#071A1A]/90 border-teal-400/45 text-teal-300',
      badgeColor: 'text-teal-300',
    };
  }
  if (title.includes('sql')) {
    return {
      coverImage: '/certificates/covers/sql-cover.jpg',
      tag: 'SQL • DATA QUERYING',
      Icon: Database,
      pill: 'bg-[#081729]/90 border-sky-400/45 text-sky-300',
      badgeColor: 'text-sky-300',
    };
  }
  if (title.includes('infosys') || title.includes('soft skills')) {
    return {
      coverImage: '/certificates/covers/infosys-cover.jpg',
      tag: 'SOFT SKILLS • INFOSYS',
      Icon: Users,
      pill: 'bg-[#11152D]/90 border-indigo-400/45 text-indigo-300',
      badgeColor: 'text-indigo-300',
    };
  }
  if (title.includes('c++')) {
    return {
      coverImage: '/certificates/covers/cpp-prog-cover.jpg',
      tag: 'C++ OOP • GRADE A+',
      Icon: Code2,
      pill: 'bg-[#0B162C]/90 border-blue-400/45 text-blue-300',
      badgeColor: 'text-blue-300',
    };
  }
  if (title.includes('c programming')) {
    return {
      coverImage: '/certificates/covers/c-prog-cover.jpg',
      tag: 'C LANGUAGE • GRADE A+',
      Icon: Terminal,
      pill: 'bg-[#071B24]/90 border-cyan-400/45 text-cyan-300',
      badgeColor: 'text-cyan-300',
    };
  }
  return {
    coverImage: '/certificates/covers/achievement-cover.jpg',
    tag: 'ACHIEVEMENT • IMR',
    Icon: Trophy,
    pill: 'bg-[#071E17]/90 border-emerald-400/45 text-emerald-300',
    badgeColor: 'text-emerald-300',
  };
};

export const Certifications = ({
  certifications = [],
  achievements = verifiedAchievements,
}) => {
  const rowRef = useRef(null);
  const achievementsRowRef = useRef(null);

  // If no genuine certifications or achievements exist, keep section hidden
  if ((!certifications || certifications.length === 0) && (!achievements || achievements.length === 0)) {
    return null;
  }

  const scrollContainer = (ref, direction) => {
    if (!ref.current) return;
    const distance = 315;
    ref.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="max-w-[1440px] xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <SectionTitle
          badge="Credentials & Achievements"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Verified technical coursework, symposium recognition, and practical analytics credentials."
        />

        {/* Certifications Subsection Header & Left/Right Carousel Controls */}
        <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-slate-800/80">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-400 shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-heading font-bold text-slate-100 truncate">
                Certifications
              </h3>
              <p className="text-xs text-slate-400 truncate">
                Showing {certifications.length} verified{' '}
                {certifications.length === 1 ? 'credential' : 'credentials'}
              </p>
            </div>
          </div>

          {certifications.length > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollContainer(rowRef, 'left')}
                aria-label="Scroll certifications left"
                className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollContainer(rowRef, 'right')}
                aria-label="Scroll certifications right"
                className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Single Horizontal Row of Medium, Uniform Certification Cards */}
        <div
          ref={rowRef}
          className="flex flex-nowrap items-stretch gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
        >
          {certifications.map((cert, idx) => {
            const viewHref = cert.credentialUrl || cert.image || '';
            const meta = getCertificateCoverMeta(cert);
            const TagIcon = meta.Icon;

            const CoverVisual = (
              <div className="relative w-full h-36 sm:h-40 shrink-0 overflow-hidden bg-slate-950 border-b border-slate-800/80">
                <img
                  src={meta.coverImage}
                  alt={`${cert.title} cover`}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Bottom subtle dark gradient scrim matching project cards */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-85 pointer-events-none" />

                {/* Top-left Credential Pill */}
                <div className="absolute top-3 left-3 max-w-[calc(100%-3rem)]">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border backdrop-blur-md shadow-md shadow-black/50 truncate ${meta.pill}`}
                  >
                    <TagIcon className="w-3 h-3 shrink-0" />
                    <span className="truncate">{meta.tag}</span>
                  </span>
                </div>

                {/* Top-right Verified Emblem */}
                <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-950/75 border border-slate-700/70 backdrop-blur-md">
                  <BadgeCheck className={`w-3.5 h-3.5 ${meta.badgeColor}`} />
                </div>
              </div>
            );

            return (
              <motion.div
                key={cert._id || cert.title || idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex-none w-[255px] sm:w-[275px] lg:w-[295px] snap-start flex"
              >
                <GlassCard className="group flex flex-col justify-between h-full w-full">
                  {viewHref ? (
                    <a
                      href={viewHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Open original ${cert.title} certificate`}
                      className="block cursor-pointer"
                    >
                      {CoverVisual}
                    </a>
                  ) : (
                    CoverVisual
                  )}

                  {/* Balanced Medium Card Body */}
                  <div className="p-3.5 sm:p-4 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-heading font-bold text-slate-50 group-hover:text-sky-300 transition-colors leading-snug line-clamp-2 min-h-[2.5rem]">
                        {cert.title}
                      </h3>

                      <div className="flex items-center justify-between gap-2 mt-1 min-h-[1.15rem]">
                        {cert.issuer && (
                          <span className="text-xs font-medium text-teal-400 truncate">
                            {cert.issuer}
                          </span>
                        )}
                        {cert.issueDate && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 shrink-0">
                            <Calendar className="w-3 h-3" />
                            {cert.issueDate}
                          </span>
                        )}
                      </div>

                      {cert.description && (
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed line-clamp-2 min-h-[2.25rem]">
                          {cert.description}
                        </p>
                      )}
                    </div>

                    {/* Footer Action */}
                    <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      {viewHref ? (
                        <a
                          href={viewHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-600/90 hover:bg-sky-500 text-white border border-sky-400/30 transition-colors cursor-pointer font-heading"
                        >
                          <span>View Certificate</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 py-1">
                          <Award className="w-3.5 h-3.5 text-sky-400/70" />
                          Verified Record
                        </span>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Achievements Subsection */}
        <div className="mt-12">
          <div className="flex items-center justify-between gap-4 mb-5 pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                <Trophy className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-100 truncate">
                  Achievements
                </h3>
                <p className="text-xs text-slate-400 truncate">
                  {achievements.length > 0
                    ? `Showing ${achievements.length} verified ${
                        achievements.length === 1 ? 'achievement' : 'achievements'
                      }`
                    : 'Honors, awards, and competition milestones'}
                </p>
              </div>
            </div>

            {achievements.length > 0 && (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollContainer(achievementsRowRef, 'left')}
                  aria-label="Scroll achievements left"
                  className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollContainer(achievementsRowRef, 'right')}
                  aria-label="Scroll achievements right"
                  className="p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {achievements.length > 0 ? (
            <div
              ref={achievementsRowRef}
              className="flex flex-nowrap items-stretch gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth"
            >
              {achievements.map((ach, idx) => {
                const viewHref = ach.credentialUrl || ach.proofUrl || ach.image || '';
                const coverSrc = ach.coverImage || ach.image || '/certificates/covers/achievement-cover.jpg';
                const recognitionText = ach.recognition || ach.badge || 'Verified Achievement';
                const isFirstPrize = recognitionText.toLowerCase().includes('first');

                const AchievementCoverVisual = (
                  <div className="relative w-full h-36 sm:h-40 shrink-0 overflow-hidden bg-slate-950 border-b border-slate-800/80">
                    <img
                      src={coverSrc}
                      alt={`${ach.title} cover`}
                      className={`w-full h-full object-cover ${
                        ach.isPhoto ? 'object-top' : 'object-center'
                      } transition-transform duration-500 group-hover:scale-105`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-85 pointer-events-none" />
                    <div className="absolute top-3 left-3 max-w-[calc(100%-3rem)]">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border backdrop-blur-md shadow-md shadow-black/50 truncate ${
                          isFirstPrize
                            ? 'bg-[#1B1304]/90 border-amber-400/45 text-amber-300'
                            : 'bg-[#071E17]/90 border-emerald-400/45 text-emerald-300'
                        }`}
                      >
                        <Trophy className="w-3 h-3 shrink-0" />
                        <span className="truncate">{recognitionText}</span>
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-950/75 border border-slate-700/70 backdrop-blur-md">
                      <BadgeCheck
                        className={`w-3.5 h-3.5 ${
                          isFirstPrize ? 'text-amber-300' : 'text-emerald-300'
                        }`}
                      />
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={ach.id || ach.title || idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex-none w-[255px] sm:w-[275px] lg:w-[295px] snap-start flex"
                  >
                    <GlassCard className="group flex flex-col justify-between h-full w-full">
                      {viewHref ? (
                        <a
                          href={viewHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Open original ${ach.title} proof`}
                          className="block cursor-pointer"
                        >
                          {AchievementCoverVisual}
                        </a>
                      ) : (
                        AchievementCoverVisual
                      )}

                      <div className="p-3.5 sm:p-4 flex flex-col flex-grow justify-between">
                        <div>
                          <h4 className="text-sm sm:text-[15px] font-heading font-bold text-slate-50 group-hover:text-emerald-300 transition-colors leading-snug line-clamp-2 min-h-[2.5rem]">
                            {ach.title}
                          </h4>
                          <div className="flex items-center justify-between gap-2 mt-1 min-h-[1.15rem]">
                            {ach.issuer && (
                              <span className="text-xs font-medium text-teal-400 truncate">
                                {ach.issuer}
                              </span>
                            )}
                            {ach.issueDate && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 shrink-0">
                                <Calendar className="w-3 h-3" />
                                {ach.issueDate}
                              </span>
                            )}
                          </div>
                          {ach.description && (
                            <p className="text-xs text-slate-400 mt-2 leading-relaxed line-clamp-2 min-h-[2.25rem]">
                              {ach.description}
                            </p>
                          )}
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                          {viewHref ? (
                            <a
                              href={viewHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/90 hover:bg-emerald-500 text-white border border-emerald-400/30 transition-colors cursor-pointer font-heading"
                            >
                              <span>View Achievement</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 py-1">
                              <Trophy className="w-3.5 h-3.5 text-emerald-400/70" />
                              Verified Achievement
                            </span>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <GlassCard
              hoverEffect={false}
              className="p-6 md:p-7 text-center border-slate-800/80"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mx-auto mb-2.5 text-emerald-400">
                <Trophy className="w-5 h-5" />
              </div>
              <h4 className="text-sm md:text-base font-heading font-semibold text-slate-200">
                Ready for Achievements
              </h4>
              <p className="mt-1 text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
                Verified awards, honors, and achievement cards will appear here.
              </p>
            </GlassCard>
          )}
        </div>

        {/* Languages & Interests from Resume */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-400 mb-3">
              <Languages className="w-4 h-4" />
              <span>Languages</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {personalInfo.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-slate-900/80 text-slate-200 border border-slate-800"
                >
                  {lang}
                </span>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
              <Compass className="w-4 h-4" />
              <span>Interests</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {personalInfo.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-slate-900/80 text-slate-200 border border-slate-800"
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
