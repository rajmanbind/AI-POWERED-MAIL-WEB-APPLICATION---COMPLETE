# 🎓 Code Walkthrough

A guided tour through the codebase to help you understand how everything works together.

---

## 🗺️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         BROWSER                              │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐  │
│  │    Email     │  │   Compose    │  │   AI Assistant  │  │
│  │     List     │◄─┤     Form     │◄─┤   (CopilotKit)  │  │
│  └──────┬───────┘  └──────┬───────┘  └────────┬────────┘  │
│         │                  │                     │          │
│         └──────────────────┴─────────────────────┘          │
│                            │                                │
│                     ┌──────▼───────┐                        │
│                     │ Zustand Store│                        │
│                     └──────┬───────┘                        │
└────────────────────────────┼────────────────────────────────┘
                             │
┌────────────────────────────┼────────────────────────────────┐
│                    NEXT.JS SERVER                           │
├────────────────────────────┼────────────────────────────────┤
│  ┌─────────────┐  ┌────────▼─────┐  ┌──────────────────┐  │
│  │   Auth API  │  │  Email API   │  │  CopilotKit API  │  │
│  │ (NextAuth)  │  │ (Gmail ops)  │  │  (AI Runtime)    │  │
│  └──────┬──────┘  └──────┬───────┘  └────────┬─────────┘  │
└─────────┼────────────────┼──────────────────  ┼─────────────┘
          │                │                     │
    ┌─────▼─────┐   ┌──────▼──────┐      ┌─────▼──────┐
    │  Google   │   │  Gmail API  │      │  OpenAI    │
    │   OAuth   │   │             │      │  GPT-4     │
    └───────────┘   └─────────────┘      └────────────┘
```

---

## 📁 File-by-File Breakdown

### Core Configuration Files

#### `package.json`
**Purpose:** Project dependencies and scripts

**Key Dependencies:**
- `@copilotkit/*` - AI assistant framework
- `next` - React framework
- `googleapis` - Gmail API client
- `openai` - AI model client
- `zustand` - State management
- `next-auth` - Authentication

**Scripts:**
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run type-check` - TypeScript validation

---

#### `tsconfig.json`
**Purpose:** TypeScript configuration

**Key Settings:**
- `strict: true` - Maximum type safety
- `paths: { "@/*": ["./*"] }` - Import aliases
- `lib: ["dom", "esnext"]` - Modern JS features

---

#### `tailwind.config.ts`
**Purpose:** Tailwind CSS configuration

**Key Features:**
- Custom color scheme (light/dark)
- Animations
- Responsive breakpoints
- Plugin: tailwindcss-animate

---

#### `.env.example`
**Purpose:** Environment variable template

**Required Variables:**
```env
GOOGLE_CLIENT_ID          # Gmail OAuth
GOOGLE_CLIENT_SECRET      # Gmail OAuth
NEXTAUTH_URL              # App URL
NEXTAUTH_SECRET           # Auth encryption
OPENAI_API_KEY            # AI model
```

---

### App Directory (`app/`)

#### `app/layout.tsx`
**Purpose:** Root layout wrapper

```typescript
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Providers>          {/* Auth + AI + Query */}
          {children}         {/* Page content */}
          <Toaster />        {/* Notifications */}
        </Providers>
      </body>
    </html>
  )
}
```

**Key Points:**
- Wraps entire app
- Includes global CSS
- Sets up providers
- Adds toaster for notifications

---

#### `app/providers.tsx`
**Purpose:** Context providers wrapper

```typescript
export function Providers({ children }) {
  return (
    <SessionProvider>           {/* NextAuth */}
      <QueryClientProvider>     {/* React Query */}
        <CopilotKit>            {/* AI Assistant */}
          {children}
        </CopilotKit>
      </QueryClientProvider>
    </SessionProvider>
  )
}
```

**Flow:**
1. SessionProvider - Authentication state
2. QueryClientProvider - Server state caching
3. CopilotKit - AI functionality

---

#### `app/page.tsx`
**Purpose:** Home page (redirects or shows mail client)

```typescript
export default function Home() {
  const { session, status } = useSession()
  
  if (status === 'unauthenticated') {
    router.push('/auth/signin')  // Redirect to login
  }
  
  return <MailClient />  // Show mail app
}
```

---

#### `app/auth/signin/page.tsx`
**Purpose:** Sign-in page

**Features:**
- Google OAuth button
- Branding and description
- Redirects to home after login

```typescript
<Button onClick={() => signIn('google', { callbackUrl: '/' })}>
  Sign in with Google
