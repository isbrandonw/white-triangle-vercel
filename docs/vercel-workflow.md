# Vercel Deployment Workflow

## Overview

This document outlines the complete workflow for deploying the American Story (White Triangle) Nuxt application to Vercel using GitLab CI/CD.

## Architecture

```
GitLab Repository (main/feature branches)
    ↓
GitLab CI/CD Pipeline
    ↓ (automated)
Install → Lint → Build
    ↓ (manual trigger)
Vercel Deployment
    ↓
Production/Preview Environment
```

## Workflow Stages

### 1. Development Phase

**Local Development:**
```bash
# Start dev server
pnpm dev

# Make changes to code
# Test locally at http://localhost:3000
```

**Branch Strategy:**
- `main` branch → Production deployments
- Feature branches → Preview deployments
- All branches trigger the CI/CD pipeline

### 2. Code Push to GitLab

```bash
# Commit changes
git add .
git commit -m "feat: add new feature"

# Push to GitLab
git push origin feature-branch
```

**What happens automatically:**
- GitLab detects the push
- CI/CD pipeline is triggered
- Pipeline starts with `install` stage

### 3. GitLab CI/CD Pipeline Execution

#### Stage 1: Install (Automated)
**Duration:** ~30-60 seconds

```yaml
- Enables corepack and pnpm
- Configures pnpm store for caching
- Installs dependencies with frozen lockfile
- Caches node_modules for future runs
```

**Artifacts Created:**
- `node_modules/` directory
- `.pnpm-store/` cache

**Success Criteria:**
- All dependencies installed without errors
- No security vulnerabilities (warnings allowed)

---

#### Stage 2: Lint (Automated, Can Fail)
**Duration:** ~10-20 seconds

```yaml
- Runs code quality checks
- Validates build configuration
- Checks for common issues
```

**Success Criteria:**
- No critical linting errors
- Build dry-run passes (if configured)

**Note:** This stage is set to `allow_failure: true`, so pipeline continues even if it fails.

---

#### Stage 3: Build (Automated)
**Duration:** ~60-120 seconds

```yaml
- Runs nuxt build command
- Compiles Vue components
- Generates static assets
- Creates server bundle
- Optimizes for production
```

**Artifacts Created:**
- `.output/` directory (server bundle)
- `.nuxt/` directory (build cache)

**Success Criteria:**
- Build completes without errors
- Output size is reasonable (~1-2 MB)
- All routes are generated

**Build Output:**
```
.output/
├── public/          # Static assets
├── server/          # Server bundle
│   ├── chunks/      # Code chunks
│   ├── index.mjs    # Entry point
│   └── package.json
└── nitro.json       # Nitro config
```

---

#### Stage 4: Deploy (Manual Trigger)
**Duration:** ~30-90 seconds

This stage requires **manual approval** to prevent accidental deployments.

##### For Production (main branch):

```yaml
Job: deploy:production
Trigger: Manual (play button in GitLab)
Environment: production
URL: https://american-story.vercel.app
```

**Steps:**
1. Installs Vercel CLI globally
2. Pulls Vercel project configuration
3. Builds for production environment
4. Deploys prebuilt output to Vercel
5. Updates production URL

**Vercel Commands:**
```bash
vercel pull --yes --environment=production --token=$VERCEL_TOKEN
vercel build --prod --token=$VERCEL_TOKEN
vercel deploy --prebuilt --prod --token=$VERCEL_TOKEN
```

##### For Preview (feature branches):

```yaml
Job: deploy:preview
Trigger: Manual (play button in GitLab)
Environment: preview
URL: https://american-story-<hash>.vercel.app
```

**Steps:**
1. Installs Vercel CLI globally
2. Pulls Vercel project configuration
3. Builds for preview environment
4. Deploys prebuilt output to Vercel
5. Generates unique preview URL

**Vercel Commands:**
```bash
vercel pull --yes --environment=preview --token=$VERCEL_TOKEN
vercel build --token=$VERCEL_TOKEN
vercel deploy --prebuilt --token=$VERCEL_TOKEN
```

---

### 4. Vercel Deployment Process

**What Vercel Does:**

