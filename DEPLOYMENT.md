# 🚀 Deployment Checklist

Use this checklist to deploy your bookmark manager to production.

## Pre-Deployment

### 1. Supabase Setup

- [ ] Supabase project created
- [ ] `supabase-setup.sql` executed in SQL Editor
- [ ] Confirmed `bookmarks` table exists
- [ ] Row Level Security (RLS) is enabled
- [ ] Real-time is enabled for bookmarks table

### 2. Google OAuth Setup

- [ ] Google Cloud Console project created
- [ ] OAuth 2.0 Client ID created
- [ ] OAuth consent screen configured
- [ ] Client ID and Client Secret obtained
- [ ] Credentials added to Supabase (Authentication → Providers → Google)

### 3. Local Testing

- [ ] App runs locally (`npm run dev`)
- [ ] Can sign in with Google
- [ ] Can add bookmarks
- [ ] Can delete bookmarks
- [ ] Real-time works (tested with 2 tabs)
- [ ] No console errors

## Deployment to Vercel

### Step 1: Prepare Repository

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Bookmark Manager"

# Create GitHub repository and push
git remote add origin https://github.com/YOUR_USERNAME/bookmark-app.git
git branch -M main
git push -u origin main
```

- [ ] Code pushed to GitHub

### Step 2: Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. Add Environment Variables:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

6. Click **Deploy**

- [ ] Deployed to Vercel
- [ ] Deployment successful
- [ ] Got deployment URL (e.g., `https://bookmark-app-xyz.vercel.app`)

### Step 3: Update OAuth Redirect URIs

#### In Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services → Credentials**
3. Edit your OAuth 2.0 Client ID
4. Add Authorized redirect URIs:
   ```
   https://YOUR_PROJECT.supabase.co/auth/v1/callback
   https://your-app.vercel.app/auth/callback
   ```
5. Click **Save**

- [ ] Vercel URL added to Google OAuth
- [ ] Supabase URL is in Google OAuth

#### Optional: Custom Domain

If using a custom domain:

1. Add domain in Vercel settings
2. Update DNS records
3. Add custom domain to Google OAuth redirect URIs:
   ```
   https://yourdomain.com/auth/callback
   ```

- [ ] Custom domain configured (if applicable)

### Step 4: Test Production Deployment

Visit your Vercel URL and test:

- [ ] Page loads correctly
- [ ] Can click "Sign in with Google"
- [ ] OAuth redirects work
- [ ] After login, redirected back to app
- [ ] Can add bookmarks
- [ ] Can delete bookmarks
- [ ] Real-time works (open 2 tabs/devices)
- [ ] Mobile responsive

## Post-Deployment

### Monitor

- [ ] Check Vercel deployment logs for errors
- [ ] Check Supabase logs (Database → Logs)
- [ ] Monitor authentication (Supabase → Authentication → Users)

### Optional Enhancements

- [ ] Set up custom domain
- [ ] Configure analytics (Vercel Analytics)
- [ ] Add favicon
- [ ] Add OpenGraph images for social sharing
- [ ] Set up error monitoring (Sentry)

## Troubleshooting

### "Invalid login credentials" error

✅ **Solution**:

- Verify redirect URIs in Google Cloud Console match exactly
- Check Supabase has correct Google Client ID/Secret
- Ensure Google provider is enabled in Supabase

### "Failed to add bookmark" error

✅ **Solution**:

- Confirm `supabase-setup.sql` was run
- Check Supabase logs for errors
- Verify RLS policies are set up correctly

### Real-time not working in production

✅ **Solution**:

- Confirm last line of SQL ran: `ALTER PUBLICATION supabase_realtime ADD TABLE public.bookmarks;`
- Check Supabase → Database → Replication
- Ensure bookmarks table is in the publication

### OAuth redirect loop

✅ **Solution**:

- Double-check redirect URI format
- Ensure no trailing slashes
- Clear cookies and try again

## 🎉 Success!

Once all boxes are checked, your bookmark manager is live!

Share your app:

- [ ] Share with friends/colleagues
- [ ] Add to portfolio
- [ ] Post on social media

## 📊 Analytics & Monitoring (Optional)

### Vercel Analytics

```bash
npm install @vercel/analytics
```

Add to `layout.tsx`:

```tsx
import { Analytics } from "@vercel/analytics/react";

// In your layout component
<Analytics />;
```

### Environment Variables for Different Environments

**Development** (.env.local):

```env
NEXT_PUBLIC_SUPABASE_URL=https://dev-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=dev_key
```

**Production** (Vercel):

```env
NEXT_PUBLIC_SUPABASE_URL=https://prod-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=prod_key
```

## 🔄 Continuous Deployment

After initial setup, future updates are automatic:

1. Make code changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Add new feature"
   git push
   ```
3. Vercel automatically deploys! ✨

- [ ] Tested continuous deployment

## 🎯 Your Deployment URL

Write your deployment URLs here for reference:

- **Production**: `https://__________________________.vercel.app`
- **Supabase**: `https://__________________________.supabase.co`
- **Custom Domain** (optional): `https://__________________________`

---

**Deployment Date**: ********\_\_\_********

**Status**: ✅ Live in Production!