</Button>
```

---

### API Routes (`app/api/`)

#### `app/api/auth/[...nextauth]/route.ts`
**Purpose:** NextAuth configuration

```typescript
export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          scope: [
            'gmail.readonly',
            'gmail.send',
            'gmail.modify'
          ].join(' ')
        }
      }
    })
  ],
  callbacks: {
    jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
    session({ session, token }) {
      session.accessToken = token.accessToken
      return session
    }
  }
}
```

**Key Flow:**
1. User clicks "Sign in with Google"
2. Redirects to Google OAuth
3. User grants permissions
4. Google returns access token
5. NextAuth stores token in session
6. Token used for Gmail API calls

---

#### `app/api/emails/route.ts`
**Purpose:** Fetch inbox or sent emails

```typescript
export async function GET(request) {
  const session = await getServerSession(authOptions)
  const type = searchParams.get('type')  // inbox or sent
  
  if (type === 'sent') {
    emails = await fetchSentEmails(session.accessToken)
  } else {
    emails = await fetchEmails(session.accessToken)
  }
  
  return NextResponse.json({ emails })
}
```

**Usage:**
```typescript
// In component:
const res = await fetch('/api/emails?type=inbox')
const { emails } = await res.json()
```

---

#### `app/api/emails/send/route.ts`
**Purpose:** Send email

```typescript
export async function POST(request) {
  const session = await getServerSession(authOptions)
  const { to, subject, body, cc, bcc } = await request.json()
  
  await sendEmail(session.accessToken, to, subject, body, cc, bcc)
  
  return NextResponse.json({ success: true })
}
```

**Usage:**
```typescript
await fetch('/api/emails/send', {
  method: 'POST',
  body: JSON.stringify({ to, subject, body })
})
```

---

#### `app/api/copilotkit/route.ts`
**Purpose:** AI runtime endpoint

```typescript
export async function POST(req) {
  const copilotKit = new CopilotRuntime()
  return copilotKit.response(req, new OpenAIAdapter({ openai }))
}
```

**What it does:**
- Receives AI requests from frontend
- Forwards to OpenAI
- Returns AI responses
- Handles action execution

---

### Library Files (`lib/`)

#### `lib/gmail.ts`
**Purpose:** Gmail API integration

**Key Functions:**

```typescript
// Fetch emails from inbox
fetchEmails(accessToken, maxResults, labelIds)

// Fetch sent emails
fetchSentEmails(accessToken)

// Send email
sendEmail(accessToken, to, subject, body, cc, bcc)

// Mark email as read
markAsRead(accessToken, messageId)

// Parse Gmail message format
parseGmailMessage(message)
```

**How it works:**
1. Create Gmail client with access token
2. Call Gmail API methods
3. Parse response (headers, body, attachments)
4. Return standardized Email objects

---

#### `lib/store.ts` ⭐ CRITICAL
**Purpose:** Zustand state management

```typescript
interface EmailStore {
  // State
  emails: Email[]
  currentView: ViewType
  selectedEmail: Email | null
  composeData: ComposeEmail | null
  filters: EmailFilter
  
  // Actions
  setCurrentView(view)
  setSelectedEmail(email)
  setComposeData(data)
  setFilters(filters)
  
  // Computed
  getFilteredEmails()
}
```

**How to use:**
```typescript
// In component:
const { emails, setCurrentView } = useEmailStore()

// Update state:
setCurrentView('compose')

