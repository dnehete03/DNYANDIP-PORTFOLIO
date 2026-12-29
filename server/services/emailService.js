import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.EMAIL_USER) {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
}

/**
 * Creates and returns a Nodemailer transporter configured for Gmail SMTP on port 587.
 */
export const getTransporter = () => {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.replace(/\s+/g, '').trim();

  if (user && pass) {
    return nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // false for port 587 with STARTTLS
      auth: {
        user,
        pass,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,
      tls: {
        rejectUnauthorized: true,
      },
    });
  }
  return null;
};

/**
 * Verifies that the Nodemailer transporter can connect and authenticate.
 */
export const verifyTransporter = async () => {
  const transporter = getTransporter();
  if (!transporter) {
    return {
      configured: false,
      message: 'EMAIL_USER or EMAIL_PASS not configured in server/.env',
    };
  }

  try {
    await transporter.verify();
    return {
      configured: true,
      authenticated: true,
      message: 'SMTP Transporter verified successfully with Gmail (smtp.gmail.com:587).',
    };
  } catch (error) {
    console.error('❌ [SMTP Verification Error]:', error.message);
    return {
      configured: true,
      authenticated: false,
      error: error.message,
    };
  }
};

/**
 * Sends notification email to Dnyandip's personal inbox.
 */
export const sendContactNotification = async ({ name, email, company, subject, message }) => {
  try {
    const transporter = getTransporter();

    if (!transporter) {
      console.log('ℹ️ [Email Service Notice] SMTP credentials not set. Message safely stored in MongoDB:');
      console.log(`   From: ${name} (${email})${company ? ` @ ${company}` : ''} | Subject: ${subject}`);
      return { success: true, mocked: true };
    }

    const receiverEmail = process.env.NOTIFICATION_RECEIVER || process.env.EMAIL_USER || 'dnyandip40@gmail.com';

    const mailOptions = {
      from: process.env.EMAIL_FROM || `"Portfolio Inquiries" <${process.env.EMAIL_USER}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject} — from ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #050814; color: #f8fafc; padding: 32px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(139, 92, 246, 0.2);">
          <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #a78bfa; margin: 0; font-size: 20px; font-weight: 700;">📬 New Portfolio Contact Message</h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 4px 0 0 0;">Received via dnyandipnehete.dev contact form</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 120px;"><strong>Sender:</strong></td>
              <td style="padding: 6px 0; color: #ffffff; font-size: 14px; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; font-size: 13px;"><strong>Email:</strong></td>
              <td style="padding: 6px 0;"><a href="mailto:${email}" style="color: #38bdf8; text-decoration: none; font-size: 14px;">${email}</a></td>
            </tr>
            ${company ? `
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; font-size: 13px;"><strong>Company:</strong></td>
              <td style="padding: 6px 0; color: #e2e8f0; font-size: 14px;">${company}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; font-size: 13px;"><strong>Subject:</strong></td>
              <td style="padding: 6px 0; color: #e2e8f0; font-size: 14px; font-weight: 600;">${subject}</td>
            </tr>
          </table>

          <div style="background-color: #0d1527; padding: 20px; border-radius: 8px; border-left: 4px solid #8b5cf6; margin-bottom: 24px;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 0.5px;">Message Body</p>
            <p style="color: #f1f5f9; font-size: 14px; line-height: 1.6; white-space: pre-wrap; margin: 0;">${message}</p>
          </div>

          <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 16px; font-size: 12px; color: #64748b; text-align: center;">
            <p style="margin: 0;">Stored securely in MongoDB Atlas • Dnyandip Nehete Portfolio System</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ [Email Service] Personal notification sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ [Email Service Error - Notification]:', error.message);
    // Return gracefully so MongoDB storage is never disrupted
    return { success: false, error: error.message };
  }
};

/**
 * Sends an optional confirmation receipt email to the sender.
 */
export const sendSenderConfirmation = async ({ name, email, company, subject, message }) => {
  try {
    const transporter = getTransporter();

    if (!transporter) {
      return { success: true, skipped: true };
    }

    const mailOptions = {
      from: process.env.EMAIL_FROM || `"Dnyandip Nehete" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Thank you for reaching out, ${name} | Dnyandip Nehete`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #050814; color: #f8fafc; padding: 32px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(139, 92, 246, 0.2);">
          <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #a78bfa; margin: 0; font-size: 20px; font-weight: 700;">Thank You for Your Message</h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 4px 0 0 0;">Dnyandip Nehete — Full Stack Developer & Tech Enthusiast</p>
          </div>

          <p style="color: #e2e8f0; font-size: 14px; line-height: 1.6;">
            Hi <strong>${name}</strong>,
          </p>
          <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
            Thank you for getting in touch through my portfolio. I have received your message regarding <strong>"${subject}"</strong> and will review your note promptly.
          </p>

          <div style="background-color: #0d1527; padding: 16px; border-radius: 8px; border-left: 3px solid #06b6d4; margin: 20px 0;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0 0 6px 0; text-transform: uppercase;">Your Message Summary</p>
            <p style="color: #cbd5e1; font-size: 13px; line-height: 1.5; white-space: pre-wrap; margin: 0;">${message}</p>
          </div>

          <p style="color: #94a3b8; font-size: 13px; line-height: 1.6;">
            In the meantime, feel free to connect with me on <a href="https://www.linkedin.com/in/dnyandip-nehete-229a76360" style="color: #38bdf8; text-decoration: none;">LinkedIn</a> or check out my work on <a href="https://github.com/dnehete03" style="color: #a78bfa; text-decoration: none;">GitHub</a>.
          </p>

          <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 16px; margin-top: 24px;">
            <p style="color: #f1f5f9; font-size: 13px; font-weight: 600; margin: 0;">Warm regards,</p>
            <p style="color: #a78bfa; font-size: 14px; font-weight: 700; margin: 4px 0 2px 0;">Dnyandip Subhash Nehete</p>
            <p style="color: #64748b; font-size: 12px; margin: 0;">Aspiring Data Analyst &amp; Data Scientist • Pune, Maharashtra, India</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ [Email Service] Sender confirmation sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('⚠️ [Email Service Notice - Confirmation]:', error.message);
    return { success: false, error: error.message };
  }
};
