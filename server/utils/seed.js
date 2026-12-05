import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';
import Project from '../models/Project.js';
import Experience from '../models/Experience.js';
import Education from '../models/Education.js';
import Certification from '../models/Certification.js';
import {
  personalInfo,
  verifiedSkills,
  verifiedProjects,
  verifiedExperience,
  verifiedEducation,
  verifiedCertifications,
} from '../../client/src/data/portfolioData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const initialProfile = {
  name: personalInfo.name,
  title: personalInfo.role,
  bio: personalInfo.bio,
  about: personalInfo.about,
  availability: personalInfo.availability,
  location: personalInfo.location,
  email: personalInfo.email,
  phone: personalInfo.phone,
  github: personalInfo.socials.github,
  linkedin: personalInfo.socials.linkedin,
  resumeUrl: personalInfo.resumeUrl,
  showResumeDownload: true,
};

const initialSkills = verifiedSkills.map((skill, idx) => ({
  name: skill.name,
  category: skill.category,
  icon: skill.icon,
  level: skill.level,
  featured: skill.featured ?? true,
  order: idx + 1,
}));

const initialProjects = verifiedProjects.map((proj, idx) => ({
  ...proj,
  order: proj.order || idx + 1,
}));

const initialExperience = verifiedExperience;
const initialEducation = verifiedEducation;
const initialCertifications = verifiedCertifications;

export const seedDatabase = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dnyandip_portfolio';
    await mongoose.connect(uri, { dbName: 'dnyandip_portfolio' });
    console.log('[Seed] Connected to MongoDB at', uri.replace(/(mongodb(?:\+srv)?:\/\/[^:]+:)([^@]+)(@)/, '$1***$3'));

    await Profile.deleteMany({});
    await Profile.create(initialProfile);
    console.log('[Seed] Verified Profile seeded.');

    await Skill.deleteMany({});
    await Skill.insertMany(initialSkills);
    console.log(`[Seed] Inserted ${initialSkills.length} verified skills.`);

    await Project.deleteMany({});
    await Project.insertMany(initialProjects);
    console.log(`[Seed] Inserted ${initialProjects.length} verified projects (including Swiggy Sales Analysis Dashboard & Mobile Sales Analysis Dashboard).`);

    await Experience.deleteMany({});
    await Experience.insertMany(initialExperience);
    console.log(`[Seed] Inserted ${initialExperience.length} training record.`);

    await Education.deleteMany({});
    await Education.insertMany(initialEducation);
    console.log(`[Seed] Inserted ${initialEducation.length} education records.`);

    await Certification.deleteMany({});
    await Certification.insertMany(initialCertifications);
    console.log(`[Seed] Inserted ${initialCertifications.length} verified certifications.`);

    console.log('[Seed] All database collections seeded with verified resume information!');
  } catch (error) {
    console.error('[Seed Error]:', error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
      console.log('[Seed] Disconnected from MongoDB.');
    }
  }
};

if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seedDatabase().then(() => process.exit(process.exitCode || 0));
}
