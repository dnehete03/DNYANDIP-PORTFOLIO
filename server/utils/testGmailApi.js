import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import ContactMessage from '../models/ContactMessage.js';
import { verifyEmailService, sendContactNotification } from '../services/emailService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const shouldSend = process.argv.includes('--send');
const shouldTestFullFlow = process.argv.includes('--full');

const run = async () => {
  console.log('=== Gmail API OAuth 2.0 Verification ===');
  const verifyResult = await verifyEmailService();
  console.log('Auth Verification Result:', verifyResult);

  if (!verifyResult.authenticated) {
    console.error('\n❌ Cannot proceed with email send test until OAuth 2.0 credentials are configured and valid.');
    process.exit(1);
  }

  if (shouldTestFullFlow) {
    console.log('\n=== Full Flow Test: MongoDB Save + Gmail API Notification ===');
    await connectDB();
    if (mongoose.connection.readyState !== 1) {
      console.error('❌ MongoDB Atlas is not connected.');
      process.exit(1);
    }

    const doc = await ContactMessage.create({
      name: 'Portfolio Verification Test',
      email: 'noreply-test@example.com',
      company: 'Automated Check',
      subject: 'Gmail API HTTPS Verification Test',
      message: 'Automated verification test confirming MongoDB save and Gmail API HTTPS notification dispatch.',
      status: 'new',
      isRead: false,
    });

    console.log(`✅ MongoDB ContactMessage saved with ID: ${doc._id}`);

    const sendRes = await sendContactNotification({
      contactId: doc._id.toString(),
      name: doc.name,
      email: doc.email,
      company: doc.company,
      subject: doc.subject,
      message: doc.message,
    });

    console.log('Gmail API Notification Result:', sendRes);

    // Verify dedupe blocks accidental duplicate notification on retry with same contactId
    const retryRes = await sendContactNotification({
      contactId: doc._id.toString(),
      name: doc.name,
      email: doc.email,
      company: doc.company,
      subject: doc.subject,
      message: doc.message,
    });
    console.log('Duplicate Retry Guard Result:', retryRes);

    await ContactMessage.findByIdAndDelete(doc._id);
    console.log(`🧹 Cleaned up temporary test ContactMessage: ${doc._id}`);
    await mongoose.disconnect();

    process.exit(sendRes.success ? 0 : 1);
  }

  if (shouldSend) {
    console.log('\n=== Sending Direct Gmail API Test Notification ===');
    const sendRes = await sendContactNotification({
      contactId: `cli_test_${Date.now()}`,
      name: 'Portfolio Verification Test',
      email: 'noreply-test@example.com',
      company: 'Automated Check',
      subject: 'Gmail API HTTPS Test Email',
      message: 'This test confirms your Render backend can send Gmail notifications over HTTPS (port 443) via the Gmail API.',
    });
    console.log('Gmail API Send Result:', sendRes);
    process.exit(sendRes.success ? 0 : 1);
  }

  console.log('\nTip: Run "node utils/testGmailApi.js --send" or "node utils/testGmailApi.js --full" to dispatch a real test email.');
  process.exit(0);
};

run().catch((err) => {
  console.error('❌ Verification script error:', err.message);
  process.exit(1);
});