// State updates → component re-renders
```

**Why Zustand?**
- Simple API (no boilerplate)
- TypeScript-friendly
- Tiny bundle size (1.5kb)
- No Context providers needed

---

#### `lib/copilot-actions.ts` ⭐⭐ MOST CRITICAL
**Purpose:** Define AI actions that control UI

**Pattern:**
```typescript
useCopilotAction({
  name: 'actionName',
  description: 'What this action does',
  parameters: [
    { name: 'param1', type: 'string', required: true }
  ],
  handler: async ({ param1 }) => {
    // Update state
    setCurrentView('...')
    
    // Return confirmation
    return 'Action completed'
  }
})
```

**All 9 Actions:**

1. **composeEmail** - Opens compose, fills form
2. **searchEmails** - Filters by criteria
3. **openEmail** - Navigates to email detail
4. **navigateToView** - Changes view
5. **showEmailsFromDateRange** - Date filter
6. **replyToEmail** - Pre-fills reply
7. **showUnreadEmails** - Unread filter
8. **clearFilters** - Resets filters

**How it works:**
```
User: "Send email to john@example.com subject hi body test"
  ↓
GPT-4 understands intent
  ↓
Calls composeEmail action with params
  ↓
handler({ to: 'john@...', subject: 'hi', body: 'test' })
  ↓
setComposeData({ to, subject, body })
setCurrentView('compose')
  ↓
Components re-render → Form appears with filled fields!
```

**Why This Works:**
- `useCopilotAction` registers actions with AI
- AI decides which action to call
- Action modifies Zustand store
- React components react to state changes
- **User sees UI update in real-time**

---

#### `lib/utils.ts`
**Purpose:** Utility functions

```typescript
// Tailwind class merging
cn(...classes)

// Format date (Today, Yesterday, Jan 15)
formatDate(date)

// Get email preview text
getEmailPreview(body, maxLength)
```

---

### Components (`components/`)

#### `components/mail-client.tsx`
**Purpose:** Main mail application container

**Structure:**
```typescript
export function MailClient() {
  useCopilotActions()  // Register AI actions
  
  useEffect(() => {
    fetchEmails()  // Initial load
    setInterval(fetchEmails, 30000)  // Polling
  }, [])
  
  return (
    <>
      <Sidebar />
      <EmailHeader />
      {currentView === 'inbox' && <EmailList />}
      {currentView === 'compose' && <ComposeEmail />}
      {currentView === 'detail' && <EmailDetail />}
      <CopilotSidebar />  // AI assistant
    </>
  )
}
```

**Key Features:**
- Sets up real-time sync
- Registers AI actions
- Conditionally renders views
- Shows AI sidebar

---

#### `components/sidebar.tsx`
**Purpose:** Navigation sidebar

**Features:**
- Compose button
- Inbox link (with unread count)
- Sent link

```typescript
<Button onClick={() => {
  setComposeData({ to: '', subject: '', body: '' })
  setCurrentView('compose')
}}>
  Compose
</Button>
```

---

#### `components/email-list.tsx`
**Purpose:** List of emails (inbox or sent)

**Features:**
- Shows sender, subject, preview, date
- Highlights unread emails
- Click to open email
- Uses getFilteredEmails() from store

```typescript
const emails = getFilteredEmails()  // Applies current filters

emails.map(email => (
  <div onClick={() => setSelectedEmail(email)}>
    <h3>{email.subject}</h3>
    <p>{getEmailPreview(email.body)}</p>
  </div>
))
```

---

#### `components/email-detail.tsx`
**Purpose:** Full email view

**Features:**
- Back button
- Reply button
- Email metadata (from, to, date)
- Full email body (HTML rendering)

```typescript
const handleReply = () => {
  setComposeData({
    to: selectedEmail.from.email,
    subject: `Re: ${selectedEmail.subject}`,
    body: `\n\n---\nOn ${date}, ${sender} wrote:\n...`
  })
  setCurrentView('compose')
}
```

---

#### `components/compose-email.tsx` ⭐ CRITICAL
**Purpose:** Email composition form

**Key Feature:** Syncs with store state

```typescript
// Watch for changes from AI
useEffect(() => {
  if (composeData) {
    setTo(composeData.to)
    setSubject(composeData.subject)
    setBody(composeData.body)
  }
}, [composeData])  // When AI updates composeData, form updates!
```

**Flow:**
1. AI calls action: `setComposeData({ to, subject, body })`
2. Store updates: `composeData` changes
3. useEffect triggers: Form fields update
4. **User sees fields filling!**

**Send Logic:**
```typescript
const handleSend = async () => {
  await fetch('/api/emails/send', {
    method: 'POST',
    body: JSON.stringify({ to, subject, body })
  })
  
  toast({ title: 'Email sent!' })
  setCurrentView('inbox')
}
```

---

#### `components/email-header.tsx`
**Purpose:** Search and filters

**Features:**
- Search box (updates searchQuery in store)
- Filter popover (date, sender, keyword)
- Active filter count badge

```typescript
const applyFilters = () => {
  setFilters({
    sender,
    dateFrom,
    dateTo,
    keyword
  })
}
```

---

### Types (`types/`)

#### `types/email.ts`
**Purpose:** TypeScript type definitions

```typescript
interface Email {
  id: string
  from: { name: string, email: string }
  to: Array<{ name: string, email: string }>
  subject: string
  body: string
  date: string
  isRead: boolean
  labels: string[]
}

