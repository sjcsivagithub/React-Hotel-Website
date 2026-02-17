# Part 3: Cloud Deployment Steps

## Deploying to Vercel (Recommended)
Vercel is a global cloud platform perfect for React apps. It offers a "forever free" hobby tier.

### Step 1: Prepare Your Code
1.  Ensure your project builds locally:
    ```bash
    npm run build
    ```
    *(Check for any error messages in the terminal and fix them).*

### Step 2: Push to GitHub (Prerequisite)
1.  Create a new repository on GitHub.
2.  Push your code:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
    git push -u origin main
    ```

### Step 3: Deploy on Vercel
1.  Go to **[vercel.com](https://vercel.com)** and Sign Up with GitHub.
2.  Click **"Add New..."** -> **"Project"**.
3.  Directly **Import** your GitHub repository.
4.  **Configure Project:**
    - Framework Preset: **Vite** (Vercel usually auto-detects this).
    - Root Directory: `./` (default).
5.  Click **Deploy**.
6.  Wait ~1 minute. Vercel will give you a live URL (e.g., `https://hotel-website.vercel.app`).

---

## Deploying to Netlify (Alternative)

### Method A: Drag & Drop (Easiest)
1.  Run `npm run build` locally. This creates a `dist` folder.
2.  Go to **[app.netlify.com/drop](https://app.netlify.com/drop)**.
3.  Drag your `dist` folder onto the page.
4.  Netlify will deploy it instantly.
5.  Click "Site Settings" to change the domain name.

### Method B: Git Integration
1.  Log in to Netlify.
2.  Click **"New site from Git"**.
3.  Connect GitHub and select your repository.
4.  Build Command: `npm run build`
5.  Publish Directory: `dist`
6.  Click **Deploy Site**.

## How to Update (Future)
- **If using Git (Vercel/Netlify):** Just commit and push changes to GitHub. The cloud platform will automatically detect the change, rebuild, and deploy the new version.
- **If using Drag & Drop:** Run `npm run build` again and drag the new folder to Netlify.
