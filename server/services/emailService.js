import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.EMAIL_USER) {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
}

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const isEmailConfigured = () => {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.replace(/\s+/g, '').trim();
  return Boolean(user && pass);
};

const resolveFromAddress = (user, label = 'Dnyandip Portfolio') => {
  const configuredFrom = process.env.EMAIL_FROM?.trim();
  // Only reuse EMAIL_FROM if it matches the authenticated Gmail user (prevents unverified-domain rejections)
  if (configuredFrom && user && configuredFrom.toLowerCase().includes(user.toLowerCase())) {
    return configuredFrom;
  }
  return `"${label}" <${user}>`;
};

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
      family: 4, // Force IPv4 so cloud containers (e.g. Render) do not hit IPv6 ENETUNREACH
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
  const user = process.env.EMAIL_USER?.trim();
  const transporter = getTransporter();
  if (!transporter) {
    console.warn('⚠️ [SMTP Check] EMAIL_USER or EMAIL_PASS is not set in environment variables.');
    return {
      configured: false,
      authenticated: false,
      message: 'EMAIL_USER or EMAIL_PASS not configured in environment.',
    };
  }

  try {
    await transporter.verify();
    const maskedUser = user.replace(/(.{2}).*(@.*)/, '$1***$2');
    console.log(`✅ [SMTP Check] Verified Gmail SMTP (smtp.gmail.com:587) for ${maskedUser}`);
    return {
      configured: true,
      authenticated: true,
      message: 'SMTP Transporter verified successfully with Gmail (smtp.gmail.com:587).',
    };
  } catch (error) {
    console.error(
      `❌ [SMTP Verification Failed] Code: ${error.code || 'UNKNOWN'} | Status: ${error.responseCode || 'N/A'} | Error: ${error.message}`
    );
    return {
      configured: true,
      authenticated: false,
      code: error.code || null,
      responseCode: error.responseCode || null,
      error: error.message,
    };
  }
};

/**
 * Sends notification email to Dnyandip's personal inbox.
 */
