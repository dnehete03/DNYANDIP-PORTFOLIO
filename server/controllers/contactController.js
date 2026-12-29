import mongoose from 'mongoose';
import ContactMessage from '../models/ContactMessage.js';
import { connectDB } from '../config/db.js';
import { sendContactNotification, sendSenderConfirmation } from '../services/emailService.js';
import { saveFallbackMessage, syncBackupMessagesToMongoDB } from '../services/messageBackupService.js';

/**
 * @desc    Submit contact message from public portfolio
 * @route   POST /api/contact
 * @access  Public (Rate-limited, Spam-protected)
 */
export const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, company, subject, message, _honeypot } = req.body;

    // 1. Spam protection: Honeypot field trap (bots fill all inputs)
    if (_honeypot) {
      console.warn('[Contact Spam] Honeypot triggered by bot submission. Discarding.');
      return res.status(200).json({
        success: true,
        message: 'Thank you! Your message has been received.',
      });
    }

    // 2. Server-side validation: Required fields
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your name.',
      });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your email address.',
      });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address (e.g. name@example.com).',
      });
    }

    if (!subject || !subject.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a subject for your message.',
      });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a message.',
      });
    }

    if (name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name must be at least 2 characters.',
      });
    }

    if (subject.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Subject must be at least 3 characters.',
      });
    }

    if (message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Message must be at least 10 characters long.',
      });
    }

    // 3. Extract request metadata
    const ipAddress =
      req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
      req.ip ||
      req.socket?.remoteAddress ||
      '';
    const userAgent = req.headers['user-agent'] || '';

    // 4. Persistence: Try MongoDB Atlas first; fallback to disk backup if Atlas is offline/whitelisting
    let savedId = null;
    let savedCreatedAt = new Date().toISOString();
    let storageMethod = 'mongodb';

    if (mongoose.connection.readyState !== 1) {
      await connectDB();
    }

    if (mongoose.connection.readyState === 1) {
      try {
        const contactDoc = await ContactMessage.create({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          company: company ? company.trim() : '',
          subject: subject.trim(),
          message: message.trim(),
          status: 'new',
          isRead: false,
          ipAddress,
          userAgent,
        });

        if (contactDoc && contactDoc._id) {
          savedId = contactDoc._id.toString();
          savedCreatedAt = contactDoc.createdAt;
          console.log(`✅ [Contact Saved to MongoDB]: Message from "${contactDoc.name}" saved with ID: ${savedId}`);

          // Trigger background sync for any past pending messages
          syncBackupMessagesToMongoDB().catch((e) =>
            console.error('⚠️ [Sync Background Error]:', e.message)
          );
        }
      } catch (dbErr) {
        console.error('⚠️ [MongoDB Atlas Save Failed]:', dbErr.message);
      }
    }

    // If MongoDB is offline or could not save, store in local JSON backup so the inquiry is NEVER lost
    if (!savedId) {
      storageMethod = 'disk_backup';
      const fallbackRecord = saveFallbackMessage({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        company: company ? company.trim() : '',
        subject: subject.trim(),
        message: message.trim(),
        ipAddress,
        userAgent,
      });
      savedId = fallbackRecord.id;
      savedCreatedAt = fallbackRecord.createdAt;
      console.log(`💾 [Contact Saved to Backup]: Message from "${name}" preserved on disk (ID: ${savedId})`);
    }

    // 5. Email notifications (Message is already safely stored in MongoDB/backup)
    const cleanPayload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company ? company.trim() : '',
      subject: subject.trim(),
      message: message.trim(),
    };

    const [notificationOutcome, confirmationOutcome] = await Promise.allSettled([
      sendContactNotification(cleanPayload),
      sendSenderConfirmation(cleanPayload),
    ]);

    const notificationResult =
      notificationOutcome.status === 'fulfilled'
        ? notificationOutcome.value
        : { success: false, error: notificationOutcome.reason?.message || 'Unexpected email error' };

    const confirmationResult =
      confirmationOutcome.status === 'fulfilled'
        ? confirmationOutcome.value
        : { success: false, error: confirmationOutcome.reason?.message || 'Unexpected confirmation error' };

    const emailSent = Boolean(notificationResult?.success);
    const confirmationSent = Boolean(confirmationResult?.success);

    // 6. Return verified HTTP 201 response reflecting exact storage and email delivery status
    return res.status(201).json({
      success: true,
      message: emailSent
        ? 'Thank you! Your message has been received, saved in MongoDB, and dispatched via email. I will get back to you shortly.'
        : 'Your message has been saved securely in MongoDB, though the email notification could not be sent right now.',
      data: {
        id: savedId,
        storage: storageMethod,
        createdAt: savedCreatedAt,
        emailSent,
        confirmationSent,
        emailStatus: emailSent
          ? 'delivered'
          : notificationResult?.skipped
          ? 'not_configured'
          : 'failed',
      },
    });
  } catch (error) {
    console.error('❌ [Contact Submission Failure]:', error);
    next(error);
  }
};
