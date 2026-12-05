import Profile from '../models/Profile.js';
import mongoose from 'mongoose';

const DEFAULT_PROFILE = {
  name: 'Dnyandip Subhash Nehete',
  shortName: 'Dnyandip Nehete',
  title: 'Aspiring Data Analyst & Data Scientist',
  role: 'Aspiring Data Analyst & Data Scientist',
  bio: 'Aspiring Data Analyst and Data Scientist with an Integrated MCA (CGPA 8.86/10) and hands-on experience in SQL, Python, Power BI, Tableau, and MS Excel. Built interactive sales dashboards using Pivot Tables, DAX-based KPIs, and slicers to turn raw data into clear business insights. Currently pursuing Data Science with AI and ML training at Yes Infotech, Pune, seeking entry-level Data Analytics and Data Science opportunities.',
  about: 'I am Dnyandip Subhash Nehete, an Integrated MCA graduate (CGPA 8.86/10) from the Institute of Management and Research, Jalgaon, and an aspiring Data Analyst and Data Scientist based in Pune, India. I have hands-on experience with SQL, Python, Power BI, Tableau, and MS Excel, building interactive sales dashboards using Pivot Tables, DAX-based KPIs, Map Charts, and slicers to turn raw data into clear business insights.',
  availability: 'Seeking Entry-Level Data Analyst & Data Science Roles',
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