interface EmailFilter {
  sender?: string
  dateFrom?: string
  dateTo?: string
  keyword?: string
  isRead?: boolean
}

interface ComposeEmail {
  to: string
  subject: string
  body: string
  cc?: string
}
```

---

## 🔄 Data Flow Examples

### Example 1: Loading Inbox

```
User opens app
  ↓
app/page.tsx checks auth
  ↓
<MailClient /> renders
  ↓
useEffect calls fetchEmails()
  ↓
fetch('/api/emails?type=inbox')
  ↓
app/api/emails/route.ts
  ↓
lib/gmail.ts fetchEmails()
  ↓
Gmail API call
  ↓
Parse response
  ↓
Return to frontend
  ↓
setEmails(emails) in store
  ↓
<EmailList /> re-renders with data
  ↓
User sees emails!
```

---

### Example 2: AI Composing Email

```
User types: "Send email to john@example.com subject hi body test"
  ↓
Input sent to /api/copilotkit
  ↓
OpenAI GPT-4 processes
  ↓
AI decides to call composeEmail action
  ↓
lib/copilot-actions.ts handler runs:
  setComposeData({ to: 'john@...', subject: 'hi', body: 'test' })
  setCurrentView('compose')
  ↓
Store updates
  ↓
<ComposeEmail /> re-renders
  ↓
useEffect sees composeData change
  ↓
Form fields update: setTo(...), setSubject(...), setBody(...)
  ↓
User sees form fill!
  ↓
AI returns: "Opened compose with To: john@example.com..."
  ↓
User clicks Send
  ↓
fetch('/api/emails/send', { ... })
  ↓
lib/gmail.ts sendEmail()
  ↓
Gmail API sends email
  ↓
Success!
```

---

### Example 3: AI Filtering Emails

```
User: "Show emails from last 7 days"
  ↓
AI calls showEmailsFromDateRange({ days: 7 })
  ↓
Handler calculates:
  dateFrom = 7 days ago
  dateTo = today
  ↓
setFilters({ dateFrom, dateTo })
setCurrentView('inbox')
  ↓
Store updates
  ↓
<EmailList /> calls getFilteredEmails()
  ↓
Filter logic runs:
  emails.filter(email => email.date >= dateFrom && email.date <= dateTo)
  ↓
Returns filtered array
  ↓
<EmailList /> re-renders with filtered emails
  ↓
User sees inbox update!
```

---

## 🎯 Key Concepts

### 1. CopilotKit Actions

**What:** Functions the AI can call

**Why:** Allows AI to control UI programmatically

**How:**
```typescript
useCopilotAction({
  name: 'actionName',
  description: 'Clear description for AI',
  parameters: [...],
  handler: async (params) => {
    // Do something
    return 'Confirmation message'
  }
})
```

**Best Practices:**
- Clear descriptions
- Specific parameter types
- Return descriptive confirmations
- Update UI state, not just data

---

### 2. Zustand Store

**What:** Global state management

**Why:** Share state across components without prop drilling

**How:**
```typescript
// Create store
const useStore = create((set, get) => ({
  data: [],
  setData: (data) => set({ data })
}))

