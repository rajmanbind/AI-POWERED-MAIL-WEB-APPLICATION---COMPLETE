# AI-Powered Mail Application - Testing Checklist
## Processity.AI Hiring Task Verification

Test all features according to the evaluation criteria. Check off each item as you verify it works.

---

## 🔧 Setup Verification

- [ ] **Environment configured** - `.env` file has all required keys
- [ ] **Dependencies installed** - `npm install` completed successfully
- [ ] **Server starts** - `npm run dev` runs without errors
- [ ] **OAuth configured** - Google OAuth credentials set up correctly
- [ ] **CopilotKit configured** - Public API key added to `app/providers.tsx`

**Server URL:** http://localhost:3000

---

## ✅ Core Requirements (100 points)

### 1. Mail Integration Works (20 points) - HIGH PRIORITY

- [ ] **Send Real Emails**
  1. Sign in with Google account
  2. Go to Compose view
  3. Fill in: To, Subject, Body
  4. Click Send
  5. ✅ Email appears in recipient's inbox
  6. ✅ No errors in console

- [ ] **Receive Real Emails**
  1. Send email to your Gmail from another account
  2. Wait ~30 seconds (polling interval)
  3. ✅ Email appears in Inbox without refresh
  4. ✅ Sender, subject, date shown correctly

**Status:** _____ (Pass/Fail)

---

### 2. Inbox and Sent Views Display Real Data (15 points) - HIGH PRIORITY

- [ ] **Inbox View**
  1. Navigate to Inbox (default view)
  2. ✅ Shows list of received emails
  3. ✅ Displays: sender name/email, subject, preview, date
  4. ✅ Unread emails have visual indicator
  5. ✅ Click email → opens detail view

- [ ] **Sent View**
  1. Click "Sent" in sidebar
  2. ✅ Shows list of sent emails
  3. ✅ Displays: recipient, subject, preview, date
  4. ✅ Click email → opens detail view

- [ ] **Email Detail View**
  1. Click any email
  2. ✅ Shows full email content
  3. ✅ Displays sender, recipient, subject, date, body
  4. ✅ "Back" functionality works

**Status:** _____ (Pass/Fail)

---

### 3. Compose and Send Works via UI (10 points) - MEDIUM PRIORITY

- [ ] **Compose UI**
  1. Click "Compose" button
  2. ✅ Compose form appears
  3. ✅ Has fields: To, CC (optional), Subject, Body
  4. ✅ All fields editable

- [ ] **Send Email**
  1. Fill in all required fields
  2. Click "Send" button
  3. ✅ Success message appears
  4. ✅ Returns to inbox
  5. ✅ Email appears in Sent folder
  6. ✅ Recipient receives email

**Status:** _____ (Pass/Fail)

---

### 4. AI Composes/Fills Email Form (20 points) - CRITICAL ⭐

- [ ] **Test 1: Basic Compose**
  - Command: `"Send email to test@example.com subject Testing body Hello World"`
  - ✅ Compose view opens
  - ✅ "To" field fills with: test@example.com
  - ✅ "Subject" field fills with: Testing
  - ✅ "Body" field fills with: Hello World
  - ✅ **User can SEE it happening** (not instant)

- [ ] **Test 2: With CC**
  - Command: `"Compose email to john@example.com cc Jane@example.com subject Meeting body Let's meet at 3pm"`
  - ✅ All fields fill correctly
  - ✅ CC field populated

- [ ] **Test 3: Context-Aware Compose (while viewing an email)**
  1. Open an email from someone (e.g., john@example.com)
  2. Command: `"Send email to this person subject Reply body Thanks"`
  - ✅ Uses john@example.com in "To" field
  - ✅ Subject and body filled correctly

**Status:** _____ (Pass/Fail)

---

### 5. AI Search/Filter Updates Main UI (15 points) - CRITICAL ⭐

