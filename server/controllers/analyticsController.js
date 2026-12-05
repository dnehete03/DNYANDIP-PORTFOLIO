import VisitorAnalytics from '../models/VisitorAnalytics.js';
import mongoose from 'mongoose';

export const recordVisit = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(200).json({ success: true, mocked: true });
    }

    const { path, referrer, deviceType } = req.body;
    const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';
    const userAgent = req.headers['user-agent'] || '';

    await VisitorAnalytics.create({
      path: path || '/',
      referrer: referrer || '',
      ipAddress,
      userAgent,
      deviceType: deviceType || 'desktop',
    });

    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
};
