# ⚡ QUICK START - Get Credentials in 15 Minutes

## 🎯 What You Need

```
.env file location:
/Users/rajman/rajman_code/AI-POWERED MAIL WEB APPLICATION - COMPLETE/.env
```

## 📝 Step 1: NEXTAUTH_SECRET (1 min)

```bash
# Generate random secret
openssl rand -base64 32
```

**Copy output** → Paste in `.env`:
```bash
NEXTAUTH_SECRET=paste-here
```

---

## 🔑 Step 2: Google OAuth (8 min)

### A. Create Project
1. **Go to:** https://console.cloud.google.com
2. **Click:** "New Project" → Name it → Create

### B. Enable Gmail API
1. **Menu** → APIs & Services → Library
2. **Search:** "Gmail API"
3. **Click:** ENABLE

### C. OAuth Consent
1. **Menu** → APIs & Services → OAuth consent screen
2. **Choose:** External
3. **Fill:**
   - App name: `AI Mail App`
   - Your email
4. **Scopes:** Add these:
   - `gmail.readonly`
   - `gmail.send`
5. **Test users:** Add your Gmail
6. **Save**

### D. Create Credentials
1. **Menu** → APIs & Services → Credentials
2. **Click:** + CREATE CREDENTIALS → OAuth client ID
3. **Type:** Web application
4. **Redirect URI:** 
   ```
   http://localhost:3000/api/auth/callback/google
   ```
5. **Create** → **Copy Client ID & Secret**

**Paste in `.env`:**
```bash
GOOGLE_CLIENT_ID=123456-abc.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123xyz
```

---

## 🤖 Step 3: OpenAI API Key (5 min)

1. **Go to:** https://platform.openai.com
2. **Sign up/Login**
3. **Billing** → Add payment → Add $5-10 credits
4. **API Keys** → Create new secret key
5. **Copy key** (starts with `sk-proj-`)

**Paste in `.env`:**
```bash
OPENAI_API_KEY=sk-proj-abc123xyz
```

---

## ✅ Your Complete .env

Should look like:

```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=Xy8kP2vR9mN5tQ7wA3bC6dE1fG4hJ8iK...

GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123xyz...

OPENAI_API_KEY=sk-proj-abc123xyz...
```

---

## 🚀 Start App

```bash
npm run dev
```

**Open:** http://localhost:3000

**Click:** "Sign in with Google"

**Done!** ✨

---

## 🐛 Not Working?

### Check .env file
```bash
cat .env
```
Should NOT see:
- ❌ `your_google_client_id_here`
- ❌ `your-nextauth-secret-here`
- ❌ `your-openai-api-key-here`

### Verify credentials
```bash
# Generate secret (should output random string)
openssl rand -base64 32

# Check file exists
ls -la .env
```

### Google OAuth issues
- Make sure redirect URI is exactly:
  `http://localhost:3000/api/auth/callback/google`
- Enable Gmail API
- Add yourself as test user

### OpenAI issues
- Key starts with `sk-proj-`
- Account has credits ($5+)

---

## 💰 Costs

- Google OAuth: **FREE**
- Gmail API: **FREE**
- OpenAI: **~$5-10** for testing

---

## 📚 More Help

- Full guide: [CREDENTIALS_SETUP.md](CREDENTIALS_SETUP.md)
- Where used: [WHERE_CREDENTIALS_USED.md](WHERE_CREDENTIALS_USED.md)
- Setup guide: [SETUP.md](SETUP.md)

---

**Total Time:** 15 minutes
**Total Cost:** $5-10

🎉 **You're ready to build!**
