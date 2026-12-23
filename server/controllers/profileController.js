import Profile from '../models/Profile.js';
import mongoose from 'mongoose';

const DEFAULT_PROFILE = {
  name: 'Dnyandip Subhash Nehete',
  shortName: 'Dnyandip Nehete',
  title: 'MERN Stack Developer & Aspiring Data Analyst',
  role: 'MERN Stack Developer & Aspiring Data Analyst',
  bio: 'Integrated MCA graduate (CGPA 8.94/10) and aspiring MERN Stack Developer & Data Analyst with hands-on experience in MongoDB, Express.js, React.js, Node.js, SQL, Python, Power BI, Tableau, and MS Excel. Built full-stack web applications and interactive sales dashboards, and currently pursuing Data Science with AI and ML training at Yes Infotech, Pune.',
  about: 'I am Dnyandip Subhash Nehete, an Integrated MCA graduate (CGPA 8.94/10) from the Institute of Management and Research, Jalgaon, based in Pune, India. I combine full-stack MERN Stack development skills (MongoDB, Express.js, React.js, Node.js, REST APIs, and responsive UI engineering) with practical Data Analytics and Data Science experience across SQL, Python, Power BI, Tableau, and MS Excel.',
  availability: 'Open to Work • Actively Looking for Opportunities',
  location: 'Pune, Maharashtra, India',
  email: 'dnyandip40@gmail.com',
  phone: '+91 7558385525',
  github: 'https://github.com/dnehete03',
  linkedin: 'https://www.linkedin.com/in/dnyandip-nehete-229a76360',
  twitter: '',
  avatar: '/images/dnyandip-profile.png',
  resumeUrl: '/resume/Dnyandip_Nehete_Resume.pdf',
  showResumeDownload: true,
};

export const getProfile = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(200).json({
        success: true,
        data: DEFAULT_PROFILE,
      });
    }

    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(DEFAULT_PROFILE);
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};
