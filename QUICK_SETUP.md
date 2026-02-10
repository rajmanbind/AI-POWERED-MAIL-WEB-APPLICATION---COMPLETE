# Quick Setup Guide - Get Testing in 15 Minutes

## 🚀 Current Status
✅ Application is **RUNNING** at http://localhost:3000  
✅ TypeScript compilation **PASSED**  
✅ All dependencies **INSTALLED**  
⚠️ API credentials **NEEDED** to test features  

---

## 📋 Setup Checklist

### Step 1: Get Google OAuth Credentials (5-10 min)

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com
   - Sign in with your Google account

2. **Create New Project**
   - Click "Select Project" → "New Project"
   - Name: "AI Mail Assistant"
   - Click "Create"

3. **Enable Gmail API**
   - Search for "Gmail API" in the search bar
   - Click "Enable"

4. **Configure OAuth Consent Screen**
   - Go to "APIs & Services" → "OAuth consent screen"
   - Select "External" (for testing)
   - App name: "AI Mail Assistant"
   - User support email: (your email)
   - Developer contact: (your email)
   - Click "Save and Continue"
   - Scopes: Click "Add or Remove Scopes"
     - Search and add:
       - `gmail.readonly`
       - `gmail.send`
       - `gmail.modify`
   - Click "Save and Continue"
   - Test users: Add your email
   - Click "Save and Continue"

5. **Create OAuth 2.0 Client ID**
   - Go to "Credentials" → "Create Credentials" → "OAuth Client ID"
   - Application type: "Web application"
   - Name: "AI Mail Web Client"
   - Authorized redirect URIs: Add these:
     - `http://localhost:3000/api/auth/callback/google`
     - `http://127.0.0.1:3000/api/auth/callback/google`
   - Click "Create"
   - **COPY** Client ID and Client Secret

6. **Update .env file**
   ```bash
   # Replace these in your .env file:
   GOOGLE_CLIENT_ID=your-actual-client-id-here.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your-actual-client-secret-here
   ```

---

### Step 2: Get OpenAI API Key (2-3 min)

1. **Visit OpenAI Platform**
   - Go to: https://platform.openai.com/api-keys
   - Sign up or log in

2. **Create API Key**
   - Click "Create new secret key"
   - Name: "AI Mail Assistant"
   - Click "Create secret key"
   - **COPY** the key (you won't see it again!)

3. **Update .env file**
   ```bash
   OPENAI_API_KEY=sk-proj-...your-actual-key-here
   ```

---

### Step 3: Generate NextAuth Secret (1 min)

1. **Run this command in terminal:**
   ```bash
   openssl rand -base64 32
   ```

2. **Copy the output and update .env:**
   ```bash
   NEXTAUTH_SECRET=paste-the-generated-secret-here
   ```

---

### Step 4: Restart Server & Test (1 min)

1. **Stop the current dev server:**
   - Press `Ctrl+C` in the terminal

2. **Restart with new credentials:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   - http://localhost:3000

4. **Test the flow:**
   - Click "Sign in with Google"
   - Grant permissions
   - You should see your Gmail inbox!

---

## 🎯 Your Final .env File Should Look Like:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=abc123xyz...generated-secret-here

# Google OAuth Credentials
GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123xyz

# OpenAI API Key
OPENAI_API_KEY=sk-proj-abc123xyz...
```

---

## ✅ After Setup - Test These Commands in AI Chat:

1. **"Compose an email to test@example.com about project update"**
   - Watch the compose form fill automatically!

2. **"Show me unread emails"**
   - Inbox filters to unread only

3. **"Search for emails from Sarah"**
   - Results filter by sender

4. **"Open the latest email"**
   - Most recent email opens

5. **"Reply to this email"**
   - Reply form pre-fills with recipient and subject

---

## 🐛 Troubleshooting

### "Invalid client" error
- Check redirect URI matches exactly: `http://localhost:3000/api/auth/callback/google`
- Make sure project is in testing mode with your email as test user

### "Invalid scope" error
- Re-check Gmail API scopes in OAuth consent screen
- Scopes needed: `gmail.readonly`, `gmail.send`, `gmail.modify`

### AI not responding
- Verify OPENAI_API_KEY is correct
- Check OpenAI account has credits
- Look for errors in browser console (F12)

### No emails showing
- Verify Gmail API is enabled in Google Cloud project
- Check access token in session (should see it in Network tab)
- Try signing out and back in

---

## 📊 What to Test After Setup

Follow the detailed test plan in `TESTING_RESULTS.md`:

1. ✅ Mail integration (login, fetch emails)
2. ✅ Inbox & Sent views
3. ✅ Manual compose & send
4. ✅ **AI compose email** (CRITICAL - must show form filling)
5. ✅ **AI search & filter** (CRITICAL - must update UI)
6. ✅ Context awareness
7. ✅ Real-time sync (wait 30 seconds, new emails appear)
8. ✅ Reply/forward via AI
9. ✅ Dark mode toggle

---

## 🚀 Ready to Deploy After Testing?

See `DEPLOYMENT_GUIDE.md` for:
- Deploying to Vercel
- Production environment variables
- Custom domain setup
- Performance optimization

---

## ⏱️ Time Estimate
- **Setup credentials**: 15-20 minutes
- **Test all features**: 30-45 minutes
- **Fix any bugs found**: 30-60 minutes
- **Total**: ~2 hours to fully test and polish

---

## 💡 Pro Tips

1. **Use a test Gmail account** - Don't use your primary email for testing
2. **Keep browser console open** - Catch errors early (F12 → Console tab)
3. **Test AI commands in order** - Start simple, then try complex queries
4. **Watch the UI** - The key feature is seeing the AI control the interface
5. **Document bugs** - Note anything that doesn't work for quick fixes

---

## ✨ Expected Results

After setup, you should have:
- ✅ Working Gmail integration
- ✅ AI assistant that controls the UI
- ✅ Compose form that fills automatically when AI acts
- ✅ Search/filter that updates inbox when commanded
- ✅ Real-time email sync
- ✅ Full send/receive capability

This meets ALL Processity.AI requirements! 🎉

---

*Ready to test? Follow Steps 1-4 above, then start testing!*