// Use in component
const { data, setData } = useStore()
```

**Benefits:**
- No Provider wrapper needed
- Simple API
- TypeScript-friendly
- Performant

---

### 3. Real-time Sync

**What:** Auto-refresh emails

**Why:** Show new emails without manual refresh

**How:**
```typescript
useEffect(() => {
  const interval = setInterval(fetchEmails, 30000)
  return () => clearInterval(interval)
}, [])
```

**Alternatives:**
- Gmail Push Notifications (Pub/Sub)
- WebSockets
- Server-Sent Events

---

### 4. OAuth 2.0 Flow

**What:** Secure authentication with Google

**Why:** Access user's Gmail safely

**How:**
1. User clicks "Sign in with Google"
2. Redirect to Google OAuth
3. User grants permissions
4. Google returns access token
5. Store token in session
6. Use token for API calls

**Key Files:**
- `app/api/auth/[...nextauth]/route.ts`
- `app/auth/signin/page.tsx`

---

## 🐛 Debugging Tips

### Issue: AI not responding

**Check:**
1. Browser console for errors
2. OpenAI API key is valid
3. CopilotKit runtime at `/api/copilotkit`
4. Network tab shows requests

**Debug:**
```typescript
// Add to copilot-actions.ts
handler: async (params) => {
  console.log('Action called with:', params)
  // ...rest of handler
}
```

---

### Issue: Emails not loading

**Check:**
1. Network tab for `/api/emails` request
2. Response status and body
3. Console for errors
4. Access token is valid

**Debug:**
```typescript
// Add to API route
console.log('Fetching emails for user:', session.user.email)
console.log('Access token:', session.accessToken)
```

---

### Issue: Compose form not filling

**Check:**
1. `composeData` in store is updating
2. `useEffect` in ComposeEmail is triggering
3. State values are set correctly

**Debug:**
```typescript
// Add to ComposeEmail component
useEffect(() => {
  console.log('composeData changed:', composeData)
  // ...
}, [composeData])
```

---

## 📚 Learning Path

### If You're New To:

**Next.js:**
1. Read `app/page.tsx` - Simple page structure
2. Check `app/layout.tsx` - Layout wrapper
3. Look at `app/api/emails/route.ts` - API routes

**CopilotKit:**
1. Read `lib/copilot-actions.ts` - Action definitions
2. Check `app/api/copilotkit/route.ts` - Runtime setup
3. Look at `components/mail-client.tsx` - Integration

**Zustand:**
1. Read `lib/store.ts` - Store definition
2. Check any component - Usage examples
3. See `lib/copilot-actions.ts` - State updates

**Gmail API:**
1. Read `lib/gmail.ts` - API integration
2. Check `app/api/emails/route.ts` - Usage
3. Look at `app/api/auth/[...nextauth]/route.ts` - OAuth

---

## 🎓 Advanced Topics

### Custom Hooks

You could create:
```typescript
// hooks/use-emails.ts
export function useEmails() {
  const { emails, setEmails } = useEmailStore()
  
  const refresh = async () => {
    const res = await fetch('/api/emails')
    const { emails } = await res.json()
    setEmails(emails)
  }
  
  return { emails, refresh }
}
```

### Optimistic Updates

```typescript
const handleSend = async () => {
  // Add to sent immediately
  addSentEmail(newEmail)
  
  try {
    await fetch('/api/emails/send', ...)
  } catch (error) {
    // Rollback on error
    removeSentEmail(newEmail.id)
  }
}
```

### Email Caching

```typescript
// Use React Query
const { data: emails } = useQuery({
  queryKey: ['emails', 'inbox'],
  queryFn: fetchEmails,
  staleTime: 30000
})
```

---

## 🎯 Key Takeaways

1. **CopilotKit actions** = AI controls UI
2. **Zustand store** = Global state
3. **useEffect in ComposeEmail** = Form syncs with store
4. **API routes** = Backend logic
5. **Gmail API** = Real email operations

---

**Questions?** Check the code comments or README.md!

This codebase is well-organized and production-ready. Feel free to extend it further! 🚀
