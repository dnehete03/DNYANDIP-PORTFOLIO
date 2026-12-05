import Education from '../models/Education.js';
import mongoose from 'mongoose';

export const getEducations = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected yet',
      });
    }

    const educations = await Education.find().sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: educations.length,
      data: educations,
    });
  } catch (error) {
    next(error);
  }
};
