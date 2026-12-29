import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.EMAIL_USER) {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
}

const stripQuotes = (val = '') => String(val).trim().replace(/^['"]|['"]$/g, '').trim();

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const getSmtpCredentials = () => {
  const user = stripQuotes(process.env.EMAIL_USER || '');
  const pass = stripQuotes(process.env.EMAIL_PASS || '').replace(/\s+/g, '');
  return { user, pass };
};

const getHttpEmailConfig = () => ({
  resendApiKey: stripQuotes(process.env.RESEND_API_KEY || ''),
  brevoApiKey: stripQuotes(process.env.BREVO_API_KEY || ''),
  googleScriptUrl: stripQuotes(process.env.GOOGLE_SCRIPT_EMAIL_URL || ''),
});

let lastSmtpStatus = {
  checkedAt: null,
  provider: null,
  configured: false,
  authenticated: false,
  port: null,
  code: null,
  responseCode: null,
};

export const isEmailConfigured = () => {
  const { resendApiKey, brevoApiKey, googleScriptUrl } = getHttpEmailConfig();
  if (resendApiKey || brevoApiKey || googleScriptUrl) return true;
  const { user, pass } = getSmtpCredentials();
  return Boolean(user && pass);
};

export const getLastSmtpStatus = () => ({
  ...lastSmtpStatus,
  configured: isEmailConfigured(),
});

const resolveFromAddress = (user, label = 'Portfolio Inquiries') => {
  const configuredFrom = stripQuotes(process.env.EMAIL_FROM || '');
  if (configuredFrom && user && configuredFrom.toLowerCase().includes(user.toLowerCase())) {
    return configuredFrom;
  }
  return `"${label}" <${user}>`;
};

const createSmtpTransporter = ({ port = 587, secure = false } = {}) => {
  const { user, pass } = getSmtpCredentials();
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port,
    secure, // false = STARTTLS (587), true = implicit TLS (465)
    family: 4, // Force IPv4 so cloud containers do not hit IPv6 ENETUNREACH
    auth: {
      user,
      pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    tls: {
      rejectUnauthorized: true,
    },
  });
};

export const getTransporter = () => createSmtpTransporter({ port: 587, secure: false });

const SMTP_TRANSIENT_CODES = new Set([
  'ETIMEDOUT',
  'ESOCKET',
  'ECONNRESET',
  'ECONNREFUSED',
  'EHOSTUNREACH',
  'ENETUNREACH',
  'EAI_AGAIN',
  'EPIPE',
]);

const isTransientSmtpError = (error) => {
  if (!error) return false;
  if (error.code && SMTP_TRANSIENT_CODES.has(error.code)) return true;
  const msg = (error.message || '').toLowerCase();
  return (
    msg.includes('timeout') ||
    msg.includes('greeting never received') ||
    msg.includes('connection closed')
  );
};

/**
 * Send email over HTTPS (port 443) when an HTTP email API is configured.
 * Bypasses cloud PaaS (e.g. Render Free Tier) outbound TCP SMTP port blocks (25/465/587).
 */
const sendViaHttpsProvider = async ({ to, replyTo, subject, html, text }, contextLabel) => {
  const { resendApiKey, brevoApiKey, googleScriptUrl } = getHttpEmailConfig();
  const { user } = getSmtpCredentials();
  const senderEmail = user || 'dnyandip40@gmail.com';

  // 1. Brevo Transactional Email API (free 300/day over HTTPS 443)
  if (brevoApiKey) {
    try {
      console.log(`📤 [HTTPS Email - ${contextLabel}] Dispatching via Brevo API (port 443)...`);
      const resp = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': brevoApiKey,
        },
        body: JSON.stringify({
          sender: { name: 'Dnyandip Portfolio', email: stripQuotes(process.env.BREVO_SENDER_EMAIL || senderEmail) },
          to: [{ email: to }],
          ...(replyTo ? { replyTo: { email: replyTo } } : {}),
          subject,
          htmlContent: html,
        }),
        signal: AbortSignal.timeout(15000),
      });

      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        console.error(`❌ [HTTPS Email FAILED - Brevo] HTTP ${resp.status}: ${body?.message || resp.statusText}`);
        return { success: false, provider: 'brevo', code: `HTTP_${resp.status}`, error: body?.message || resp.statusText };
      }

      lastSmtpStatus = {
        checkedAt: new Date().toISOString(),
        provider: 'brevo-https',
        configured: true,
        authenticated: true,
        port: 443,
        code: null,
        responseCode: resp.status,
      };
      console.log(`✅ [HTTPS Email Delivered - Brevo] Accepted for ${to} (messageId: ${body?.messageId || 'ok'})`);
      return { success: true, provider: 'brevo', messageId: body?.messageId || null, accepted: [to] };
    } catch (error) {
      console.error(`❌ [HTTPS Email FAILED - Brevo] ${error.message}`);
      return { success: false, provider: 'brevo', code: error.code || 'HTTPS_ERROR', error: error.message };
    }
  }

  // 2. Resend Email API (free 3,000/month over HTTPS 443)
  if (resendApiKey) {
    try {
      console.log(`📤 [HTTPS Email - ${contextLabel}] Dispatching via Resend API (port 443)...`);
      const fromAddress = stripQuotes(process.env.RESEND_FROM || '') || 'Dnyandip Portfolio <onboarding@resend.dev>';
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [to],
          ...(replyTo ? { reply_to: replyTo } : {}),
          subject,
          html,
        }),
        signal: AbortSignal.timeout(15000),
      });

      const body = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        console.error(`❌ [HTTPS Email FAILED - Resend] HTTP ${resp.status}: ${body?.message || resp.statusText}`);
        return { success: false, provider: 'resend', code: `HTTP_${resp.status}`, error: body?.message || resp.statusText };
      }

      lastSmtpStatus = {
        checkedAt: new Date().toISOString(),
        provider: 'resend-https',
        configured: true,
        authenticated: true,
        port: 443,
        code: null,
        responseCode: resp.status,
      };
      console.log(`✅ [HTTPS Email Delivered - Resend] Accepted for ${to} (id: ${body?.id || 'ok'})`);
      return { success: true, provider: 'resend', messageId: body?.id || null, accepted: [to] };
    } catch (error) {
      console.error(`❌ [HTTPS Email FAILED - Resend] ${error.message}`);
      return { success: false, provider: 'resend', code: error.code || 'HTTPS_ERROR', error: error.message };
    }
  }

  // 3. Google Apps Script Gmail Webhook (HTTPS 443 -> Gmail MailApp)
  if (googleScriptUrl) {
    try {
      console.log(`📤 [HTTPS Email - ${contextLabel}] Dispatching via Google Apps Script Webhook...`);
      const resp = await fetch(googleScriptUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ to, replyTo, subject, html, text }),
        signal: AbortSignal.timeout(15000),
      });

      if (!resp.ok) {
        console.error(`❌ [HTTPS Email FAILED - Google Script] HTTP ${resp.status}: ${resp.statusText}`);
        return { success: false, provider: 'google-script', code: `HTTP_${resp.status}`, error: resp.statusText };
      }

      lastSmtpStatus = {
        checkedAt: new Date().toISOString(),
        provider: 'google-script-https',
        configured: true,
        authenticated: true,
        port: 443,
        code: null,
        responseCode: resp.status,
      };
      console.log(`✅ [HTTPS Email Delivered - Google Script] Dispatched to ${to}`);
      return { success: true, provider: 'google-script', accepted: [to] };
    } catch (error) {
      console.error(`❌ [HTTPS Email FAILED - Google Script] ${error.message}`);
      return { success: false, provider: 'google-script', code: error.code || 'HTTPS_ERROR', error: error.message };
    }
  }

  return null;
};

