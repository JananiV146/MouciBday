# Deployment Guide for Birthday Website

This guide will help you deploy your birthday website to the internet for free using Vercel or Netlify.

## Option 1: Deploy with Vercel (Recommended - Easiest)

### Prerequisites
- A GitHub account (create one at https://github.com if you don't have one)
- Git installed on your computer

### Steps:

1. **Initialize Git Repository (if not already done)**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Birthday website"
   ```

2. **Create a GitHub Repository**
   - Go to https://github.com/new
   - Create a new repository (name it something like "birthday-website")
   - Don't initialize with README (since you already have files)

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

4. **Deploy with Vercel**
   - Go to https://vercel.com
   - Click "Sign Up" and sign in with your GitHub account
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project
   - Click "Deploy"
   - Wait 1-2 minutes for deployment to complete
   - You'll get a live URL like: `https://your-project.vercel.app`

### That's it! Your website is now live! 🎉

---

## Option 2: Deploy with Netlify

### Steps:

1. **Build the Project**
   ```bash
   npm run build
   ```
   This creates a `dist` folder with your built website.

2. **Deploy to Netlify**
   - Go to https://netlify.com
   - Sign up with GitHub
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `dist` folder
   - Your site will be live in seconds!
   - You'll get a URL like: `https://random-name.netlify.app`

3. **Optional: Custom Domain**
   - In Netlify dashboard, go to "Domain settings"
   - You can change the subdomain or add your own custom domain

---

## Option 3: GitHub Pages (Free)

### Steps:

1. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these lines to your `package.json`:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js**
   Add base path:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/YOUR_REPO_NAME/'
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to your GitHub repository
   - Settings → Pages
   - Source: Deploy from branch
   - Branch: gh-pages
   - Save

Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

---

## Quick Deploy (No Git Required) - Netlify Drop

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Go to Netlify Drop**
   - Visit: https://app.netlify.com/drop
   - Drag and drop your `dist` folder
   - Get instant live URL!

---

## Troubleshooting

### If images don't load:
- Make sure all images are in the `src/assets` folder
- Check that imports in components are correct
- Rebuild the project: `npm run build`

### If audio doesn't play:
- Some browsers block autoplay
- Users may need to interact with the page first
- This is normal browser behavior for security

### If deployment fails:
- Make sure all dependencies are installed: `npm install`
- Try building locally first: `npm run build`
- Check for any error messages in the build output

---

## Recommended: Vercel

**Why Vercel?**
- ✅ Easiest setup
- ✅ Automatic deployments on every git push
- ✅ Free SSL certificate
- ✅ Fast global CDN
- ✅ Custom domain support
- ✅ No build step needed (builds automatically)

---

## After Deployment

Once deployed, you'll get a URL like:
- Vercel: `https://birthday-website.vercel.app`
- Netlify: `https://birthday-website.netlify.app`
- GitHub Pages: `https://username.github.io/birthday-website`

Share this URL with the birthday person! 🎉

---

## Need Help?

If you encounter any issues:
1. Check the build logs for errors
2. Make sure all dependencies are installed
3. Try running `npm run build` locally first
4. Check that all file paths are correct
