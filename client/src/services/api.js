import axios from 'axios';
import {
  personalInfo,
  verifiedSkills,
  verifiedProjects,
  verifiedExperience,
  verifiedEducation,
  verifiedCertifications,
} from '../data/portfolioData';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

// ===================== PROFILE =====================
export const fetchProfile = async () => {
  try {
    const res = await API.get('/profile');
    if (res.data && res.data.data) return res.data.data;
    return personalInfo;
  } catch (err) {
    return personalInfo;
  }
};

// ===================== PROJECTS =====================
export const fetchProjects = async (params = {}) => {
  try {
    const res = await API.get('/projects', { params });
    if (res.data && Array.isArray(res.data.data) && res.data.data.length > 0) {
      return res.data.data;
    }
    return verifiedProjects;
  } catch (err) {
    return verifiedProjects;
  }
};

export const fetchProjectBySlug = async (idOrSlug) => {
  const staticMatch = verifiedProjects.find(
    (p) => p.slug === idOrSlug || p.id === idOrSlug
  );
  try {
    const res = await API.get(`/projects/${idOrSlug}`);
    const dbProj = res.data.data;
    if (staticMatch && dbProj) {
      return {
        ...dbProj,
        ...staticMatch,
        githubUrl: staticMatch.githubUrl || dbProj.githubUrl,
        image: staticMatch.image || dbProj.image,
      };
    }
    return dbProj;
  } catch (err) {
    if (staticMatch) return staticMatch;
    throw err;
  }
};

// ===================== SKILLS =====================
export const fetchSkills = async (params = {}) => {
  try {
    const res = await API.get('/skills', { params });
    if (res.data && Array.isArray(res.data.data) && res.data.data.length > 0) {
      return res.data.data;
    }
    return verifiedSkills;
  } catch (err) {
    return verifiedSkills;
  }
};

// ===================== EXPERIENCE =====================
export const fetchExperience = async () => {
  try {
    const res = await API.get('/experience');
    if (res.data && Array.isArray(res.data.data) && res.data.data.length > 0) {
      return res.data.data;
    }
    return verifiedExperience;
  } catch (err) {
    return verifiedExperience;
  }
};

// ===================== EDUCATION =====================
export const fetchEducation = async () => {
  try {
    const res = await API.get('/education');
    if (res.data && Array.isArray(res.data.data) && res.data.data.length > 0) {
      return res.data.data;
    }
    return verifiedEducation;
  } catch (err) {
    return verifiedEducation;
  }
};

// ===================== CERTIFICATIONS =====================
export const fetchCertifications = async () => {
  try {
    const res = await API.get('/certifications');
    if (res.data && Array.isArray(res.data.data) && res.data.data.length > 0) {
      return res.data.data;
    }
    return verifiedCertifications;
  } catch (err) {
    return verifiedCertifications;
  }
};

// ===================== CONTACT =====================
export const sendContactMessageAPI = async (payload) => {
  const res = await API.post('/contact', payload);
  return res.data;
};

// ===================== ANALYTICS =====================
export const trackVisitAPI = async (data) => {
  try {
    await API.post('/analytics/visit', data);
  } catch (e) {
    // Silent
  }
};

export default API;