/**
 * Verifies email transport readiness (HTTPS API if configured, otherwise Gmail SMTP 587/465).
 */
export const verifyTransporter = async () => {
  const { resendApiKey, brevoApiKey, googleScriptUrl } = getHttpEmailConfig();
  if (brevoApiKey || resendApiKey || googleScriptUrl) {
    const provider = brevoApiKey ? 'brevo-https' : resendApiKey ? 'resend-https' : 'google-script-https';
    lastSmtpStatus = {
      checkedAt: new Date().toISOString(),
      provider,
      configured: true,
      authenticated: true,
      port: 443,
      code: null,
      responseCode: 200,
    };
    console.log(`✅ [Email Check] HTTPS email provider active (${provider}, port 443).`);
    return {
      configured: true,
      authenticated: true,
      provider,
      port: 443,
      message: `HTTPS email transport configured (${provider}).`,
    };
  }

  const { user, pass } = getSmtpCredentials();
  if (!user || !pass) {
    lastSmtpStatus = {
      checkedAt: new Date().toISOString(),
      provider: null,
      configured: false,
      authenticated: false,
      port: null,
      code: 'MISSING_CREDENTIALS',
      responseCode: null,
    };
    console.warn('⚠️ [SMTP Check] EMAIL_USER or EMAIL_PASS is not set in environment variables.');
    return {
      configured: false,
      authenticated: false,
      message: 'No email transport credentials configured in environment.',
    };
  }

  const attempts = [
    { port: 587, secure: false },
    { port: 465, secure: true },
  ];

  let lastError = null;
  for (const cfg of attempts) {
    const transporter = createSmtpTransporter(cfg);
    try {
      await transporter.verify();
      const maskedUser = user.replace(/(.{2}).*(@.*)/, '$1***$2');
      lastSmtpStatus = {
        checkedAt: new Date().toISOString(),
        provider: 'gmail-smtp',
        configured: true,
        authenticated: true,
        port: cfg.port,
        code: null,
        responseCode: 235,
      };
      console.log(
        `✅ [SMTP Check] Verified Gmail SMTP (smtp.gmail.com:${cfg.port}, secure=${cfg.secure}) for ${maskedUser}`
      );
      return {
        configured: true,
        authenticated: true,
        provider: 'gmail-smtp',
        port: cfg.port,
        message: `SMTP Transporter verified successfully with Gmail (smtp.gmail.com:${cfg.port}).`,
      };
    } catch (error) {
      lastError = error;
      console.warn(
        `⚠️ [SMTP Check] Port ${cfg.port} verification failed | Code: ${error.code || 'UNKNOWN'} | Status: ${error.responseCode || 'N/A'} | Error: ${error.message}`
      );
      if (error.code === 'EAUTH' || error.responseCode === 535 || error.responseCode === 534) {
        break;
      }
    }
  }

  lastSmtpStatus = {
    checkedAt: new Date().toISOString(),
    provider: 'gmail-smtp',
    configured: true,
    authenticated: false,
    port: attempts[attempts.length - 1].port,
    code: lastError?.code || 'VERIFY_FAILED',
    responseCode: lastError?.responseCode || null,
  };

  console.error(
    `❌ [SMTP Verification Failed] Code: ${lastError?.code || 'UNKNOWN'} | Status: ${lastError?.responseCode || 'N/A'} | Error: ${lastError?.message}`
  );
  return {
    configured: true,
    authenticated: false,
    code: lastError?.code || null,
    responseCode: lastError?.responseCode || null,
    error: lastError?.message || 'SMTP verification failed',
  };
};

