# Deployment Guide - GitHub & Vercel

## Step 1: Commit Your Code

First, commit all your changes to git:

```bash
git add .
git commit -m "Initial commit: IUSA website with admin panel"
```

## Step 2: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in:
   - **Repository name**: `iusa-site` (or your preferred name)
   - **Description**: "IUSA - Irish University Sailing Association Website"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**

## Step 3: Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/iusa-site.git

# Push your code
git branch -M main
git push -u origin main
```

If you're asked for authentication:
- Use a **Personal Access Token** (not your password)
- Create one at: https://github.com/settings/tokens
- Select scopes: `repo` (full control of private repositories)

## Step 4: Deploy to Vercel

### Option A: Via Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub to sign in)
2. Click **"Add New Project"**
3. Import your GitHub repository (`iusa-site`)
4. Vercel will auto-detect Next.js settings
5. **Configure Environment Variables:**
   - Click **"Environment Variables"**
   - Add these variables:
     ```
     DATABASE_URL=your-vercel-postgres-connection-string
     NEXTAUTH_SECRET=generate-a-random-secret-here
     NEXTAUTH_URL=https://your-project.vercel.app
     ```
6. **Set up Vercel Postgres:**
   - In your Vercel project, go to **"Storage"** tab
   - Click **"Create Database"** → Select **"Postgres"**
   - Copy the connection string and use it as `DATABASE_URL`
7. Click **"Deploy"**

### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login and deploy
vercel

# Follow the prompts:
# - Link to existing project or create new
# - Set up environment variables when prompted
```

## Step 5: Set Up Database on Vercel

After deployment:

1. **Run Prisma migrations:**
   ```bash
   # In Vercel project settings, go to "Settings" → "Functions"
   # Or use Vercel CLI:
   vercel env pull .env.local
   npx prisma migrate deploy
   ```

2. **Generate Prisma Client:**
   - Vercel will run `prisma generate` automatically during build
   - But you can also add it to `package.json` build script:
     ```json
     "build": "prisma generate && next build"
     ```

3. **Create your first admin user:**
   - Go to `https://your-project.vercel.app/setup`
   - Create your admin account

## Step 6: Update package.json Build Script

Add Prisma generate to your build process:

```json
"scripts": {
  "build": "prisma generate && next build",
  "postinstall": "prisma generate"
}
```

## Environment Variables for Production

Make sure these are set in Vercel:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Vercel Postgres connection string | `postgresql://...` |
| `NEXTAUTH_SECRET` | Random secret for sessions | Generate with: `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Your Vercel domain | `https://iusa-site.vercel.app` |

## Generate NEXTAUTH_SECRET

Run this command to generate a secure secret:

```bash
openssl rand -base64 32
```

Copy the output and use it as your `NEXTAUTH_SECRET` in Vercel.

## Troubleshooting

### Database Connection Issues
- Make sure `DATABASE_URL` is set correctly in Vercel
- Use Vercel Postgres (not external database for first setup)
- Check that Prisma migrations have run

### Build Failures
- Ensure `prisma generate` runs before build
- Check that all environment variables are set
- Review build logs in Vercel dashboard

### Authentication Issues
- Verify `NEXTAUTH_SECRET` is set
- Check `NEXTAUTH_URL` matches your Vercel domain exactly

## Next Steps After Deployment

1. ✅ Create admin user at `/setup`
2. ✅ Log in at `/admin/login`
3. ✅ Start adding content (events, news, photos, etc.)
4. ✅ Customize the design if needed
5. ✅ Set up a custom domain (optional)

