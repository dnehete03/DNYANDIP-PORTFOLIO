import Experience from '../models/Experience.js';
import mongoose from 'mongoose';

export const getExperiences = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected yet',
      });
    }

    const experiences = await Experience.find().sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: experiences.length,
      data: experiences,
    });
  } catch (error) {
    next(error);
  }
};
