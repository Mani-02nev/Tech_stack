# Deployment Guide

This guide describes how to publish your Resume Builder application to Vercel and manage it with Git.

## Prerequisites
- A GitHub account
- A Vercel account (can sign up with GitHub)
- Git installed on your local machine

## 1. Initialize Git

If you haven't already initialized git:

```bash
git init
git add .
git commit -m "Initial commit of Resume Builder"
```

## 2. Publish to GitHub

1. Create a new repository on [GitHub](https://github.com/new).
2. Follow the instructions to push your local code:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## 3. Deploy to Vercel

### Option A: Via Vercel Dashboard (Recommended)

1. Go to [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** -> **"Project"**.
3. Import your GitHub repository.
4. **CRITICAL STEP:** In the "Configure Project" screen, look for **"Root Directory"**.
   - Click "Edit".
   - Select the `sp` folder (or type `sp`).
   - This is required because your code is inside the `sp` subfolder, not the root.
5. Vercel will then auto-detect **Vite**.
6. Click **"Deploy"**.

### Option B: Via Vercel CLI

If you prefer the command line:

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```
   - Follow the prompts (Select scope, link to existing project: No, etc.).
   - It will identify `vite` settings automatically.

## 4. Environment Variables

If you are using real Firebase or AI keys in production (not mock), enable them in Vercel:

1. Go to your Project Settings on Vercel.
2. Navigate to **Environment Variables**.
3. Add your keys (e.g., `VITE_FIREBASE_API_KEY`).
   - *Note: The current project uses a local AI mock, so no AI keys are strictly needed unless enabling the live API.*

## 5. Updates

To update your live site:
1. Make changes locally.
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update features"
   git push
   ```
3. Vercel will automatically redeploy your new commit.
