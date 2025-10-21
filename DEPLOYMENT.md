# Deployment Guide

## GitHub Setup

To initialize the repository and push to GitHub:

1. Make sure you have git installed and configured
2. Run the initialization script:
   - On Windows: `init-and-push.ps1`
   - On macOS/Linux: `init-and-push.sh`

Alternatively, you can run the commands manually:

```bash
# Initialize git repository
git init

# Rename master branch to main (if needed)
git branch -m master main

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit: Governance Axis website"

# Add remote origin
git remote add origin https://github.com/Abdul0006/governance-axis.git

# Push to GitHub
git push -u origin main
```

## Vercel Deployment

This project is optimized for deployment on Vercel. Follow these steps:

1. Go to [vercel.com](https://vercel.com)
2. Sign in or create an account
3. Click "New Project"
4. Import your GitHub repository (https://github.com/Abdul0006/governance-axis)
5. Configure the project:
   - Framework: Next.js
   - Build Command: `next build`
   - Output Directory: `.next/standalone` (if using standalone output)
   - Install Command: `npm install`
6. Add any required environment variables
7. Deploy!

## Environment Variables

For local development, create a `.env.local` file with the following variables:

```env
# Add your environment variables here
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

For production deployment on Vercel, add these variables in the Vercel dashboard under "Environment Variables".

## Notes

- The project uses Next.js 15 with App Router
- The site is fully responsive and works on all device sizes
- Dark mode support is implemented with next-themes
- Animations are handled with Framer Motion
- The project includes proper metadata for SEO