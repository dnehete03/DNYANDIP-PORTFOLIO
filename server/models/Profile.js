import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: 'Dnyandip Nehete',
      required: true,
    },
    title: {
      type: String,
      default: 'Full Stack Developer',
      required: true,
    },
    bio: {
      type: String,
      default: 'Full Stack Developer specializing in MERN stack architecture, modern responsive web applications, and intuitive digital experiences.',
    },
    about: {
      type: String,
      default: '',
    },
    availability: {
      type: String,
      default: 'Open to Opportunities',
    },
    location: {
      type: String,
      default: 'India',
    },
    email: {
      type: String,
      default: 'dnyandipnehete@gmail.com',
    },
    phone: {
      type: String,
      default: '',
    },
    github: {
      type: String,
      default: 'https://github.com/dnehete03',
    },
    linkedin: {
      type: String,
      default: 'https://www.linkedin.com/in/dnyandip-nehete-229a76360',
    },
    twitter: {
      type: String,
      default: '',
    },
    resumeUrl: {
      type: String,
      default: '/resume/Dnyandip_Nehete_Resume.pdf',
    },
    showResumeDownload: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
