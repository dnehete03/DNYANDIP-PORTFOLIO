import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Short description is required'],
    },
    longDescription: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['web-dev', 'data-analytics', 'fullstack', 'mern', 'aiml', 'excel-dashboard'],
      default: 'web-dev',
    },
    techStack: [
      {
        type: String,
        trim: true,
      },
    ],
    githubUrl: {
      type: String,
      default: '',
      trim: true,
    },
    liveUrl: {
      type: String,
      default: '',
      trim: true,
    },
    image: {
      type: String,
      default: '',
    },
    screenshots: [
      {
        type: String,
      },
    ],
    metrics: [
      {
        label: { type: String },
        value: { type: String },
      },
    ],
    subtitle: {
      type: String,
      default: '',
    },
    projectType: {
      type: String,
      default: '',
    },
    primaryTool: {
      type: String,
      default: '',
    },
    caseStudyLabel: {
      type: String,
      default: '',
    },
    previewTagLeft: {
      type: String,
      default: '',
    },
    previewTagRight: {
      type: String,
      default: '',
    },
    architectureHeading: {
      type: String,
      default: '',
    },
    isExcelProject: {
      type: Boolean,
      default: false,
    },
    problemStatement: {
      type: String,
      default: '',
    },
    datasetDescription: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    keyFeatures: [
      {
        type: String,
      },
    ],
    // Dedicated fields for Excel Dashboard & Data Analytics projects
    businessObjective: {
      type: String,
      default: '',
    },
    excelFeatures: [
      {
        type: String,
      },
    ],
    excelTechniques: [
      {
        type: String,
      },
    ],
    chartsAndVisualizations: [
      {
        name: { type: String },
        type: { type: String },
        description: { type: String },
      },
    ],
    interactiveFeatures: [
      {
        type: String,
      },
    ],
    workbookArchitecture: [
      {
        sheet: { type: String },
        description: { type: String },
      },
    ],
    skillsDemonstrated: [
      {
        type: String,
      },
    ],
    securityFeatures: [
      {
        type: String,
      },
    ],
    frontendTech: [
      {
        type: String,
      },
    ],
    backendTech: [
      {
        type: String,
      },
    ],
    databaseTech: [
      {
        type: String,
      },
    ],
    excelFileReady: {
      type: Boolean,
      default: false,
    },
    keyInsights: [
      {
        type: String,
      },
    ],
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

// Auto-generate slug if not provided
projectSchema.pre('save', function (next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  }
  next();
});

// Indexes for high performance querying
projectSchema.index({ category: 1, order: 1 });
projectSchema.index({ featured: 1 });

export default mongoose.model('Project', projectSchema);
