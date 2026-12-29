import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CustomCursor from '../components/animations/CustomCursor';
import Hero from '../sections/Hero/Hero';
import About from '../sections/About/About';
import Skills from '../sections/Skills/Skills';
import Projects from '../sections/Projects/Projects';
import Dashboards from '../sections/Dashboards/Dashboards';
import Experience from '../sections/Experience/Experience';
import Education from '../sections/Education/Education';
import Certifications from '../sections/Certifications/Certifications';
import Contact from '../sections/Contact/Contact';
import {
  fetchProfile,
  fetchProjects,
  fetchSkills,
  fetchExperience,
  fetchEducation,
  fetchCertifications,
  trackVisitAPI,
} from '../services/api';
import {
  personalInfo,
  verifiedSkills,
  verifiedProjects,
  verifiedExperience,
  verifiedEducation,
  verifiedCertifications,
} from '../data/portfolioData';

export const Home = () => {
  const [profile, setProfile] = useState(personalInfo);
  const [projects, setProjects] = useState(verifiedProjects);
  const [skills, setSkills] = useState(verifiedSkills);
  const [experience, setExperience] = useState(verifiedExperience);
  const [education, setEducation] = useState(verifiedEducation);
  const [certifications, setCertifications] = useState(verifiedCertifications);

  useEffect(() => {
    // Record visit analytics
    const deviceType =
      window.innerWidth < 640
        ? 'mobile'
        : window.innerWidth < 1024
        ? 'tablet'
        : 'desktop';
    trackVisitAPI({ path: '/', referrer: document.referrer, deviceType });

    // Fetch dynamic content
    const loadData = async () => {
      try {
        const [
          profileData,
          projectsData,
          skillsData,
          expData,
          eduData,
          certData,
        ] = await Promise.allSettled([
          fetchProfile(),
          fetchProjects(),
          fetchSkills(),
          fetchExperience(),
          fetchEducation(),
          fetchCertifications(),
        ]);

        if (profileData.status === 'fulfilled' && profileData.value) {
          setProfile((prev) => ({
            ...prev,
            ...profileData.value,
            // Preserve canonical resume identity fields if DB has stale defaults
            role: personalInfo.role,
            bio: personalInfo.bio,
            about: personalInfo.about,
            avatar: personalInfo.avatar,
            resumeUrl: personalInfo.resumeUrl,
            availability: personalInfo.availability,
            github: personalInfo.socials.github,
            linkedin: personalInfo.socials.linkedin,
          }));
        }
        if (projectsData.status === 'fulfilled' && Array.isArray(projectsData.value) && projectsData.value.length > 0) {
          const hasSwiggy = projectsData.value.some(
            (p) => p.slug === 'swiggy-sales-analysis-excel-dashboard'
          );
          const hasCodeCraft = projectsData.value.some(
            (p) => p.slug === 'codecraft-projects-academic-marketplace'
          );
          if (hasSwiggy && hasCodeCraft) {
            const enriched = projectsData.value.map((dbProj) => {
              const staticMatch = verifiedProjects.find((vp) => vp.slug === dbProj.slug);
              if (!staticMatch) return dbProj;
              return {
                ...dbProj,
                ...staticMatch,
                githubUrl: staticMatch.githubUrl || dbProj.githubUrl,
                image: staticMatch.image || dbProj.image,
              };
            });
            const existingSlugs = new Set(enriched.map((p) => p.slug));
            const additionalVerified = verifiedProjects.filter(
              (vp) => !existingSlugs.has(vp.slug)
            );
            setProjects([...enriched, ...additionalVerified]);
          }
        }
        if (skillsData.status === 'fulfilled' && Array.isArray(skillsData.value) && skillsData.value.length > 0) {
          const hasCombinedSkills =
            skillsData.value.some((s) => s.category === 'data-analysis') &&
            skillsData.value.some((s) => s.category === 'mern');
          if (hasCombinedSkills) {
            const existingSkillNames = new Set(skillsData.value.map((s) => s.name));
            const additionalSkills = verifiedSkills.filter(
              (vs) => !existingSkillNames.has(vs.name)
            );
            setSkills([...skillsData.value, ...additionalSkills]);
          }
        }
        if (expData.status === 'fulfilled' && Array.isArray(expData.value) && expData.value.length > 0) {
          const hasCombinedExp =
            expData.value.some((e) => e.organization?.toLowerCase().includes('yes infotech')) &&
            expData.value.some((e) => e.organization?.toLowerCase().includes('digitalspring'));
          if (hasCombinedExp) {
            setExperience(expData.value);
          }
        }
        if (eduData.status === 'fulfilled' && Array.isArray(eduData.value) && eduData.value.length > 0) {
          const isSyncedEdu = eduData.value.some((e) => e.grade === 'CGPA: 8.94/10');
          if (isSyncedEdu) {
            setEducation(eduData.value);
          }
        }
        if (certData.status === 'fulfilled' && Array.isArray(certData.value) && certData.value.length > 0) {
          const isSyncedCert = certData.value.some((c) => c.title === 'Power BI');
          if (isSyncedCert) {
            const enrichedCerts = certData.value
              .filter((dbCert) => !dbCert.title?.toLowerCase().includes('it-festa'))
              .map((dbCert) => {
                const staticMatch = verifiedCertifications.find(
                  (vc) => vc.title === dbCert.title
                );
                if (!staticMatch) return dbCert;
                return {
                  ...dbCert,
                  ...staticMatch,
                  image: staticMatch.image || dbCert.image,
                  credentialUrl: staticMatch.credentialUrl || dbCert.credentialUrl,
                };
              });
            const existingCertTitles = new Set(enrichedCerts.map((c) => c.title));
            const additionalCerts = verifiedCertifications.filter(
              (vc) => !existingCertTitles.has(vc.title)
            );
            setCertifications([...enrichedCerts, ...additionalCerts]);
          }
        }
      } catch (err) {
        console.warn('Data hydration fallback active');
      }
    };

    loadData();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#090D16] text-slate-200 selection:bg-sky-500 selection:text-white">
      <CustomCursor />
      <Navbar />

      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Dashboards projects={projects} />
        <Experience experiences={experience} />
        <Education educations={education} />
        <Certifications certifications={certifications} />
        <Contact profile={profile} />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
