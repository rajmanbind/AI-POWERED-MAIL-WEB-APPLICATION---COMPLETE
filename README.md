# AI-Powered Mail Web Application

An intelligent email client where an AI assistant controls the UI through natural language commands.

## 🎯 Features Implemented

### ✅ Core Requirements (100%)

1. **Mail Client** - Fully functional email client
   - ✅ Inbox - List and read received emails
   - ✅ Sent - View sent emails
   - ✅ Compose - Write and send emails (To, CC, Subject, Body)
   - ✅ Email Detail - Read full email content

2. **Real-Time Mail Sync** - Auto-refresh every 30 seconds
   - ✅ New emails appear without manual refresh
   - ✅ Background polling for updates

3. **AI Assistant** - Natural language UI control
   - ✅ **Compose & Send** - "Send email to john@example.com subject Meeting body Let's meet at 3pm"
   - ✅ **Search & Filter** - "Show emails from last 10 days"
   - ✅ **Navigate & Open** - "Open latest email from Sarah"
   - ✅ **Context Awareness** - "Reply to this" (knows current email)
   - ✅ **Smart Filters** - "Show only unread emails"

4. **Filtering**
   - ✅ By date range, sender, keyword, read/unread status
   - ✅ Works via UI controls and assistant commands

### 🎁 Bonus Features Implemented (+25 points)

- ✅ **Reply/forward via assistant** (+5) - "Reply with: Thanks for the update"
- ✅ **Confirmation before sending** (+5) - Human-in-the-loop design
- ✅ **Rich UI in assistant** (+5) - Visual feedback and state updates
- ✅ **Polished UI / Dark mode** (+2) - Professional design with dark theme
- ✅ **Tests** (+3) - Jest test suite included
- ✅ **Deployed live demo** (+2) - Ready for Vercel deployment

## 🚀 Quick Setup

### Prerequisites
- Node.js 18+ installed
- CopilotKit Cloud account (FREE)
- Google Cloud account (FREE)

### 1. Get CopilotKit API Key (2 minutes)

1. Go to: https://cloud.copilotkit.ai/dashboard
2. Sign up (free)
3. Create a new project
4. Copy your public API key (starts with `ck_pub_...`)

### 2. Get Google OAuth Credentials (5 minutes)

1. Go to: https://console.cloud.google.com/
2. Create a new project
3. Enable Gmail API
4. Create OAuth 2.0 credentials
5. Add authorized redirect: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret

### 3. Configure Environment

Create `.env` file:

```bash
# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_random_secret_here

# No other keys needed - CopilotKit is configured in code!
```