1. **Receives Build Artifacts**
   - Accepts `.output/` directory from GitLab
   - Validates build structure
   - Checks for required files

2. **Infrastructure Setup**
   - Allocates serverless functions
   - Configures CDN edge nodes
   - Sets up routing rules

3. **Asset Distribution**
   - Uploads static files to CDN
   - Deploys server functions
   - Configures environment variables

4. **DNS & SSL**
   - Updates DNS records (production only)
   - Provisions SSL certificates
   - Configures custom domains

5. **Health Checks**
   - Verifies deployment is live
   - Tests critical routes
   - Confirms serverless functions work

6. **Deployment Complete**
   - Generates deployment URL
   - Updates GitLab environment
   - Sends notifications (if configured)

---

### 5. Post-Deployment

**Automatic Actions:**
- GitLab marks deployment as successful
- Environment URL is updated in GitLab
- Deployment logs are available in both GitLab and Vercel

**Manual Verification:**
1. Visit deployment URL
2. Test critical functionality
3. Check browser console for errors
4. Verify API endpoints work
5. Test on mobile devices

---

## Environment Variables Flow

### GitLab CI/CD Variables
```
VERCEL_TOKEN        → Authenticates with Vercel API
VERCEL_ORG_ID       → Identifies your Vercel organization
VERCEL_PROJECT_ID   → Identifies your Vercel project
```

**Set in:** GitLab → Settings → CI/CD → Variables

### Vercel Environment Variables
```
NODE_ENV=production
NUXT_PUBLIC_*       → Public runtime variables
NUXT_*              → Private server variables
```

**Set in:** Vercel Dashboard → Project → Settings → Environment Variables

### Variable Precedence
1. Vercel environment variables (highest priority)
2. GitLab CI/CD variables
3. `.env` files (not recommended for production)

---

## Deployment Scenarios

### Scenario 1: New Feature Development

```
1. Create feature branch: git checkout -b feature/new-blog-post
2. Develop and test locally: pnpm dev
3. Commit changes: git commit -m "feat: add blog post feature"
4. Push to GitLab: git push origin feature/new-blog-post
5. Wait for pipeline to complete (install → lint → build)
6. Click "Play" on deploy:preview job
7. Get preview URL: https://american-story-abc123.vercel.app
8. Share with team for review
9. Merge to main when approved
```

### Scenario 2: Hotfix to Production

```
1. Create hotfix branch: git checkout -b hotfix/critical-bug
2. Fix the issue
3. Test locally
4. Push to GitLab
5. Wait for build to complete
6. Merge to main immediately
7. Trigger deploy:production manually
8. Verify fix in production
```

### Scenario 3: Rollback

```
Option A: Via Vercel Dashboard
1. Go to Vercel Dashboard → Deployments
2. Find previous working deployment
3. Click "Promote to Production"

Option B: Via Git
1. Revert commit: git revert <commit-hash>
2. Push to main
3. Trigger new deployment
```

### Scenario 4: Environment-Specific Configuration

```
1. Add variables in Vercel Dashboard
2. Set environment: Production, Preview, or Development
3. Variables automatically available in deployment
4. Access in code: process.env.NUXT_PUBLIC_API_URL
```

---

## Monitoring & Debugging

### GitLab Pipeline Logs

**Access:** GitLab → CI/CD → Pipelines → Click on pipeline → Click on job

**What to check:**
- Install stage: Dependency installation errors
- Lint stage: Code quality issues
- Build stage: Compilation errors, missing modules
- Deploy stage: Vercel API errors, authentication issues

### Vercel Deployment Logs

**Access:** Vercel Dashboard → Project → Deployments → Click deployment

**What to check:**
- Build logs: Server-side errors
- Function logs: Runtime errors
- Edge logs: CDN and routing issues
- Analytics: Performance metrics

### Common Issues

**Build fails in GitLab:**
```
Error: Cannot find module 'X'
Solution: Add missing dependency to package.json
```

**Deployment fails in Vercel:**
```
Error: Invalid token
Solution: Regenerate VERCEL_TOKEN in GitLab variables
```

**Preview URL not working:**
```
Error: 404 Not Found
Solution: Check Vercel project settings, verify build output
```

