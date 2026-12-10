# STRARUN Deployment Guide (Vercel)

This document explains how to deploy and maintain **STRARUN (Strategy of Running)** on **Vercel** using the connected GitHub repository.

---

## 1. Deployment Prerequisites

- A GitHub account with the `strarun` repository pushed to the `main` branch.
- A [Vercel](https://vercel.com) account linked to your GitHub account.
- Local verification passing before pushing:
  - `npm run lint` (0 errors, 0 warnings)
  - `npm test` (all unit and integration tests passing)
  - `npm run build` (clean TypeScript check and `dist/` output)
- **No environment variables are required.** STRARUN runs entirely in the browser with no backend, database, or external API keys. Never place secrets into `VITE_*` variables.

---

## 2. Vercel Project Configuration

Use the following settings when importing the repository into Vercel:

| Setting | Value |
|---|---|
| Platform | Vercel |
| Framework Preset | Vite |
| Root Directory | `./` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Node.js Version | `22.x` (set in Project Settings -> General -> Node.js Version) |
| Production Branch | `main` |

### SPA Routing (`vercel.json`)

STRARUN uses HTML5 History API pathname routing (`/`, `/dashboard`, `/pace-predictor`, `/race-strategy`, `/training-zones`, `/training-planner`, `/running-guide`, `/settings`).

The root `vercel.json` file defines a standard Vite SPA rewrite:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Vercel serves existing static files in `dist/` (such as `/assets/*`, `/images/hero-runner.jpg`, and `/favicon.svg`) first, and routes all other paths to `/index.html` so direct navigation, browser refreshes, and the React 404 page work reliably in production.

---

## 3. Connecting GitHub to Vercel

1. Sign in to [https://vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New... -> Project**.
3. If the `Strarun` repository does not appear, click **Adjust GitHub App Permissions** and grant Vercel access to the repository.
4. Click **Import** next to `Strarun`.

---

## 4. First Deployment

1. Confirm the detected configuration matches Section 2 (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`, `Root Directory: ./`).
2. Leave **Environment Variables** empty.
3. Click **Deploy**.
4. Wait for the build to complete, then open the generated `*.vercel.app` URL and verify:
   - `/` loads the Landing Page with the hero photograph (`/images/hero-runner.jpg`).
   - Direct refresh on `/dashboard`, `/pace-predictor`, `/race-strategy`, `/training-zones`, `/training-planner`, and `/running-guide` loads without a 404 server error.
   - An unknown path (e.g. `/not-a-route`) displays STRARUN's 404 page.
   - Training Planner and Race Day Checklist persist data across refreshes via `localStorage`.

---

## 5. Redeployment

- **Automatic Redeployment**: Every push to the `main` branch automatically triggers a new production deployment on Vercel. Pull requests trigger isolated Preview Deployments.
- **Manual Redeployment**: Open your project in the Vercel Dashboard -> **Deployments** -> open the three-dot menu (`...`) on a deployment -> select **Redeploy**.

---

## 6. Viewing Deployment Logs

1. Open your project in the Vercel Dashboard and go to **Deployments**.
2. Click on any deployment entry.
3. Inspect **Build Logs** to review `npm install`, `tsc -b`, and `vite build` output, or **Runtime Logs** if debugging routing/requests.

---

## 7. Setting Up a Custom Domain (Optional)

1. Go to your Vercel project -> **Settings -> Domains**.
2. Enter your domain name (for example, `strarun.com` or `app.strarun.com`) and click **Add**.
3. Configure the DNS records (`A` record or `CNAME` record) shown by Vercel at your domain registrar.
4. Wait for DNS verification and automatic HTTPS certificate provisioning to complete.

---

## 8. Rolling Back to a Previous Deployment

1. Open your project in the Vercel Dashboard -> **Deployments**.
2. Locate the previous healthy production deployment.
3. Open its three-dot menu (`...`) and choose **Instant Rollback** (or **Promote to Production**).
4. Confirm the rollback to immediately restore the previous build without reverting Git history.
