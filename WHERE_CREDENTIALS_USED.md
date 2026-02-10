# 📍 WHERE CREDENTIALS ARE USED

## Visual Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    YOUR .env FILE                            │
│  (Location: /Users/rajman/rajman_code/AI-POWERED...)         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ├── NEXTAUTH_SECRET ───────────────┐
                              │                                   │
                              ├── GOOGLE_CLIENT_ID ──────────────┤
                              │                                   │
                              ├── GOOGLE_CLIENT_SECRET ──────────┤
                              │                                   │
                              └── OPENAI_API_KEY ────────────────┤
                                                                  │
                                                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        APPLICATION FLOW                                  │
└─────────────────────────────────────────────────────────────────────────┘

1. USER OPENS APP (http://localhost:3000)
   │
   ├─► NextAuth.js reads NEXTAUTH_SECRET
   │   └─> Encrypts session cookies
   │
   └─► Shows sign-in page
       "Sign in with Google" button

2. USER CLICKS "SIGN IN WITH GOOGLE"
   │
   ├─► NextAuth.js uses:
   │   ├─ GOOGLE_CLIENT_ID
   │   └─ GOOGLE_CLIENT_SECRET
   │
   ├─► Redirects to: accounts.google.com
   │
   └─► User grants Gmail permissions
       ├─ Read emails (gmail.readonly)
       └─ Send emails (gmail.send)

3. GOOGLE REDIRECTS BACK
   │
   ├─► Callback URL: http://localhost:3000/api/auth/callback/google
   │
   ├─► NextAuth creates session
   │   └─> Encrypted with NEXTAUTH_SECRET
   │
   └─► Access token stored in session
       (Used to call Gmail API)

4. APP LOADS INBOX
   │
   ├─► Calls: app/api/emails/route.ts
   │
   ├─► Uses session.accessToken
   │   └─> Calls Gmail API (lib/gmail.ts)
   │
   └─► Fetches emails from Gmail
       ├─ GET /gmail/v1/users/me/messages
       └─ Returns your inbox

5. USER TALKS TO AI ASSISTANT
   │
   ├─► User types: "Compose email to john@example.com..."
   │
   ├─► CopilotKit sends to: app/api/copilotkit/route.ts
   │
   ├─► Uses OPENAI_API_KEY
   │   └─> Calls OpenAI GPT-4
   │
   ├─► AI understands intent
   │   └─> Triggers composeEmail action
   │
   └─► UI updates (form fills)

6. USER SENDS EMAIL
   │
   ├─► Calls: app/api/emails/send/route.ts
   │
   ├─► Uses session.accessToken
   │   └─> Calls Gmail API
   │
   └─► Sends via: POST /gmail/v1/users/me/messages/send
```

---

## 📂 FILE-BY-FILE CREDENTIAL USAGE

### NEXTAUTH_SECRET

**Used in:**
- `app/api/auth/[...nextauth]/route.ts`
  ```typescript
  export const authOptions: NextAuthOptions = {
    secret: process.env.NEXTAUTH_SECRET, // ← HERE
    // ...
  }
  ```

**Purpose:**
- Encrypts JWT tokens
- Secures session cookies
- Signs CSRF tokens

**Impact if missing:**
- ❌ Login fails
- ❌ "Invalid session" errors

---

### GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET

**Used in:**
- `app/api/auth/[...nextauth]/route.ts`
  ```typescript
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!, // ← HERE
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!, // ← HERE
      authorization: {
        params: {
          scope: 'openid email profile https://www.googleapis.com/auth/gmail.readonly https://www.googleapis.com/auth/gmail.send',
        },
      },
    }),
  ]
  ```

**Purpose:**
- Authenticate with Google
- Get OAuth access token
- Access Gmail API

**Impact if missing:**
- ❌ "Invalid client" error
- ❌ Cannot sign in
- ❌ Cannot access Gmail

---

### OPENAI_API_KEY

**Used in:**
- `app/api/copilotkit/route.ts`
  ```typescript
  import { CopilotRuntime, OpenAIAdapter } from '@copilotkit/runtime'
  
  const runtime = new CopilotRuntime()
  
  const openaiAdapter = new OpenAIAdapter({
    apiKey: process.env.OPENAI_API_KEY, // ← HERE
  })
  ```

**Purpose:**
- Power AI assistant
- Understand natural language
- Generate responses
- Control UI through actions

**Impact if missing:**
- ❌ AI assistant doesn't work
- ❌ "Invalid API key" errors
- ❌ Cannot compose via AI

---

## 🔄 REQUEST FLOW WITH CREDENTIALS

### Example: User asks AI to compose email

```
1. USER INPUT
   "Compose email to john@example.com subject Test body Hello"
   
   ↓

