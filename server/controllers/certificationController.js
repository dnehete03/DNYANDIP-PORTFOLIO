import Certification from '../models/Certification.js';
import mongoose from 'mongoose';

export const getCertifications = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected yet',
      });
    }

    const certs = await Certification.find().sort({ order: 1, issueDate: -1 });

    res.status(200).json({
      success: true,
      count: certs.length,
      data: certs,
    });
  } catch (error) {
    next(error);
  }
};
