# Gmail API (HTTPS) Setup Guide for Render Backend

Render Free Tier web services block outbound TCP SMTP connections on ports `465` and `587` (`ETIMEDOUT`).  
Your backend has been migrated to the official **Gmail API over HTTPS (port 443)** using OAuth 2.0 and the minimum required permission scope (`https://www.googleapis.com/auth/gmail.send`).

---

## Step 1: Enable Gmail API in Google Cloud Console

1. Open [Google Cloud Console](https://console.cloud.google.com/) and sign in with **`dnyandip40@gmail.com`**.
2. Create a new project (e.g., `dnyandip-portfolio-mailer`) or select an existing project.
3. Navigate to **APIs & Services → Library**.
4. Search for **Gmail API**, open it, and click **Enable**.

---

## Step 2: Configure the OAuth Consent Screen

1. Go to **APIs & Services → OAuth consent screen**.
2. Choose **External** user type and click **Create**.
3. Fill in required fields:
   - **App name:** `Dnyandip Portfolio Mailer`
   - **User support email:** `dnyandip40@gmail.com`
   - **Developer contact information:** `dnyandip40@gmail.com`
4. Click **Save and Continue**.
5. Under **Scopes**, click **Add or Remove Scopes**, add ONLY:
   ```text
   https://www.googleapis.com/auth/gmail.send
   ```
   Click **Update → Save and Continue**.
6. Under **Test users**, add `dnyandip40@gmail.com` and click **Save and Continue**.
7. **Important Production Tip:** While the OAuth consent screen status is **Testing**, Google expires OAuth refresh tokens after **7 days**. To keep the refresh token active indefinitely for your portfolio backend, go to **OAuth consent screen → Publishing status** and click **Publish App** (you can proceed through the personal-use / unverified warning for your own `dnyandip40@gmail.com` account when generating the refresh token).

---

## Step 3: Create OAuth 2.0 Client Credentials

1. Go to **APIs & Services → Credentials**.
2. Click **+ Create Credentials → OAuth client ID**.
3. Set **Application type** to **Web application**.
4. Give it a name (e.g., `Render Portfolio Contact API`).
5. Under **Authorized redirect URIs**, click **+ Add URI** and enter:
   ```text
   https://developers.google.com/oauthplayground
   ```
6. Click **Create**.
7. Copy the generated:
   - **Client ID** (`GOOGLE_CLIENT_ID`)
   - **Client Secret** (`GOOGLE_CLIENT_SECRET`)

---

## Step 4: Generate `GOOGLE_REFRESH_TOKEN`

1. Open [Google OAuth 2.0 Playground](https://developers.google.com/oauthplayground/).
2. Click the **gear icon (OAuth 2.0 configuration)** in the top-right corner:
   - Check **Use your own OAuth credentials**.
   - Paste your **OAuth Client ID** and **OAuth Client secret**.
   - Close the gear panel.
3. In **Step 1 (Select & authorize APIs)** on the left:
   - In **Input your own scopes**, paste:
     ```text
     https://www.googleapis.com/auth/gmail.send
     ```
   - Click **Authorize APIs**.
4. Sign in using **`dnyandip40@gmail.com`** (if you see an "App isn't verified" notice for your personal project, click **Advanced → Go to Dnyandip Portfolio Mailer (unsafe)**) and allow sending email (`gmail.send`).
5. In **Step 2 (Exchange authorization code for tokens)**, click **Exchange authorization code for tokens**.
6. Copy the **`Refresh token`** value (`GOOGLE_REFRESH_TOKEN`).

---

## Step 5: Configure Environment Variables in Render

In your Render Dashboard (`dnyandip-portfolio-api` → **Environment**):

### Add / Set These Required Variables
| Key | Value |
| --- | --- |
| `GOOGLE_CLIENT_ID` | Your Google OAuth Client ID |
| `GOOGLE_CLIENT_SECRET` | Your Google OAuth Client Secret |
| `GOOGLE_REFRESH_TOKEN` | Your OAuth 2.0 Refresh Token |
| `GMAIL_SENDER_EMAIL` | `dnyandip40@gmail.com` |
| `NOTIFICATION_RECEIVER` | `dnyandip40@gmail.com` |

### Keep Existing Core Variables
| Key | Value |
| --- | --- |
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `CLIENT_URL` | `https://dnyandip-portfolio.vercel.app` |

> You may remove old SMTP-only variables (`EMAIL_PASS`, `EMAIL_SERVICE`) once Gmail API is active. Never commit `GOOGLE_CLIENT_SECRET` or `GOOGLE_REFRESH_TOKEN` to GitHub or frontend code.

---

## Step 6: Verify & Test

1. Trigger a **Manual Deploy** (or push your updated backend) on Render.
2. Check Render startup logs for:
   ```text
   ✅ [Gmail API Check] OAuth 2.0 authenticated over HTTPS for dn***@gmail.com (scope: https://www.googleapis.com/auth/gmail.send)
   ```
3. Or test locally after adding those variables to `server/.env`:
   ```bash
   npm --prefix server run test:email -- --full
   ```
4. Submit a test message from `https://dnyandip-portfolio.vercel.app/` and confirm:
   - The UI shows: `"Thank you for reaching out! Your message has been received successfully. I appreciate your interest and will get back to you soon."`
   - Render logs print: `✅ [Gmail API Delivered - Notification] MessageId: ...`
   - The email arrives at `dnyandip40@gmail.com`.
