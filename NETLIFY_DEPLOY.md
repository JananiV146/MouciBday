# Deploy to Netlify - Step by Step Guide

## Method 1: Netlify CLI (Recommended for Quick Deploy)

### Step 1: Install Netlify CLI
Open your terminal and run:
```bash
npm install -g netlify-cli
```

### Step 2: Build Your Project
```bash
npm run build
```

### Step 3: Deploy to Netlify
```bash
netlify deploy
```

Follow the prompts:
- Authorize with your Netlify account (it will open a browser)
- Create & configure a new site
- When asked for deploy path, enter: `dist`

### Step 4: Deploy to Production
Once you're happy with the preview, deploy to production:
```bash
netlify deploy --prod
```

Your site is now live! 🎉

---

## Method 2: Netlify Drop (Easiest - No CLI)

### Step 1: Build Your Project
```bash
npm run build
```
This creates a `dist` folder.

### Step 2: Deploy
1. Go to: https://app.netlify.com/drop
2. Sign in or create a free account
3. Drag and drop the `dist` folder onto the page
4. Wait 10-20 seconds
5. Your site is live! You'll get a URL like: `https://random-name.netlify.app`

### Step 3: Customize (Optional)
- Click on your site in Netlify dashboard
- Go to "Site settings" → "Change site name"
- Choose a custom name like: `mouci-birthday.netlify.app`

---

## Method 3: Connect to GitHub (Best for Updates)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Birthday website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Connect to Netlify
1. Go to: https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub"
4. Select your repository
5. Build settings (should auto-detect):
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Benefits:
- Every time you push to GitHub, Netlify automatically rebuilds and deploys
- Easy to update the site in the future

---

## After Deployment

Your site will be live at a URL like:
```
https://your-site-name.netlify.app
```

### To Get a Custom Domain (Optional):
1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Follow the instructions to connect your domain

---

## Updating Your Site

### If using Netlify Drop:
1. Make changes to your code
2. Run `npm run build`
3. Go to your site in Netlify dashboard
4. Click "Deploys" → "Drag and drop"
5. Drop the new `dist` folder

### If using GitHub:
1. Make changes to your code
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update website"
   git push
   ```
3. Netlify automatically rebuilds and deploys!

### If using Netlify CLI:
```bash
npm run build
netlify deploy --prod
```

---

## Troubleshooting

### Build fails:
- Make sure all dependencies are installed: `npm install`
- Try building locally first: `npm run build`
- Check for errors in the build log

### Site loads but images missing:
- Check that all images are in `src/assets`
- Verify imports in your components
- Rebuild: `npm run build`

### Audio doesn't play:
- This is normal - browsers block autoplay
- User needs to click the surprise button first
- Audio will play after user interaction

---

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Deploy with Netlify CLI
netlify deploy --prod

# Run locally to test
npm run dev
```

---

## Need Help?

If you get stuck:
1. Check the Netlify deploy logs for errors
2. Make sure `npm run build` works locally
3. Try the Netlify Drop method (easiest)
4. Contact Netlify support (they're very helpful!)

---

## Your Site is Ready! 🎉

Once deployed, share the URL with the birthday person!

Example URL: `https://mouci-birthday.netlify.app`
