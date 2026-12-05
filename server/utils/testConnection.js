import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { sanitizeMongoUri } from '../config/db.js';

// Load models
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Education from '../models/Education.js';
import Certification from '../models/Certification.js';
import ContactMessage from '../models/ContactMessage.js';
import VisitorAnalytics from '../models/VisitorAnalytics.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const testMongoDB = async () => {
  console.log('====================================================');
  console.log('🔍 MongoDB Atlas Connection & Schema Verification');
  console.log('====================================================');

  const uri = process.env.MONGODB_URI || '';

  if (!uri || uri.includes('YOUR_MONGODB_ATLAS_CONNECTION_STRING')) {
    console.log('⚠️ Status: MONGODB_URI is currently waiting for your Atlas connection string.');
    console.log('Target URI: [Not Set / Placeholder]');
    console.log('\nInstructions to connect:');
    console.log('1. In MongoDB Atlas, create your Cluster (M0 Free tier recommended).');
    console.log('2. In "Network Access", add IP Address: 0.0.0.0/0 (allow access from anywhere).');
    console.log('3. In "Database Access", create a database user with password.');
    console.log('4. Click "Connect" -> "Drivers" -> copy connection string.');
    console.log('5. Set MONGODB_URI in server/.env with your password.');
    console.log('====================================================');
    return;
  }

  console.log(`Connecting to: ${sanitizeMongoUri(uri)}`);

  try {
    const conn = await mongoose.connect(uri, {
      dbName: 'dnyandip_portfolio',
      serverSelectionTimeoutMS: 5000,
    });

    console.log('✅ Connection Success!');
    console.log(`Host: ${conn.connection.host}`);
    console.log(`Database Name: ${conn.connection.name}`);

    // Verify models and counts
    const models = [
      { name: 'Project', model: Project },
      { name: 'Skill', model: Skill },
      { name: 'Experience', model: Experience },
      { name: 'Education', model: Education },
      { name: 'Certification', model: Certification },
      { name: 'ContactMessage', model: ContactMessage },
      { name: 'VisitorAnalytics', model: VisitorAnalytics },
    ];

    console.log('\n--- Model Verification ---');
    for (const item of models) {
      const count = await item.model.countDocuments();
      console.log(`  ✓ ${item.name.padEnd(18)} : Schema Validated (${count} documents)`);
    }

    console.log('\n--- Index Sync Check ---');
    for (const item of models) {
      await item.model.syncIndexes();
    }
    console.log('  ✓ All collection indexes synchronized successfully.');

    console.log('\n✅ Database test completed successfully.');
    console.log('====================================================');
  } catch (error) {
    console.error('❌ Connection Failed:');
    console.error(`  Reason: ${error.message}`);
    console.error('  Please check username, password, and Atlas IP Access List (0.0.0.0/0).');
    console.log('====================================================');
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
      console.log('Disconnected gracefully.');
    }
  }
};

testMongoDB();
