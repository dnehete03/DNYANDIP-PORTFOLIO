import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './app.js';
import { connectDB } from './config/db.js';
import { verifyEmailService } from './services/emailService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

const PORT = process.env.PORT || 5001;

// Start Server
const startServer = async () => {
  // Connect to database
  await connectDB();

  // Verify Gmail API OAuth 2.0 HTTPS configuration on startup (safe diagnostic, never exposes credentials)
  verifyEmailService().catch((err) => {
    console.warn('[Startup Gmail API Notice]:', err.message);
  });

  const server = app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 Dnyandip Portfolio Backend API Server Running`);
    console.log(`📡 URL: http://localhost:${PORT}`);
    console.log(`🩺 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🛡️  Mode: ${process.env.NODE_ENV || 'development'}`);
    console.log(`====================================================`);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (err) => {
    console.error(`[Unhandled Rejection]: ${err.message}`);
  });

  // Handle SIGTERM & SIGINT
  process.on('SIGTERM', () => {
    console.log('[Server] SIGTERM received. Gracefully shutting down...');
    server.close(() => process.exit(0));
  });

  process.on('SIGINT', () => {
    console.log('[Server] SIGINT received. Gracefully shutting down...');
    server.close(() => process.exit(0));
  });
};

startServer();