2. FRONTEND (components/mail-client.tsx)
   Sends message to CopilotKit
   
   ↓

3. API ROUTE (app/api/copilotkit/route.ts)
   Uses: OPENAI_API_KEY ←
   Sends prompt to OpenAI
   
   ↓

4. OPENAI GPT-4
   Understands: User wants to compose email
   Returns: Call composeEmail action with params
   
   ↓

5. COPILOTKIT ACTION (lib/copilot-actions.ts)
   Executes: composeEmail({ to, subject, body })
   Updates Zustand store
   
   ↓

6. UI UPDATES (components/compose-email.tsx)
   Form fields fill visually
   User sees it happening!
   
   ↓

7. USER CLICKS SEND
   
   ↓

8. SEND API (app/api/emails/send/route.ts)
   Uses: session.accessToken (from Google OAuth) ←
   
   ↓

9. GMAIL API
   Sends email via Gmail
   Uses: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET ←
   
   ↓

10. SUCCESS
    Email sent! 🎉
```

---

## 🔐 SECURITY ARCHITECTURE

```
┌───────────────────────────────────────────────────────┐
│              CREDENTIALS SECURITY                      │
└───────────────────────────────────────────────────────┘

.env file (LOCAL ONLY)
├─ Never committed to Git (.gitignore)
├─ Only on your machine
└─ Read by Next.js at runtime

        ↓ Environment Variables ↓

Next.js Server
├─ process.env.NEXTAUTH_SECRET
├─ process.env.GOOGLE_CLIENT_ID
├─ process.env.GOOGLE_CLIENT_SECRET
└─ process.env.OPENAI_API_KEY

        ↓ Server-Side Only ↓

API Routes (Server)
├─ Can access credentials
├─ Makes API calls
└─ Never exposes to client

        ↓ Session/Token ↓

Client (Browser)
├─ Only gets session cookie (encrypted)
├─ No API keys visible
├─ No credentials in JavaScript
└─ Safe from XSS attacks