const sendMailWithSafeFallback = async (mailOptions, contextLabel) => {
  // Prefer HTTPS email provider if configured (required on Render Free Tier where ports 25/465/587 are blocked)
  const httpsAttempt = await sendViaHttpsProvider(
    {
      to: mailOptions.to,
      replyTo: mailOptions.replyTo,
      subject: mailOptions.subject,
      html: mailOptions.html,
      text: mailOptions.text,
    },
    contextLabel
  );
  if (httpsAttempt !== null) {
    return httpsAttempt;
  }

  const attempts =
    lastSmtpStatus.authenticated && lastSmtpStatus.port === 465
      ? [
          { port: 465, secure: true },
          { port: 587, secure: false },
        ]
      : [
          { port: 587, secure: false },
          { port: 465, secure: true },
        ];

  let lastError = null;
  for (let i = 0; i < attempts.length; i++) {
    const cfg = attempts[i];
    const transporter = createSmtpTransporter(cfg);
    if (!transporter) {
      return {
        success: false,
        skipped: true,
        reason: 'Email transport credentials are not configured.',
      };
    }

    try {
      console.log(
        `📤 [SMTP Dispatch - ${contextLabel}] Connecting to smtp.gmail.com:${cfg.port} (attempt ${i + 1}/${attempts.length})...`
      );
      const info = await transporter.sendMail(mailOptions);
      const accepted = Array.isArray(info?.accepted) ? info.accepted : [];
      const rejected = Array.isArray(info?.rejected) ? info.rejected : [];

      if (accepted.length === 0 || rejected.length > 0) {
        const rejectionMsg = `Mail provider did not accept recipient (accepted=${accepted.length}, rejected=${rejected.join(',')})`;
        console.error(`❌ [SMTP Rejected - ${contextLabel}] ${rejectionMsg}`);
        return {
          success: false,
          code: 'RECIPIENT_REJECTED',
          error: rejectionMsg,
        };
      }

      lastSmtpStatus = {
        checkedAt: new Date().toISOString(),
        provider: 'gmail-smtp',
        configured: true,
        authenticated: true,
        port: cfg.port,
        code: null,
        responseCode: 250,
      };

      console.log(
        `✅ [SMTP Delivered - ${contextLabel}] Port ${cfg.port} | Accepted: ${accepted.join(',')} | MessageId: ${info.messageId}`
      );
      return {
        success: true,
        provider: 'gmail-smtp',
        port: cfg.port,
        messageId: info.messageId,
        accepted,
      };
    } catch (error) {
      lastError = error;
      lastSmtpStatus = {
        checkedAt: new Date().toISOString(),
        provider: 'gmail-smtp',
        configured: true,
        authenticated: false,
        port: cfg.port,
        code: error.code || 'SEND_FAILED',
        responseCode: error.responseCode || null,
      };
      console.error(
        `❌ [SMTP Failed - ${contextLabel}] Port ${cfg.port} | Code: ${error.code || 'UNKNOWN'} | Status: ${error.responseCode || 'N/A'} | Error: ${error.message}`
      );

      if (
        error.code === 'EAUTH' ||
        error.responseCode === 535 ||
        error.responseCode === 534 ||
        !isTransientSmtpError(error)
      ) {
        break;
      }
    }
  }

  return {
    success: false,
    code: lastError?.code || null,
    responseCode: lastError?.responseCode || null,
    error: lastError?.message || 'Email delivery failed',
  };
};

