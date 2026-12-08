# Deployment guide

This guide covers the client app on Vercel, the MongoDB database, and Google login. Follow the steps in order. You need the real Vercel URL before the last two sections, so do the first deploy with placeholder URLs and then update them.

## 1. Push the project to GitHub

```bash
git remote add origin https://github.com/YOUR-USERNAME/communitycare-client.git
git branch -M main
git push -u origin main
```

Use a repository name you like. It can be public or private, Vercel can read both.

## 2. Create the MongoDB database

1. Go to https://cloud.mongodb.com and sign in or create a free account.
2. Click **Build a Database** and choose the **M0 Free** tier.
3. Pick any provider and region close to you, then click **Create**.
4. In **Database Access**, click **Add New Database User**. Use a username and a strong password. Give it **Read and write to any database**.
5. In **Network Access**, click **Add IP Address** and choose **Allow Access from Anywhere** (`0.0.0.0/0`). Vercel does not use fixed IP addresses, so this is needed.
6. Go back to the cluster, click **Connect**, then **Drivers**.
7. Copy the connection string. It looks like this:

```text
mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

8. Replace `USERNAME` and `PASSWORD`, and add the database name before the `?`:

```text
mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/communitycare?retryWrites=true&w=majority
```

That full string is `MONGODB_URI`. The database name is `MONGODB_DB=communitycare`. Collections are created automatically by BetterAuth when the first user signs up.

## 3. Create the Google OAuth client

1. Go to https://console.cloud.google.com and create a project, for example `CommunityCare`.
2. Open **APIs & Services** > **OAuth consent screen**.
3. Choose **External**, fill in the app name and your email addresses, and save.
4. While the app is in testing mode, add your own Google account under **Test users**.
5. Open **APIs & Services** > **Credentials** > **Create Credentials** > **OAuth client ID**.
6. Choose **Web application** as the application type.
7. Add these **Authorized JavaScript origins**:

```text
http://localhost:3000
https://YOUR-PROJECT.vercel.app
```

8. Add these **Authorized redirect URIs**:

```text
http://localhost:3000/api/auth/callback/google
https://YOUR-PROJECT.vercel.app/api/auth/callback/google
```

Replace `YOUR-PROJECT.vercel.app` with your exact Vercel domain. No trailing slash. Keep the `/api/auth/callback/google` path exactly as written.

9. Click **Create** and copy the client ID and client secret. Those are `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

If you later add a custom domain, add its JavaScript origin and the same callback path to this OAuth client as well.

## 4. Import the project into Vercel

1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New** > **Project**.
3. Find your client repository and click **Import**.
4. Keep the detected settings:
   - Framework preset: **Next.js**
   - Root directory: `./`
   - Build command: `npm run build`
   - Output directory: `.next` (leave default)
   - Install command: `npm install`
5. Open **Environment Variables** and add every variable from the table below.
6. Click **Deploy** and wait for the build to finish.

For the first deploy, you can use placeholder values for the two URL variables and `NEXT_PUBLIC_API_URL`, because the app does not use the API server yet.

## 5. Environment variables

Add each one for **Production** in Vercel. Add the same values for **Preview** if you want to test preview deployments.

| Name | Where to get it | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | Your Vercel project domain, from **Settings** > **Domains** | `https://communitycare-client.vercel.app` |
| `BETTER_AUTH_URL` | Same as `NEXT_PUBLIC_APP_URL`, no trailing slash | `https://communitycare-client.vercel.app` |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Same URL. Add more origins comma separated if needed | `https://communitycare-client.vercel.app` |
| `BETTER_AUTH_SECRET` | Generate a random string on your computer (command below) | `k3Jd...` |
| `MONGODB_URI` | MongoDB Atlas, **Connect** > **Drivers** | `mongodb+srv://.../communitycare?...` |
| `MONGODB_DB` | The database name you chose in Atlas | `communitycare` |
| `GOOGLE_CLIENT_ID` | Google Cloud Console, **Credentials** > OAuth client | `1234567890-abc.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Google Cloud Console, same OAuth client | `GOCSPX-...` |
| `NEXT_PUBLIC_API_URL` | Your Express API URL (Render or similar). Not built yet, use a placeholder for now | `https://your-api.onrender.com` |

Generate the auth secret with one of these:

```bash
# macOS / Linux
openssl rand -base64 32
```

```powershell
# Windows PowerShell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

`BETTER_AUTH_URL` and `BETTER_AUTH_TRUSTED_ORIGINS` must match the domain users open in the browser. If they do not match, login and session cookies fail. Keep `NEXT_PUBLIC_APP_URL` on the same domain so public links point to the right place.

## 6. Finish the URL setup

1. After the first deploy, open the project in Vercel and go to **Settings** > **Domains**.
2. Copy the exact production domain, for example `communitycare-client.vercel.app`.
3. Go to **Settings** > **Environment Variables** and update:
   - `NEXT_PUBLIC_APP_URL`
   - `BETTER_AUTH_URL`
   - `BETTER_AUTH_TRUSTED_ORIGINS`
4. Add the same domain to the Google OAuth client:
   - JavaScript origin: `https://communitycare-client.vercel.app`
   - Redirect URI: `https://communitycare-client.vercel.app/api/auth/callback/google`
5. Go to **Deployments**, open the latest one, and click **Redeploy**. `NEXT_PUBLIC_*` values are baked in at build time, so a redeploy is required after changing them.

## 7. Check the deployment

Open these URLs after redeploying:

- `https://communitycare-client.vercel.app/` shows the home page.
- Reload the page and the theme stays the same.
- `https://communitycare-client.vercel.app/api/auth/get-session` returns JSON with a `null` session when logged out.
- Clicking Google login should redirect to Google and back to `/api/auth/callback/google`.

If Google returns `redirect_uri_mismatch`, the callback URL in Google Cloud does not exactly match `https://your-domain/api/auth/callback/google`. Fix the URI, save, and wait a few minutes.

If BetterAuth reports an invalid origin, check `BETTER_AUTH_TRUSTED_ORIGINS` and that the site is opened on the same domain.

## 8. Update the README

Replace the live URL placeholder in `README.md` with your real Vercel URL, commit, and push. Vercel redeploys automatically on every push to `main`.
