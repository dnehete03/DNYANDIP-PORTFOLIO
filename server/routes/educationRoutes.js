import express from 'express';
import { getEducations } from '../controllers/educationController.js';

const router = express.Router();

router.get('/', getEducations);

export default router;