**Environment variables not available:**
```
Error: undefined
Solution: Set variables in Vercel Dashboard, redeploy
```

---

## Performance Optimization

### Build Time Optimization

1. **Enable Caching:**
   - GitLab caches `node_modules` and `.pnpm-store`
   - Reduces install time from 60s to 10s

2. **Parallel Jobs:**
   - Lint and build can run in parallel (if configured)
   - Reduces total pipeline time

3. **Incremental Builds:**
   - Nuxt caches `.nuxt` directory
   - Speeds up subsequent builds

### Deployment Time Optimization

1. **Prebuilt Deployments:**
   - Build in GitLab, deploy to Vercel
   - Faster than building on Vercel

2. **Edge Caching:**
   - Static assets cached at CDN edge
   - Reduces server load

3. **Serverless Functions:**
   - Auto-scaling based on traffic
   - No cold starts with proper configuration

---

## Security Best Practices

### Secrets Management

✅ **DO:**
- Store tokens in GitLab CI/CD variables
- Mark variables as "Masked" and "Protected"
- Rotate tokens regularly
- Use separate tokens for production/preview

❌ **DON'T:**
- Commit tokens to repository
- Share tokens in chat/email
- Use same token across projects
- Log tokens in pipeline output

### Access Control

1. **GitLab:**
   - Limit who can trigger deployments
   - Protect main branch
   - Require code reviews

2. **Vercel:**
   - Use team accounts, not personal
   - Set up proper role-based access
   - Enable 2FA for all team members

---

## Workflow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Developer Workflow                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Local Dev       │
                    │  pnpm dev        │
                    └──────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Git Push        │
                    │  to GitLab       │
                    └──────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   GitLab CI/CD Pipeline                      │
├─────────────────────────────────────────────────────────────┤
│  Stage 1: Install                                           │
│  ├─ Enable pnpm                                             │
│  ├─ Install dependencies                                    │
│  └─ Cache node_modules                                      │
│                                                              │
│  Stage 2: Lint (optional)                                   │
│  ├─ Run code checks                                         │
│  └─ Validate configuration                                  │
│                                                              │
│  Stage 3: Build                                             │
│  ├─ Run nuxt build                                          │
│  ├─ Generate .output/                                       │
│  └─ Create artifacts                                        │
│                                                              │
│  Stage 4: Deploy (MANUAL)                                   │
│  ├─ Install Vercel CLI                                      │
│  ├─ Pull project config                                     │
│  ├─ Build for environment                                   │
│  └─ Deploy to Vercel                                        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Vercel Deployment                         │
├─────────────────────────────────────────────────────────────┤
│  1. Receive build artifacts                                 │
│  2. Setup serverless infrastructure                         │
│  3. Distribute to CDN edge nodes                            │
│  4. Configure DNS & SSL                                     │
│  5. Run health checks                                       │
│  6. Mark deployment as ready                                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │  Live Website    │
                    │  ✓ Production    │
                    │  ✓ Preview       │
                    └──────────────────┘
```

---

## Quick Reference

### Commands

```bash
# Local development
pnpm dev                    # Start dev server
pnpm build                  # Build for production
pnpm preview                # Preview production build

# Git workflow
git checkout -b feature/x   # Create feature branch
git push origin feature/x   # Push to GitLab
git merge main              # Merge main into feature

# Vercel CLI (optional)
vercel                      # Deploy to preview
vercel --prod               # Deploy to production
vercel logs                 # View deployment logs
```

### URLs

- **GitLab Repository:** https://gitlab.com/american-story-square/american-story
- **GitLab CI/CD:** https://gitlab.com/american-story-square/american-story/-/pipelines
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Production URL:** https://american-story.vercel.app (update with actual URL)

### Support

- **Vercel Docs:** https://vercel.com/docs
- **Nuxt Docs:** https://nuxt.com/docs
- **GitLab CI/CD Docs:** https://docs.gitlab.com/ee/ci/

---

## Changelog

| Date | Version | Changes |
|------|---------|---------|
| 2025-11-07 | 1.0.0 | Initial workflow documentation |

---

**Last Updated:** 2025-11-07  
**Maintained By:** Development Team  
**Review Cycle:** Monthly
