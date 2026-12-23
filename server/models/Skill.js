import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'mern',
        'data-analysis',
        'ms-excel',
        'databases',
        'programming',
        'data-science-ai',
        'tools',
        'fullstack',
        'analytics',
        'datascience',
        'aiml',
        'frontend',
        'backend',
        'database',
        'languages',
      ],
    },
    icon: {
      type: String,
      default: 'Code',
    },
    level: {
      type: String,
      default: 'Hands-On',
      enum: [
        'Hands-On',
        'Applied',
        'Workshop',
        'Basic',
        'Learning',
        'In Training',
        'Tooling',
        'Expert',
        'Advanced',
        'Proficient',
        'Experienced',
        'Familiar',
        'Learner',
        'Applied Experience',
      ],
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, order: 1 });
skillSchema.index({ featured: 1 });

export default mongoose.model('Skill', skillSchema);
