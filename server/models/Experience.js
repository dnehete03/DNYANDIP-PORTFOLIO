import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    organization: {
      type: String,
      required: [true, 'Organization name is required'],
      trim: true,
    },
    position: {
      type: String,
      required: [true, 'Position/Role is required'],
      trim: true,
    },
    location: {
      type: String,
      default: '',
    },
    type: {
      type: String,
      default: 'Internship / Training',
      enum: ['Full-time', 'Internship', 'Training', 'Internship / Training', 'Contract', 'Part-time', 'Freelance'],
    },
    startDate: {
      type: String,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: String,
      default: '',
    },
    current: {
      type: Boolean,
      default: false,
    },
    description: {
      type: String,
      default: '',
    },
    responsibilities: [
      {
        type: String,
      },
    ],
    technologies: [
      {
        type: String,
      },
    ],
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);
