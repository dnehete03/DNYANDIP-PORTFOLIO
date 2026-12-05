import mongoose from 'mongoose';

const visitorAnalyticsSchema = new mongoose.Schema(
  {
    path: {
      type: String,
      default: '/',
    },
    referrer: {
      type: String,
      default: '',
    },
    ipAddress: {
      type: String,
      default: '',
    },
    userAgent: {
      type: String,
      default: '',
    },
    deviceType: {
      type: String,
      default: 'desktop',
      enum: ['desktop', 'mobile', 'tablet', 'other'],
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('VisitorAnalytics', visitorAnalyticsSchema);