- [ ] **Test 1: Date Range Filter**
  - Command: `"Show emails from last 7 days"`
  - ✅ Main inbox view updates (not just chat response)
  - ✅ Only emails from last 7 days visible
  - ✅ Date inputs in filter UI populate

- [ ] **Test 2: Sender Filter**
  - Command: `"Find emails from Sarah"` or `"Show emails from john@example.com"`
  - ✅ Inbox filters to show only emails from that sender
  - ✅ Sender filter input updates

- [ ] **Test 3: Keyword Search**
  - Command: `"Find emails about project update"`
  - ✅ Inbox shows emails matching keyword
  - ✅ Main UI updates visibly

- [ ] **Test 4: Unread Filter**
  - Command: `"Show only unread emails"`
  - ✅ Inbox shows only unread emails
  - ✅ Status dropdown updates to "Unread only"

- [ ] **Test 5: Combined Filters**
  - Command: `"Show unread emails from last week"`
  - ✅ Both filters applied
  - ✅ Filter UI reflects both filters

**Status:** _____ (Pass/Fail)

---

### 6. AI is Context-Aware (10 points) - HIGH PRIORITY

- [ ] **Knows Current View**
  - In Inbox: Command `"What view am I in?"`
  - ✅ AI knows it's inbox

- [ ] **Knows Open Email**
  1. Open an email with subject "Test Email"
  2. Command: `"What email am I reading?"`
  - ✅ AI knows the subject

- [ ] **Context in Commands**
  1. Open email from john@example.com
  2. Command: `"Reply to this"`
  - ✅ Opens compose with john@example.com as recipient
  - ✅ Subject prefixed with "Re:"

- [ ] **Knows Email Count**
  - Command: `"How many unread emails do I have?"`
  - ✅ AI provides correct count

**Status:** _____ (Pass/Fail)

---

### 7. Real-Time Mail Sync (10 points) - MEDIUM PRIORITY

- [ ] **Auto-Refresh Without Manual Reload**
  1. Keep app open in browser
  2. Send email to yourself from another account/device
  3. Wait 30 seconds (polling interval)
  4. ✅ New email appears in inbox automatically
  5. ✅ No need to click refresh
  6. ✅ No page reload

- [ ] **Background Polling Works**
  - Check console for: "GET /api/emails?type=inbox" every ~30 seconds
  - ✅ Polling happens in background

**Status:** _____ (Pass/Fail)

---

## 🎁 Bonus Features (+25 points)

### Reply/Forward via Assistant (+5)

- [ ] **Reply**
  1. Open any email
  2. Command: `"Reply with: Thanks for the update"`
  - ✅ Opens compose view
  - ✅ "To" field has sender's email
  - ✅ Subject has "Re:" prefix
  - ✅ Body pre-filled with "Thanks for the update"

- [ ] **Forward**
  1. Open any email
  2. Command: `"Forward this to support@example.com"`
  - ✅ Opens compose view
  - ✅ "To" field has support@example.com
  - ✅ Subject has "Fwd:" prefix (if implemented)
  - ✅ Original email content included

**Status:** _____ (Pass/Fail) - **+5 points**

---

### Confirmation Before Sending (+5)

- [ ] **Human-in-the-Loop**
  1. Use AI to compose email: `"Send email to test@example.com subject Test body Hello"`
  2. ✅ AI fills form
  3. ✅ User must click "Send" button
  4. ✅ AI doesn't auto-send without confirmation

**Status:** _____ (Pass/Fail) - **+5 points**

---

### Rich UI in Assistant Panel (+5)

- [ ] **Visual Feedback**
  - ✅ CopilotSidebar appears on screen
  - ✅ Chat messages show action results
  - ✅ Status updates visible in chat
  - ✅ Not just plain text responses

**Status:** _____ (Pass/Fail) - **+5 points**

---

### Thread/Conversation View (+3)

- [ ] **Email Threading**
  - ✅ Related emails grouped together
  - ✅ Conversation view implemented

