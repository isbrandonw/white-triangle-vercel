# Deployment Guide

## CI/CD Setup for Vercel via GitLab

### Prerequisites

1. **Vercel Account**: Create an account at [vercel.com](https://vercel.com)
2. **Vercel Project**: Create a new project on Vercel (can be empty initially)
3. **Vercel Token**: Generate a token from Vercel Dashboard → Settings → Tokens

### GitLab CI/CD Variables Setup

Add the following variables in GitLab:
**Settings → CI/CD → Variables**

1. `VERCEL_TOKEN` - Your Vercel authentication token
2. `VERCEL_ORG_ID` - Your Vercel organization ID (found in project settings)
3. `VERCEL_PROJECT_ID` - Your Vercel project ID (found in project settings)

**Important**: Mark these variables as:
- ✅ Protected (if deploying from protected branches)
- ✅ Masked (to hide in logs)

### Pipeline Stages

The CI/CD pipeline consists of 4 stages:

1. **Install** - Installs pnpm dependencies with caching
2. **Lint** - Runs code quality checks (optional, can fail)
3. **Build** - Builds the Nuxt application
4. **Deploy** - Deploys to Vercel (manual trigger)

### Deployment Workflows

#### Production Deployment (main branch)
- Triggered manually from GitLab CI/CD
- Deploys to production environment
- URL: https://american-story.vercel.app

#### Preview Deployment (feature branches)
- Triggered manually from GitLab CI/CD
- Creates preview deployment
- Generates unique preview URL

### Manual Deployment Steps

1. Push code to GitLab
2. Go to **CI/CD → Pipelines**
3. Wait for `install`, `lint`, and `build` stages to complete
4. Click the **play button** (▶️) on the `deploy` job
5. Monitor deployment progress
6. Visit the deployment URL once complete

### Local Vercel Deployment (Optional)

```bash
# Install Vercel CLI
pnpm add -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

### Troubleshooting

**Build fails on Vercel:**
- Check Node.js version (should be 22.x)
- Verify all dependencies are in package.json
- Check build logs in GitLab CI/CD

**Environment variables not working:**
- Ensure variables are set in GitLab CI/CD settings
- Check variable names match exactly
- Verify variables are not expired

**Deployment stuck:**
- Check Vercel dashboard for deployment status
- Verify VERCEL_TOKEN is valid
- Check GitLab runner has internet access

### Files Created

- `.gitlab-ci.yml` - CI/CD pipeline configuration
- `vercel.json` - Vercel project configuration
- `.vercelignore` - Files to exclude from deployment
- `.env.example` - Example environment variables

### Next Steps

1. Set up GitLab CI/CD variables
2. Create Vercel project
3. Push to main branch
4. Trigger manual deployment
5. Verify production deployment works
