import { google } from 'googleapis';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.GOOGLE_CLIENT_ID && !process.env.GMAIL_SENDER_EMAIL) {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
}

const GMAIL_SEND_SCOPE = 'https://www.googleapis.com/auth/gmail.send';
const OAUTH_REDIRECT_URI = 'https://developers.google.com/oauthplayground';
const DEFAULT_SENDER_EMAIL = 'dnyandip40@gmail.com';

const stripQuotes = (val = '') => String(val).trim().replace(/^['"]|['"]$/g, '').trim();

const sanitizeHeaderValue = (val = '') =>
  String(val).replace(/[\r\n]+/g, ' ').trim();

const encodeSubjectUtf8 = (subject = '') => {
  const clean = sanitizeHeaderValue(subject);
  // Use RFC 2047 UTF-8 Base64 encoding when non-ASCII characters are present
  if (/[^\x20-\x7E]/.test(clean)) {
    return `=?UTF-8?B?${Buffer.from(clean, 'utf8').toString('base64')}?=`;
  }
  return clean;
};

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const getGmailApiConfig = () => {
  const clientId = stripQuotes(process.env.GOOGLE_CLIENT_ID || '');
  const clientSecret = stripQuotes(process.env.GOOGLE_CLIENT_SECRET || '');
  const refreshToken = stripQuotes(process.env.GOOGLE_REFRESH_TOKEN || '');
  const senderEmail = stripQuotes(process.env.GMAIL_SENDER_EMAIL || DEFAULT_SENDER_EMAIL) || DEFAULT_SENDER_EMAIL;
  const receiverEmail = stripQuotes(process.env.NOTIFICATION_RECEIVER || senderEmail || DEFAULT_SENDER_EMAIL) || DEFAULT_SENDER_EMAIL;

  return {
    clientId,
    clientSecret,
    refreshToken,
    senderEmail,
    receiverEmail,
  };
};

// Track dispatched notification IDs to guarantee retries never send duplicate notifications
const dispatchedNotificationIds = new Map();
const inFlightNotificationIds = new Set();
const DEDUPE_TTL_MS = 15 * 60 * 1000;

const pruneDispatchedCache = () => {
  const cutoff = Date.now() - DEDUPE_TTL_MS;
  for (const [key, ts] of dispatchedNotificationIds.entries()) {
    if (ts < cutoff) {
      dispatchedNotificationIds.delete(key);
    }
  }
};

let lastEmailStatus = {
  checkedAt: null,
  provider: 'gmail-api-https',
  transport: 'HTTPS (port 443)',
  endpoint: 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
  scope: GMAIL_SEND_SCOPE,
  configured: false,
  authenticated: false,
  errorCode: null,
};

export const isEmailConfigured = () => {
  const { clientId, clientSecret, refreshToken, senderEmail } = getGmailApiConfig();
  return Boolean(clientId && clientSecret && refreshToken && senderEmail);
};

export const getEmailStatus = () => ({
  ...lastEmailStatus,
  configured: isEmailConfigured(),
});

const getMissingEnvVars = () => {
  const { clientId, clientSecret, refreshToken, senderEmail, receiverEmail } = getGmailApiConfig();
  const missing = [];
  if (!clientId) missing.push('GOOGLE_CLIENT_ID');
  if (!clientSecret) missing.push('GOOGLE_CLIENT_SECRET');
  if (!refreshToken) missing.push('GOOGLE_REFRESH_TOKEN');
  if (!senderEmail) missing.push('GMAIL_SENDER_EMAIL');
  if (!receiverEmail) missing.push('NOTIFICATION_RECEIVER');
  return missing;
};

const createOAuthClient = () => {
  const { clientId, clientSecret, refreshToken } = getGmailApiConfig();
  if (!clientId || !clientSecret || !refreshToken) {
    return null;
  }

  const oauth2Client = new google.auth.OAuth2(clientId, clientSecret, OAUTH_REDIRECT_URI);
  oauth2Client.setCredentials({ refresh_token: refreshToken });
  return oauth2Client;
};

const extractSafeGoogleError = (error) => {
  const status = error?.code || error?.status || error?.response?.status || null;
  const apiError = error?.response?.data?.error;
  const apiDescription =
    error?.response?.data?.error_description ||
    (typeof apiError === 'object' ? apiError?.message : null) ||
    error?.errors?.[0]?.message ||
    error?.message ||
    'Gmail API request failed';

  const errorCode =
    (typeof apiError === 'string' ? apiError : apiError?.status || error?.errors?.[0]?.reason) ||
    (status ? `HTTP_${status}` : 'GMAIL_API_ERROR');

  return {
    status: typeof status === 'number' ? status : null,
    errorCode: String(errorCode),
    message: String(apiDescription),
  };
};

/**
 * Builds an RFC 2822 multipart/alternative MIME message and encodes it as base64url for Gmail API.
 */
const buildRawMimeMessage = ({ from, to, replyTo, subject, text, html }) => {
  const boundary = `dn_boundary_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const headers = [
    `From: ${sanitizeHeaderValue(from)}`,
    `To: ${sanitizeHeaderValue(to)}`,
    ...(replyTo ? [`Reply-To: ${sanitizeHeaderValue(replyTo)}`] : []),
    `Subject: ${encodeSubjectUtf8(subject)}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ];

  const bodyParts = [
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    text || '',
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    html || '',
    `--${boundary}--`,
  ];

  const rawEmail = [...headers, '', ...bodyParts].join('\r\n');
  return Buffer.from(rawEmail, 'utf8').toString('base64url');
};

/**
 * Verifies OAuth 2.0 HTTPS authentication with Google using the stored refresh token.
 * Safe: never exposes client secret, refresh token, or access token.
 */
export const verifyEmailService = async () => {
  const missing = getMissingEnvVars();
  if (missing.length > 0) {
    lastEmailStatus = {
      ...lastEmailStatus,
      checkedAt: new Date().toISOString(),
      configured: false,
      authenticated: false,
      errorCode: 'MISSING_OAUTH_ENV',
    };
    console.warn(`⚠️ [Gmail API Check] Missing required environment variables: ${missing.join(', ')}`);
    return {
      configured: false,
      authenticated: false,
      missing,
      message: `Missing Gmail API environment variables: ${missing.join(', ')}`,
    };
  }

  try {
    const oauth2Client = createOAuthClient();
    const tokenResult = await oauth2Client.getAccessToken();
    const accessTokenPresent = Boolean(tokenResult?.token);

    if (!accessTokenPresent) {
      lastEmailStatus = {
        ...lastEmailStatus,
        checkedAt: new Date().toISOString(),
        configured: true,
        authenticated: false,
        errorCode: 'EMPTY_ACCESS_TOKEN',
      };
      console.error('❌ [Gmail API Check] OAuth2 token exchange did not return an access token.');
      return {
        configured: true,
        authenticated: false,
        errorCode: 'EMPTY_ACCESS_TOKEN',
        message: 'Google OAuth2 token exchange returned an empty token.',
      };
    }

    const { senderEmail } = getGmailApiConfig();
    const maskedSender = senderEmail.replace(/(.{2}).*(@.*)/, '$1***$2');
    lastEmailStatus = {
      ...lastEmailStatus,
      checkedAt: new Date().toISOString(),
      configured: true,
      authenticated: true,
      errorCode: null,
    };
    console.log(`✅ [Gmail API Check] OAuth 2.0 authenticated over HTTPS for ${maskedSender} (scope: ${GMAIL_SEND_SCOPE})`);

    return {
      configured: true,
      authenticated: true,
      provider: 'gmail-api-https',
      scope: GMAIL_SEND_SCOPE,
      message: 'Gmail API OAuth 2.0 HTTPS transport verified.',
    };
  } catch (error) {
    const safeErr = extractSafeGoogleError(error);
    lastEmailStatus = {
      ...lastEmailStatus,
      checkedAt: new Date().toISOString(),
      configured: true,
      authenticated: false,
      errorCode: safeErr.errorCode,
    };
    console.error(
      `❌ [Gmail API Check Failed] Code: ${safeErr.errorCode} | Status: ${safeErr.status || 'N/A'} | Error: ${safeErr.message}`
    );
    return {
      configured: true,
      authenticated: false,
      errorCode: safeErr.errorCode,
      status: safeErr.status,
      error: safeErr.message,
    };
  }
};

const sendViaGmailApi = async (mimePayload, contextLabel) => {
  const missing = getMissingEnvVars();
  if (missing.length > 0) {
    const reason = `Missing Gmail API environment variables: ${missing.join(', ')}`;
    console.error(`❌ [Gmail API Failed - ${contextLabel}] ${reason}`);
    return {
      success: false,
      skipped: true,
      errorCode: 'MISSING_OAUTH_ENV',
      error: reason,
    };
  }

  try {
    const oauth2Client = createOAuthClient();
    const gmail = google.gmail({ version: 'v1', auth: oauth2Client });
    const raw = buildRawMimeMessage(mimePayload);

    console.log(`📤 [Gmail API - ${contextLabel}] Sending via HTTPS POST users/me/messages/send...`);

    const response = await gmail.users.messages.send({
      userId: 'me',
      requestBody: { raw },
    });

    const messageId = response?.data?.id || null;
    const threadId = response?.data?.threadId || null;

    if (!messageId) {
      lastEmailStatus = {
        ...lastEmailStatus,
        checkedAt: new Date().toISOString(),
        configured: true,
        authenticated: false,
        errorCode: 'NO_MESSAGE_ID_RETURNED',
      };
      console.error(`❌ [Gmail API Failed - ${contextLabel}] API response did not include a message ID.`);
      return {
        success: false,
        errorCode: 'NO_MESSAGE_ID_RETURNED',
        error: 'Gmail API did not confirm message creation.',
      };
    }

    lastEmailStatus = {
      ...lastEmailStatus,
      checkedAt: new Date().toISOString(),
      configured: true,
      authenticated: true,
      errorCode: null,
    };

    console.log(
      `✅ [Gmail API Delivered - ${contextLabel}] MessageId: ${messageId} | ThreadId: ${threadId || 'N/A'}`
    );

    return {
      success: true,
      provider: 'gmail-api-https',
      messageId,
      threadId,
      accepted: [mimePayload.to],
    };
  } catch (error) {
    const safeErr = extractSafeGoogleError(error);
    lastEmailStatus = {
      ...lastEmailStatus,
      checkedAt: new Date().toISOString(),
      configured: true,
      authenticated: false,
      errorCode: safeErr.errorCode,
    };
    console.error(
      `❌ [Gmail API Failed - ${contextLabel}] Code: ${safeErr.errorCode} | Status: ${safeErr.status || 'N/A'} | Error: ${safeErr.message}`
    );
    return {
      success: false,
      provider: 'gmail-api-https',
      errorCode: safeErr.errorCode,
      status: safeErr.status,
      error: safeErr.message,
    };
  }
};

/**
 * Sends contact inquiry notification to Dnyandip's Gmail inbox via Gmail API over HTTPS.
 * Prevents duplicate notifications for the same contactId during retries.
 */
export const sendContactNotification = async ({ contactId, name, email, company, subject, message }) => {
  pruneDispatchedCache();

  if (contactId) {
    if (dispatchedNotificationIds.has(contactId) || inFlightNotificationIds.has(contactId)) {
      console.log(`ℹ️ [Gmail API Dedupe] Notification already dispatched for contactId: ${contactId}`);
      return { success: true, deduplicated: true };
    }
    inFlightNotificationIds.add(contactId);
  }

  try {
    const { senderEmail, receiverEmail } = getGmailApiConfig();
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const result = await sendViaGmailApi(
      {
        from: `"Dnyandip Portfolio" <${senderEmail}>`,
        to: receiverEmail,
        replyTo: email,
        subject: `[Portfolio Inquiry] ${subject} — from ${name}`,
        text: `New Portfolio Contact Message\nSender: ${name} (${email})${company ? `\nCompany: ${company}` : ''}\nSubject: ${subject}\n\n${message}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #050814; color: #f8fafc; padding: 32px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(56, 189, 248, 0.22);">
            <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 16px; margin-bottom: 20px;">
              <h2 style="color: #38bdf8; margin: 0; font-size: 20px; font-weight: 700;">New Portfolio Contact Message</h2>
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

            <div style="background-color: #0d1527; padding: 20px; border-radius: 8px; border-left: 4px solid #14b8a6; margin-bottom: 24px;">
              <p style="color: #94a3b8; font-size: 12px; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 0.5px;">Message Body</p>
              <p style="color: #f1f5f9; font-size: 14px; line-height: 1.6; white-space: pre-wrap; margin: 0;">${safeMessage}</p>
            </div>

            <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 16px; font-size: 12px; color: #64748b; text-align: center;">
              <p style="margin: 0;">Dnyandip Subhash Nehete • Portfolio Contact Notification</p>
            </div>
          </div>
        `,
      },
      'Notification'
    );

    if (result.success && contactId) {
      dispatchedNotificationIds.set(contactId, Date.now());
    }

    return result;
  } finally {
    if (contactId) {
      inFlightNotificationIds.delete(contactId);
    }
  }
};

/**
 * Sends an optional confirmation receipt email to external senders via Gmail API over HTTPS.
 */
export const sendSenderConfirmation = async ({ name, email, subject, message }) => {
  const { senderEmail, receiverEmail } = getGmailApiConfig();
  if (!email || email.trim().toLowerCase() === receiverEmail.toLowerCase()) {
    return { success: false, skipped: true, reason: 'Confirmation skipped for self-addressed submission.' };
  }

  const safeName = escapeHtml(name);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);

  return sendViaGmailApi(
    {
      from: `"Dnyandip Nehete" <${senderEmail}>`,
      to: email,
      subject: `Thank you for reaching out, ${name} | Dnyandip Nehete`,
      text: `Hi ${name},\n\nThank you for getting in touch through my portfolio regarding "${subject}". I have received your message and will review your note promptly.\n\nRegards,\nDnyandip Subhash Nehete`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #050814; color: #f8fafc; padding: 32px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(56, 189, 248, 0.22);">
          <div style="border-bottom: 1px solid rgba(255, 255, 255, 0.1); padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #38bdf8; margin: 0; font-size: 20px; font-weight: 700;">Thank You for Your Message</h2>
            <p style="color: #94a3b8; font-size: 13px; margin: 4px 0 0 0;">Dnyandip Nehete — MERN Stack &amp; Data Analytics</p>
          </div>

          <p style="color: #e2e8f0; font-size: 14px; line-height: 1.6;">
            Hi <strong>${safeName}</strong>,
          </p>
          <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
            Thank you for getting in touch through my portfolio. I have received your message regarding <strong>"${safeSubject}"</strong> and will review your note promptly.
          </p>

          <div style="background-color: #0d1527; padding: 16px; border-radius: 8px; border-left: 3px solid #14b8a6; margin: 20px 0;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0 0 6px 0; text-transform: uppercase;">Your Message Summary</p>
            <p style="color: #cbd5e1; font-size: 13px; line-height: 1.5; white-space: pre-wrap; margin: 0;">${safeMessage}</p>
          </div>

          <p style="color: #94a3b8; font-size: 13px; line-height: 1.6;">
            In the meantime, feel free to connect with me on <a href="https://www.linkedin.com/in/dnyandip-nehete-229a76360" style="color: #38bdf8; text-decoration: none;">LinkedIn</a> or check out my work on <a href="https://github.com/dnehete03" style="color: #2dd4bf; text-decoration: none;">GitHub</a>.
          </p>

          <div style="border-top: 1px solid rgba(255, 255, 255, 0.08); padding-top: 16px; margin-top: 24px;">
            <p style="color: #f1f5f9; font-size: 13px; font-weight: 600; margin: 0;">Warm regards,</p>
            <p style="color: #38bdf8; font-size: 14px; font-weight: 700; margin: 4px 0 2px 0;">Dnyandip Subhash Nehete</p>
            <p style="color: #64748b; font-size: 12px; margin: 0;">MERN Stack &amp; Data Analytics • Pune, Maharashtra, India</p>
          </div>
        </div>
      `,
    },
    'Confirmation'
  );
};