**Status:** _____ (Pass/Fail) - **+3 points**

---

### Polished UI / Dark Mode (+2)

- [ ] **Professional Design**
  - ✅ Clean, modern interface
  - ✅ shadcn/ui components used
  - ✅ Consistent styling
  - ✅ Responsive design (works on mobile)

- [ ] **Dark Mode**
  - ✅ Dark mode available
  - ✅ Toggle works
  - ✅ All components support dark mode

**Status:** _____ (Pass/Fail) - **+2 points**

---

### Tests (+3)

- [ ] **Test Suite**
  - Run: `npm test`
  - ✅ All tests pass
  - ✅ Tests cover main functionality
  - ✅ No errors

**Status:** _____ (Pass/Fail) - **+3 points**

---

### Deployed Live Demo (+2)

- [ ] **Production Deployment**
  - ✅ Deployed to Vercel/Netlify/other
  - ✅ Live URL accessible
  - ✅ All features work in production
  - ✅ OAuth works in production

**Live URL:** _____________________

**Status:** _____ (Pass/Fail) - **+2 points**

---

## 🎯 Critical "Show Me" Tests

These demonstrate the core requirement: **AI controls the UI**

### Test A: Visible Form Filling
1. Open AI assistant
2. Say: `"Send email to demo@example.com subject Quick Test body Testing the AI"`
3. **Watch the screen**
   - ✅ Compose view transitions into view
   - ✅ Fields fill one by one (or all at once but visibly)
   - ✅ You can SEE it happening
   - ✅ Not just a text response

### Test B: UI Updates from Search
1. Say: `"Show me emails from the last 10 days"`
2. **Watch the inbox**
   - ✅ Main email list updates
   - ✅ Filter badge appears
   - ✅ Date inputs populate
   - ✅ Email count changes

### Test C: Navigation via AI
1. Say: `"Open the latest email"`
2. **Watch the screen**
   - ✅ View changes from inbox to detail
   - ✅ Specific email opens
   - ✅ Full content displays

### Test D: Context Awareness
1. Open any email
2. Say: `"Reply to this"`
3. **Watch the screen**
   - ✅ Compose opens with correct recipient
   - ✅ Subject pre-filled
   - ✅ AI knew which email was open

---

## 📊 Score Calculation

### Core Requirements (100 points)
- Mail Integration: _____ / 20
- Inbox/Sent Views: _____ / 15
- Compose UI: _____ / 10
- AI Composes: _____ / 20
- AI Search/Filter: _____ / 15
- Context-Aware: _____ / 10
- Real-Time Sync: _____ / 10

**Core Total:** _____ / 100

### Bonus Features (25 points)
- Reply/Forward: _____ / 5
- Confirmation: _____ / 5
- Rich UI: _____ / 5
- Threading: _____ / 3
- Polished/Dark: _____ / 2
- Tests: _____ / 3
- Deployed: _____ / 2

**Bonus Total:** _____ / 25

---

## 🎯 **FINAL SCORE:** _____ / 125

**Target:** 100+ (exceeds requirements)

---

## 🐛 Issues Found

List any bugs or issues discovered during testing:

1. 
2. 
3. 

---

## ✅ Pre-Submission Checklist

Before submitting to Processity.AI:

- [ ] All core features tested and working
- [ ] README.md complete with:
  - [ ] Setup instructions
  - [ ] Architecture decisions
  - [ ] Screenshots/video demo
  - [ ] Improvement ideas
- [ ] Repository is private
- [ ] Collaborators added (giri-mt, adarsh-processity)
- [ ] Clean commit history
- [ ] No sensitive data in repo
- [ ] Build succeeds: `npm run build`
- [ ] Tests pass: `npm test`

---

## 📝 Notes

Add any observations or notes during testing:

---

**Tester:** _____________________  
**Date:** _____________________  
**Duration:** _____________________ 

**Overall Assessment:** _____ (Excellent / Good / Needs Work)