┌───────────────────────────────────────────────────────┐
│           WHAT CLIENT CAN'T SEE                        │
│  ✅ Session ID (encrypted)                            │
│  ❌ NEXTAUTH_SECRET                                   │
│  ❌ GOOGLE_CLIENT_SECRET                              │
│  ❌ OPENAI_API_KEY                                    │
│  ❌ Gmail access token                                │
└───────────────────────────────────────────────────────┘
```

---

## 📁 WHERE .env IS LOCATED

```bash
/Users/rajman/rajman_code/AI-POWERED MAIL WEB APPLICATION - COMPLETE/
├── .env                    # ← YOUR CREDENTIALS (EDIT THIS!)
├── .env.example            # ← Template (DO NOT EDIT)
├── .gitignore              # ← .env is listed here
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts  # Uses: NEXTAUTH_SECRET, GOOGLE_*
│   │   ├── copilotkit/route.ts          # Uses: OPENAI_API_KEY
│   │   └── emails/
│   │       ├── route.ts                 # Uses: session (from Google OAuth)
│   │       └── send/route.ts            # Uses: session (from Google OAuth)
├── lib/
│   ├── gmail.ts            # Uses access token from session
│   └── copilot-actions.ts  # Triggers actions (no credentials needed)
└── package.json
```

---

## 🎯 QUICK CHECK: Are My Credentials Working?

### Test 1: NEXTAUTH_SECRET
```bash
# Run this in terminal
node -e "console.log('NEXTAUTH_SECRET:', process.env.NEXTAUTH_SECRET ? '✅ Set' : '❌ Missing')"
```

### Test 2: GOOGLE Credentials
```bash
# Run this
node -e "console.log('GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? '✅ Set' : '❌ Missing')"
node -e "console.log('GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? '✅ Set' : '❌ Missing')"
```

### Test 3: OPENAI Key
```bash
# Run this
node -e "console.log('OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? '✅ Set' : '❌ Missing')"
```

**All show ✅?** You're good to go!

---

## 📊 CREDENTIAL LIFECYCLE

```
1. SETUP (ONE TIME)
   ├─ Generate NEXTAUTH_SECRET
   ├─ Get Google credentials from Cloud Console
   ├─ Get OpenAI key from platform
   └─ Save in .env

2. DEVELOPMENT (DAILY)
   ├─ npm run dev
   ├─ Next.js loads .env
   ├─ Credentials available via process.env
   └─ App works!

3. DEPLOYMENT (ONE TIME)
   ├─ Vercel dashboard → Settings → Environment Variables
   ├─ Add same credentials
   ├─ Generate NEW NEXTAUTH_SECRET for production
   └─ Update Google OAuth redirect URI to production URL

4. PRODUCTION (ONGOING)
   ├─ Vercel loads env vars
   ├─ Same flow as development
   └─ More secure (different secrets)
```

---

## 💰 COSTS

| Credential | Service | Cost |
|------------|---------|------|
| NEXTAUTH_SECRET | Local generation | FREE |
| GOOGLE_CLIENT_ID | Google Cloud | FREE |
| GOOGLE_CLIENT_SECRET | Google Cloud | FREE |
| Gmail API usage | Google | FREE (1B requests/day) |
| OPENAI_API_KEY | OpenAI | **PAID** |
| GPT-4 usage | OpenAI | ~$0.03/1K tokens |

**Testing budget:** $5-10 is plenty

---

## 🚨 COMMON MISTAKES

### ❌ Committed .env to Git
```bash
# Check if .env is tracked
git ls-files | grep .env

# If it shows .env:
git rm --cached .env
git commit -m "Remove .env from Git"
```

### ❌ Using .env.example values
Your .env should NOT have:
- `your_google_client_id_here`
- `your-nextauth-secret-here`
- `your-openai-api-key-here`

### ❌ Extra spaces or quotes
```bash
# WRONG
GOOGLE_CLIENT_ID= "123456..." 

# CORRECT
GOOGLE_CLIENT_ID=123456...
```

### ❌ Missing .env file
```bash
# Check if file exists
ls -la | grep .env

# If missing, copy from example
cp .env.example .env
# Then edit with real values
```

---

## ✅ SUCCESS CHECKLIST

Before running `npm run dev`:

- [ ] `.env` file exists in project root
- [ ] `NEXTAUTH_SECRET` is 32+ random characters
- [ ] `GOOGLE_CLIENT_ID` ends with `.apps.googleusercontent.com`
- [ ] `GOOGLE_CLIENT_SECRET` starts with `GOCSPX-`
- [ ] `OPENAI_API_KEY` starts with `sk-proj-`
- [ ] Gmail API enabled in Google Cloud
- [ ] OAuth consent screen configured
- [ ] Redirect URI: `http://localhost:3000/api/auth/callback/google`
- [ ] OpenAI account has credits
- [ ] No placeholder text in `.env`

**All checked?** Run `npm run dev` and sign in! 🚀