/**
 * Sends notification email to Dnyandip's personal inbox.
 */
export const sendContactNotification = async ({ name, email, company, subject, message }) => {
  const { user } = getSmtpCredentials();
  if (!isEmailConfigured()) {
    const reason = 'Email transport credentials are not configured.';
    console.error(`❌ [Email Failed - Notification] ${reason}`);
    return { success: false, skipped: true, reason };
  }

  const receiverEmail =
    stripQuotes(process.env.NOTIFICATION_RECEIVER || '') || 'dnyandip40@gmail.com';

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  const mailOptions = {
    from: resolveFromAddress(user || receiverEmail, 'Portfolio Inquiries'),
    to: receiverEmail,
    replyTo: email,
    subject: `[Portfolio Inquiry] ${subject} — from ${name}`,
    text: `New Portfolio Contact Message\nSender: ${name} (${email})${company ? `\nCompany: ${company}` : ''}\nSubject: ${subject}\n\n${message}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #050814; color: #f8fafc; padding: 32px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(139, 92, 246, 0.2);">
        <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 16px; margin-bottom: 20px;">
          <h2 style="color: #a78bfa; margin: 0; font-size: 20px; font-weight: 700;">New Portfolio Contact Message</h2>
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
          <p style="margin: 0;">Dnyandip Subhash Nehete • Portfolio Contact Notification</p>
        </div>
      </div>
    `,
  };

  return sendMailWithSafeFallback(mailOptions, 'Notification');
};

/**
 * Sends an optional confirmation receipt email to the sender.
 */
export const sendSenderConfirmation = async ({ name, email, company, subject, message }) => {
  const { user } = getSmtpCredentials();
  if (!isEmailConfigured()) {
    return { success: false, skipped: true, reason: 'Email transport not configured.' };
  }

  const safeName = escapeHtml(name);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  const mailOptions = {
    from: resolveFromAddress(user || 'dnyandip40@gmail.com', 'Dnyandip Nehete'),
    to: email,
    subject: `Thank you for reaching out, ${name} | Dnyandip Nehete`,
    text: `Hi ${name},\n\nThank you for getting in touch through my portfolio regarding "${subject}". I have received your message and will review your note promptly.\n\nRegards,\nDnyandip Subhash Nehete`,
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

  return sendMailWithSafeFallback(mailOptions, 'Confirmation');
};