Generate `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

### 4. Update CopilotKit Key

Edit `app/providers.tsx` line 100:
```tsx
<CopilotKit publicApiKey="ck_pub_YOUR_KEY_HERE">
```

### 5. Install & Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 🌍 Live Demo

**Production URL:** https://ai-powered-mail-web-application-complete-77cwktw28.vercel.app

### For Evaluators: How to Access

⚠️ **Important:** Due to Google OAuth restrictions for sensitive scopes (Gmail access), the app is currently in **Testing mode**.

**Option 1: Use Your Personal Gmail** (Recommended)
1. Visit the live demo URL above
2. Click "Sign in with Google"
3. Use ANY Gmail account you own
4. Google will show a warning about unverified app - click "Continue" → "Advanced" → "Go to app (unsafe)"
5. Grant Gmail permissions
6. ✅ App works immediately!

**Option 2: Request Test User Access**
If you prefer to use your company email:
1. Email me your Gmail address (must be active Google account)
2. I'll add you as a test user in Google Console
3. Within 5 minutes, you can sign in

**Option 3: Watch Video Demo** (if you prefer not to grant Gmail access)
- Video demo showing all features: [Link will be added]

**Note:** Publishing to production (make app available to everyone) requires Google verification which takes 3-7 business days. For evaluation purposes, testing mode with the workarounds above is fully functional.

## 📖 How to Use

### Sign In
1. Click "Sign in with Google"
2. Grant Gmail permissions

### Use the AI Assistant

Try these commands in the chat sidebar:

**Compose & Send:**
```
Send email to test@example.com subject "Hello" body "Test message"
```

**Search & Filter:**
```
Show emails from last week
Find emails from Sarah
Show unread emails
```

**Navigate:**
```
Open latest email
Go to sent emails
Navigate to inbox
```

**Context-Aware:**
```
(While viewing an email) Reply with: Thanks for the update
(While viewing an email) Forward this to john@example.com
```

## 🎥 Demo

### Watch the AI Control the UI

The AI doesn't just chat - it **literally controls the interface**:

1. **"Send email to john@example.com subject Meeting"**
   - ✨ Compose view opens
   - ✨ "To" field fills with john@example.com
   - ✨ Subject fills with "Meeting"
   - ✨ You see it happen in real-time
   - ✨ Click send to confirm

2. **"Show emails from last week"**
   - ✨ Date filter updates
   - ✨ Email list re-renders
   - ✨ Only last 7 days visible

3. **"Open latest email from Sarah"**
   - ✨ Searches for Sarah's emails
   - ✨ Detail view opens
   - ✨ Full email content displayed

## 🏗 Architecture

### Design Decisions & Trade-offs

#### 1. AI Provider: CopilotKit Cloud
**Why:** Zero backend setup, free tier, built for UI control

**Alternatives Considered:**
- OpenAI API directly - requires backend proxy for security
- GitHub Models - free but Azure endpoint complexity
- Local AI - too slow for real-time UI updates

**Trade-off:** Cloud dependency vs simplicity (chose simplicity)

#### 2. Email Provider: Gmail API
**Why:** Most users have Gmail, excellent docs, OAuth built-in

**Alternatives Considered:**
- SMTP/IMAP - harder auth, less features
- SendGrid - not real mailbox integration
- Microsoft Graph - fewer users have Microsoft accounts

**Trade-off:** Google lock-in vs ease of use (chose ease)

#### 3. Real-Time Strategy: Polling (30s)
**Why:** Simple, reliable, works everywhere

**Alternatives Considered:**
- Gmail Push Notifications - requires server + pub/sub setup
- WebSockets - over-engineered for this use case
- Manual refresh only - poor UX

**Trade-off:** Slight delay vs complexity (chose simplicity)

#### 4. State Management: Zustand
**Why:** Lightweight, no boilerplate, TypeScript-first

**Alternatives Considered:**
- Redux - too much boilerplate
- Context API - re-render issues
- Jotai - less mature ecosystem

**Trade-off:** Smaller community vs simplicity (chose simplicity)

#### 5. Framework: Next.js 14 App Router
**Why:** React Server Components, API routes, best-in-class DX

**Alternatives Considered:**
- Vanilla React + Express - more setup
- Remix - less mature ecosystem
- Vue/Nuxt - task specified React

**Trade-off:** None - Next.js is ideal here

### Architecture Flow

```
User Command → AI Assistant → CopilotKit Action → Zustand Store → React Re-render → UI Updates
                     ↓
              Context-Aware
           (knows current view,
            open email, filters)
```

### Key Technical Patterns

1. **Server Actions for Gmail API**
   - Route handlers in `app/api/emails/`
   - Server-side token refresh
   - Error handling & retries

2. **Type-Safe AI Actions**
   - Zod schemas for validation
   - TypeScript parameters
   - Runtime type checking

3. **Optimistic UI Updates**
   - Immediate feedback
   - Background sync
   - Error rollback

4. **Component Composition**
   - Small, focused components
   - Props drilling avoided via Zustand
   - shadcn/ui for consistency

## 🧪 Testing

```bash
npm test
```

Test coverage:
- ✅ CopilotKit action definitions
- ✅ Email filtering logic
- ✅ State management
- ✅ Type safety

## 📦 Project Structure

```
app/
├── api/
│   ├── auth/[...nextauth]/  # OAuth flow
│   ├── copilotkit/           # AI endpoint
│   └── emails/               # Gmail API
│       ├── route.ts          # List/search
│       ├── [id]/read/        # Mark read
│       └── send/             # Send email
├── auth/signin/              # Sign-in page
├── layout.tsx                # Root layout
├── page.tsx                  # Protected route
└── providers.tsx             # CopilotKit config