export const sendContactNotification = async ({ name, email, company, subject, message }) => {
  const user = process.env.EMAIL_USER?.trim();
  const receiverEmail =
    process.env.NOTIFICATION_RECEIVER?.trim() || user || 'dnyandip40@gmail.com';

  try {
    const transporter = getTransporter();

    if (!transporter) {
      const reason = 'SMTP credentials (EMAIL_USER / EMAIL_PASS) are not configured.';
      console.error(`❌ [Email Dispatch FAILED - Notification] ${reason} Message stored without email.`);
      return { success: false, skipped: true, reason };
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    console.log(`📤 [Email Dispatch] Sending notification to ${receiverEmail} via smtp.gmail.com:587...`);

    const mailOptions = {
      from: resolveFromAddress(user, 'Portfolio Inquiries'),
      to: receiverEmail,
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subject} — from ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #050814; color: #f8fafc; padding: 32px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(139, 92, 246, 0.2);">
          <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #a78bfa; margin: 0; font-size: 20px; font-weight: 700;">📬 New Portfolio Contact Message</h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 4px 0 0 0;">Received via portfolio contact form</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 120px;"><strong>Sender:</strong></td>
              <td style="padding: 6px 0; color: #ffffff; font-size: 14px; font-weight: 600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; font-size: 13px;"><strong>Email:</strong></td>
              <td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #38bdf8; text-decoration: none; font-size: 14px;">${safeEmail}</a></td>
            </tr>
            ${safeCompany ? `
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; font-size: 13px;"><strong>Company:</strong></td>
              <td style="padding: 6px 0; color: #e2e8f0; font-size: 14px;">${safeCompany}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 6px 0; color: #94a3b8; font-size: 13px;"><strong>Subject:</strong></td>
              <td style="padding: 6px 0; color: #e2e8f0; font-size: 14px; font-weight: 600;">${safeSubject}</td>
            </tr>
          </table>

          <div style="background-color: #0d1527; padding: 20px; border-radius: 8px; border-left: 4px solid #8b5cf6; margin-bottom: 24px;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 0.5px;">Message Body</p>
            <p style="color: #f1f5f9; font-size: 14px; line-height: 1.6; white-space: pre-wrap; margin: 0;">${safeMessage}</p>
          </div>

          <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 16px; font-size: 12px; color: #64748b; text-align: center;">
            <p style="margin: 0;">Stored securely in MongoDB Atlas • Dnyandip Nehete Portfolio System</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(
      `✅ [Email Dispatch SUCCESS - Notification] Delivered to ${receiverEmail} (messageId: ${info.messageId}, accepted: ${info.accepted?.join(',') || 'yes'})`
    );
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(
      `❌ [Email Dispatch FAILED - Notification] Code: ${error.code || 'UNKNOWN'} | Status: ${error.responseCode || 'N/A'} | Error: ${error.message}`
    );
    // Return gracefully so MongoDB storage is never disrupted
    return {
      success: false,
      code: error.code || null,
      responseCode: error.responseCode || null,
      error: error.message,
    };
  }
};

/**
 * Sends an optional confirmation receipt email to the sender.
 */
export const sendSenderConfirmation = async ({ name, email, company, subject, message }) => {
  const user = process.env.EMAIL_USER?.trim();

  try {
    const transporter = getTransporter();

    if (!transporter) {
      return { success: false, skipped: true, reason: 'SMTP credentials not configured.' };
    }

    const safeName = escapeHtml(name);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const mailOptions = {
      from: resolveFromAddress(user, 'Dnyandip Nehete'),
      to: email,
      subject: `Thank you for reaching out, ${name} | Dnyandip Nehete`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #050814; color: #f8fafc; padding: 32px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(139, 92, 246, 0.2);">
          <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #a78bfa; margin: 0; font-size: 20px; font-weight: 700;">Thank You for Your Message</h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 4px 0 0 0;">Dnyandip Nehete — MERN Stack Developer &amp; Aspiring Data Analyst</p>
          </div>

          <p style="color: #e2e8f0; font-size: 14px; line-height: 1.6;">
            Hi <strong>${safeName}</strong>,
          </p>
          <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
            Thank you for getting in touch through my portfolio. I have received your message regarding <strong>"${safeSubject}"</strong> and will review your note promptly.
          </p>

          <div style="background-color: #0d1527; padding: 16px; border-radius: 8px; border-left: 3px solid #06b6d4; margin: 20px 0;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0 0 6px 0; text-transform: uppercase;">Your Message Summary</p>
            <p style="color: #cbd5e1; font-size: 13px; line-height: 1.5; white-space: pre-wrap; margin: 0;">${safeMessage}</p>
          </div>

          <p style="color: #94a3b8; font-size: 13px; line-height: 1.6;">
            In the meantime, feel free to connect with me on <a href="https://www.linkedin.com/in/dnyandip-nehete-229a76360" style="color: #38bdf8; text-decoration: none;">LinkedIn</a> or check out my work on <a href="https://github.com/dnehete03" style="color: #a78bfa; text-decoration: none;">GitHub</a>.
          </p>

          <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 16px; margin-top: 24px;">
            <p style="color: #f1f5f9; font-size: 13px; font-weight: 600; margin: 0;">Warm regards,</p>
            <p style="color: #a78bfa; font-size: 14px; font-weight: 700; margin: 4px 0 2px 0;">Dnyandip Subhash Nehete</p>
            <p style="color: #64748b; font-size: 12px; margin: 0;">MERN Stack Developer &amp; Aspiring Data Analyst • Pune, Maharashtra, India</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ [Email Dispatch SUCCESS - Confirmation] Sent to ${email} (messageId: ${info.messageId})`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(
      `❌ [Email Dispatch FAILED - Confirmation] Code: ${error.code || 'UNKNOWN'} | Error: ${error.message}`
    );
    return {
      success: false,
      code: error.code || null,
      error: error.message,
    };
  }
};
