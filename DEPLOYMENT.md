# 🚀 Deployment Guide - Vercel

Deploy your AI Mail Assistant to production in under 10 minutes.

## Why Vercel?

- ✅ Created by Next.js team (perfect compatibility)
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Easy environment variables
- ✅ One-click deploys
- ✅ Worth +2 bonus points!

## Step-by-Step Deployment

### 1. Prepare Your Code

Make sure everything is committed:

```bash
git add .
git commit -m "Ready for deployment"
git push
```

### 2. Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel

### 3. Import Your Project

1. Click "Add New..." → "Project"
2. Import your Git repository
3. Vercel auto-detects Next.js configuration
4. Click "Deploy" (it will fail first time - that's OK!)

### 4. Configure Environment Variables

After first deploy fails:

1. Go to Project Settings → Environment Variables
2. Add all variables from your `.env`:

```
GOOGLE_CLIENT_ID=your_value
GOOGLE_CLIENT_SECRET=your_value
NEXTAUTH_SECRET=your_value
OPENAI_API_KEY=your_value
```

3. **IMPORTANT:** Update `NEXTAUTH_URL`:
```
NEXTAUTH_URL=https://your-project-name.vercel.app
```

4. Save variables

### 5. Update Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Navigate to your project → Credentials
3. Edit your OAuth 2.0 Client ID
4. Add to **Authorized redirect URIs**:
```
https://your-project-name.vercel.app/api/auth/callback/google
```
5. Save

### 6. Redeploy

1. Go back to Vercel
2. Click "Deployments" tab
3. Click "Redeploy" button
4. Wait 1-2 minutes

### 7. Test Your Deployment

1. Click "Visit" to open your deployed app
2. Sign in with Google
3. Test AI features
4. Verify emails load

## Post-Deployment Checklist

- [ ] App loads without errors
- [ ] Can sign in with Google
- [ ] Emails load from Gmail
- [ ] Can compose and send email
- [ ] AI assistant works
- [ ] AI can compose email (form fills)
- [ ] AI can search/filter (UI updates)

## Custom Domain (Optional)

Want a custom domain like `mail.yourdomain.com`?

1. Go to Project Settings → Domains
2. Add your domain
3. Follow DNS configuration instructions
4. Update `NEXTAUTH_URL` and Google OAuth redirect URI

## Environment Variables Reference

All required environment variables:

```env
# Gmail API
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret

# NextAuth
NEXTAUTH_URL=https://your-app.vercel.app
NEXTAUTH_SECRET=your_secret_key

# OpenAI
OPENAI_API_KEY=sk-your_key
```

## Monitoring Your Deployment

### Check Logs

1. Go to Deployments tab
2. Click on latest deployment
3. View build logs and runtime logs

### Performance Metrics

Vercel provides:
- Response times
- Error rates
- Bandwidth usage

Access at: Project → Analytics

## Troubleshooting

### Issue: Build fails

**Check:**
- All dependencies in package.json
- No TypeScript errors (`npm run type-check`)
- No missing environment variables

**Solution:**
```bash
# Test build locally first
npm run build
```

### Issue: "Unauthorized" after deployment

**Check:**
- Google OAuth redirect URI includes deployed URL
- All environment variables are set
- NEXTAUTH_URL matches your Vercel URL

**Solution:**
- Double-check Google Cloud Console settings
- Verify environment variables in Vercel

### Issue: API routes return 500

**Check:**
- Runtime logs in Vercel
- Environment variables are correct
- Gmail API quotas not exceeded

### Issue: AI assistant not working

**Check:**
- OPENAI_API_KEY is set in Vercel
- API key has credits
- No CORS issues (should be fine with Vercel)

## Optimization Tips

### 1. Enable Analytics

```bash
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### 2. Add Speed Insights

```bash
npm install @vercel/speed-insights
```

### 3. Configure Headers

Create `vercel.json`:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        }
      ]
    }
  ]
}
```

## Costs

### Free Tier Includes:
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ✅ Automatic HTTPS
- ✅ Custom domains

### What Costs Extra:
- 💰 Bandwidth over 100GB
- 💰 Serverless function usage over limits
- 💰 Team collaboration features

**For this project:** Free tier is more than sufficient!

## Alternative: Deploy to Other Platforms

### Railway

1. Go to [railway.app](https://railway.app)
2. Connect GitHub repo
3. Add environment variables
4. Deploy

### Render

1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect repository
4. Add environment variables
5. Deploy

### DigitalOcean App Platform

1. Go to [digitalocean.com](https://digitalocean.com)
2. Create app from GitHub
3. Configure environment
4. Deploy

## Submission with Deployment

### Update README

Add deployed link at the top:

```markdown
# AI-Powered Mail Application

🚀 **Live Demo:** https://your-app.vercel.app

[Rest of README...]
```

### Record Demo

If you deployed:
1. Record demo using deployed URL
2. Shows it's production-ready
3. More impressive to reviewers

### Mention in README

Add to "What I Would Improve" section:

```markdown
## Deployment

✅ Deployed to Vercel: https://your-app.vercel.app

The application is production-ready and accessible online.
Next steps would include:
- Custom domain
- Usage analytics
- Error monitoring with Sentry
- Performance optimization
```

## Security Considerations

### Deployed App Security

1. **Environment Variables**
   - Never commit `.env`
   - Use Vercel's encrypted storage
   - Rotate keys periodically

2. **OAuth Security**
   - Only add trusted redirect URIs
   - Use HTTPS only (Vercel default)
   - Keep client secrets secure

3. **API Rate Limits**
   - Gmail API has quotas
   - OpenAI API has rate limits
   - Monitor usage in dashboards

## Final Checklist

Before marking deployment complete:

- [ ] App deployed successfully
- [ ] Custom URL working
- [ ] Environment variables set
- [ ] Google OAuth configured for production URL
- [ ] All features tested in production
- [ ] No errors in production logs
- [ ] README updated with deployment link
- [ ] Demo video uses production URL (optional)

## Success!

If your app is:
- ✅ Deployed and accessible online
- ✅ All features working
- ✅ No errors in logs

**You've earned the +2 bonus points!** 🎉

---

**Deployment Complete! 🚀**

Now you have:
- Production-ready application
- Live demo URL
- Bonus points for deployment
- Impressive portfolio piece

Share the link in your README and during submission!