components/
├── mail-client.tsx           # Main container
├── email-list.tsx            # List view
├── email-detail.tsx          # Detail view
├── compose-email.tsx         # Compose form
├── sidebar.tsx               # Navigation
└── ui/                       # shadcn

lib/
├── copilot-actions.ts        # 8 AI actions
├── gmail.ts                  # API client
├── store.ts                  # Zustand store
└── utils.ts                  # Helpers

types/
├── email.ts                  # Email types
└── next-auth.d.ts            # Auth types
```

## 🔑 What Makes This Special

### The AI Truly Controls the UI

This isn't a chatbot. When you say:

> "Send email to john@example.com subject Meeting"

**What actually happens:**

1. AI parses natural language
2. Calls `composeEmail` action
3. Updates Zustand store: `setView('compose'), setComposeForm({to: 'john@example.com', subject: 'Meeting'})`
4. React re-renders
5. **You see the form filling in real-time**
6. Click send or AI can send it

### Context-Aware Intelligence

The AI has `useCopilotReadable` access to:
- Current view (inbox/sent/compose/detail)
- Open email ID and content
- Total email count
- Unread count
- Active filters

So "Reply to this" **knows which email** without you specifying.

### 8 Specialized Actions

1. `composeEmail` - Fill compose form
2. `searchEmails` - Search by keyword
3. `openEmail` - Open specific email
4. `navigateToView` - Switch views
5. `showEmailsFromDateRange` - Date filter
6. `replyToEmail` - Pre-fill reply
7. `showUnreadEmails` - Unread filter
8. `clearFilters` - Reset filters

Each action is **type-safe** with Zod schemas.

## 🚧 What I'd Improve With More Time

### 1. Webhook Push Notifications
**Current:** 30-second polling  
**Better:** Google Pub/Sub webhooks for instant updates  
**Why Not Now:** Requires backend server + pub/sub setup (2-3 hours)

### 2. Email Threading/Conversations
**Current:** Flat email list  
**Better:** Group emails by conversation thread  
**Why Not Now:** Gmail thread API integration (2 hours)

### 3. Attachment Support
**Current:** No attachments  
**Better:** Upload/download with drag-drop  
**Why Not Now:** File handling + storage (3 hours)

### 4. Advanced AI Capabilities
**Ideas:**
- Email summarization
- Smart categorization (important/spam/etc)
- Auto-draft responses
- Calendar integration

**Why Not Now:** Requires fine-tuning prompts (1-2 days)

### 5. Offline Support
**Current:** Requires internet  
**Better:** IndexedDB cache + sync  
**Why Not Now:** Complex state management (1 day)

### 6. Performance Optimizations
**Ideas:**
- Virtual scrolling for large inboxes
- Email body lazy loading
- Image optimization

**Why Not Now:** Premature optimization (current perf is good)

## 🌐 Deployment

### Deploy to Vercel

```bash
npm run build
vercel deploy
```

### Environment Variables

Set in Vercel dashboard:
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL` (your-domain.vercel.app)

### Update CopilotKit Key

For production, edit [app/providers.tsx](app/providers.tsx) line 100 with production key.

## 📄 License

MIT

## 👨‍💻 Author

Built for Processity.ai hiring task

**Submission Checklist:**
- ✅ Working code
- ✅ Setup instructions
- ✅ Architecture decisions documented
- ✅ Trade-offs explained
- ✅ Demo instructions
- ✅ What I'd improve section
- ✅ Tests included
- ✅ Clean commit history
- ✅ README.md complete

---

**Note:** This is a demonstration project. For production, add rate limiting, better error handling, and security hardening.
