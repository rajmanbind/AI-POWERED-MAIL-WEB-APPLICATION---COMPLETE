# 🧪 Testing Guide

This document helps you verify all features are working correctly before submission.

## Pre-Testing Checklist

- [ ] Application running at http://localhost:3000
- [ ] Signed in with Gmail account
- [ ] Can see your inbox with emails
- [ ] AI assistant sidebar visible on right side

## Feature Testing Matrix

### ✅ Core Features (100 points)

#### 1. Mail Integration (20 points)

**Test:** Can fetch real emails from Gmail

Steps:
1. Open the application
2. Sign in with Gmail
3. Check inbox loads with your actual emails

Expected:
- ✅ Real emails from your Gmail appear
- ✅ Sender names and email addresses visible
- ✅ Subject lines showing correctly
- ✅ Date stamps showing

**Status:** ⬜ Pass / ⬜ Fail

---

#### 2. Inbox and Sent Views (15 points)

**Test 2a:** Inbox view displays emails

Steps:
1. Click "Inbox" in sidebar (should be selected by default)
2. Verify emails are listed

Expected:
- ✅ List of received emails
- ✅ Unread emails highlighted in blue
- ✅ Preview text visible
- ✅ Sender, subject, date all showing

**Test 2b:** Sent view displays sent emails

Steps:
1. Click "Sent" in sidebar
2. Wait for emails to load

Expected:
- ✅ List of sent emails appears
- ✅ Shows who you sent emails to
- ✅ Subject and date visible

**Status:** ⬜ Pass / ⬜ Fail

---

#### 3. Compose and Send via UI (10 points)

**Test:** Manual email composition and sending

Steps:
1. Click "Compose" button in sidebar
2. Fill in:
   - To: your.email@gmail.com (send to yourself)
   - Subject: "Test Email from AI Mail App"
   - Body: "This is a test email sent manually"
3. Click "Send" button
4. Check your Gmail inbox (may take 1-2 minutes)

Expected:
- ✅ Compose form opens
- ✅ All fields editable
- ✅ Send button works
- ✅ Email arrives in Gmail
- ✅ Success toast appears

**Status:** ⬜ Pass / ⬜ Fail

---

#### 4. AI Composes Email via Natural Language (20 points) ⭐ CRITICAL

**Test 4a:** AI fills compose form

Steps:
1. In AI assistant, type:
   ```
   Compose an email to test@example.com with subject "AI Test" and body "This email was composed by AI"
   ```
2. Watch what happens

Expected:
- ✅ Compose view opens automatically
- ✅ "To" field fills with "test@example.com"
- ✅ "Subject" field fills with "AI Test"
- ✅ "Body" field fills with the message
- ✅ **You can SEE it filling in real-time** (not just appearing)
- ✅ AI responds confirming what it did

**Test 4b:** AI with CC field

Steps:
1. Type in AI:
   ```
   Send email to john@example.com, CC sarah@example.com, subject "Meeting", body "Let's meet tomorrow"
   ```

Expected:
- ✅ To field: john@example.com
- ✅ CC field: sarah@example.com
- ✅ Subject and body filled correctly

**Status:** ⬜ Pass / ⬜ Fail

---

#### 5. AI Search/Filter Updates UI (15 points) ⭐ CRITICAL

**Test 5a:** Date range filter

Steps:
1. In AI assistant, type:
   ```
   Show me emails from the last 10 days
   ```

Expected:
- ✅ Inbox view automatically selected
- ✅ Email list updates with filtered results
- ✅ Only shows emails from last 10 days
- ✅ AI confirms how many emails found

**Test 5b:** Sender filter

Steps:
1. Type in AI (replace with actual sender):
   ```
   Show me emails from [sender name]
   ```

Expected:
- ✅ Filters to that sender
- ✅ UI updates immediately
- ✅ Count is correct

**Test 5c:** Unread filter

Steps:
1. Type in AI:
   ```
   Show me only unread emails
   ```

Expected:
- ✅ Only unread emails shown
- ✅ All are highlighted in blue
- ✅ AI confirms count

**Test 5d:** Clear filters

Steps:
1. Type in AI:
   ```
   Clear all filters
   ```

Expected:
- ✅ All emails show again
- ✅ Filter badge disappears

**Status:** ⬜ Pass / ⬜ Fail

---

#### 6. AI Context Awareness (10 points)

**Test 6a:** AI knows current view

Steps:
1. Go to Sent view
2. Ask AI: "What view am I in?"

Expected:
- ✅ AI responds "sent view" or similar

**Test 6b:** AI knows selected email

Steps:
1. Click on any email to open it
2. Ask AI: "What email am I reading?"

Expected:
- ✅ AI mentions the subject or sender
- ✅ Shows context awareness

**Test 6c:** Reply to current email

Steps:
1. Open any email
2. Type in AI:
   ```
   Reply to this email
   ```

Expected:
- ✅ Compose opens
- ✅ To field pre-filled with sender
- ✅ Subject has "Re:" prefix
- ✅ AI knows which email to reply to

**Status:** ⬜ Pass / ⬜ Fail

---

#### 7. Real-time Mail Sync (10 points)

**Test:** Emails sync without refresh

Steps:
1. Leave application open
2. Send yourself an email from another device/tab
3. Wait 30-60 seconds
4. Check if new email appears

Expected:
- ✅ New email appears automatically
- ✅ No manual refresh needed
- ✅ Polling happens every 30 seconds

**Status:** ⬜ Pass / ⬜ Fail

---

### 🎁 Bonus Features (25 points)

#### Bonus 1: Reply/Forward via Assistant (+5 points)

**Test:** Already tested in #6c

Expected:
- ✅ AI can reply with context
- ✅ Pre-fills recipient and subject

**Status:** ⬜ Pass / ⬜ Fail

---

#### Bonus 2: Human-in-the-Loop Confirmation (+5 points)

**Test:** User must click send

Steps:
1. Have AI compose email
2. Verify you must click "Send" button
3. AI doesn't auto-send

Expected:
- ✅ User always confirms send action
- ✅ Can edit before sending
- ✅ Can cancel

**Status:** ⬜ Pass / ⬜ Fail

---

#### Bonus 3: Rich UI in Assistant Panel (+5 points)

**Test:** AI assistant is polished

Expected:
- ✅ CopilotKit sidebar looks good
- ✅ Messages are readable
- ✅ Loading states work
- ✅ Can type and get responses

**Status:** ⬜ Pass / ⬜ Fail

---

#### Bonus 4: Thread/Conversation View (+3 points)

**Test:** Emails group by thread

Expected:
- ✅ threadId in email data
- ✅ Related emails can be identified

**Status:** ⬜ Pass / ⬜ Fail

---

#### Bonus 5: Polished UI / Dark Mode (+2 points)

**Test 5a:** UI is polished

Expected:
- ✅ Clean, professional design
- ✅ Good spacing and typography
- ✅ Icons and colors consistent
- ✅ Responsive layout

**Test 5b:** Dark mode works

Steps:
1. Change system theme to dark
2. Reload application

Expected:
- ✅ Dark theme applies
- ✅ All text readable
- ✅ Colors inverted properly

**Status:** ⬜ Pass / ⬜ Fail

---

## AI Commands to Test

Copy-paste these into the AI assistant:

### Basic Commands

```
Show me my inbox
```

```
Show me sent emails
```

```
Compose a new email
```

### Compose Commands

```
Send an email to john@example.com with subject "Meeting Request" and body "Can we meet tomorrow at 2pm?"
```

```
Compose email to team@company.com with subject "Update" and body "Here's the weekly update"
```

### Search Commands

```
Show me emails from the last 7 days
```

```
Show me emails from the last month
```

```
Find emails from [sender name]
```

```
Show me unread emails from this week
```

```
Show me only unread emails
```

### Navigation Commands

```
Open the latest email
```

```
Open the latest email from [sender]
```

```
Go to sent view
```

```
Go to inbox
```

### Reply Commands

(First open an email, then:)
```
Reply to this email
```

```
Reply to this with "Thanks for the update"
```

### Filter Management

```
Clear all filters
```

```
Show all emails
```

## Error Scenarios to Test

### Test: Invalid email address

Steps:
1. Ask AI: "Send email to notanemail subject test body test"

Expected:
- ✅ Validation error or AI asks for valid email

### Test: Empty fields

Steps:
1. Ask AI: "Compose an email"

Expected:
- ✅ AI asks for more details OR fills empty form

### Test: No emails match filter

Steps:
1. Ask AI: "Show emails from xyz@nonexistent.com"

Expected:
- ✅ Shows "No emails found"
- ✅ AI confirms no matches

## Performance Tests

### Load Time
- [ ] Initial load < 3 seconds
- [ ] Email list loads < 2 seconds
- [ ] AI response < 5 seconds

### Responsiveness
- [ ] UI doesn't freeze when loading
- [ ] Smooth scrolling
- [ ] No lag when typing

## Browser Compatibility

Test in:
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

## Mobile Responsiveness

Test on mobile or resize window to 375px:
- [ ] Sidebar adapts
- [ ] Email list readable
- [ ] Compose form works
- [ ] AI assistant accessible

## Final Checklist Before Submission

### Functionality
- [ ] All core features work (100%)
- [ ] At least 3 bonus features work (15+/25)
- [ ] No critical errors in console
- [ ] AI controls UI visibly (THE KEY FEATURE)

### Code Quality
- [ ] No TypeScript errors (`npm run type-check`)
- [ ] No lint errors (`npm run lint`)
- [ ] Clean console (no warnings)
- [ ] All imports resolve

### Documentation
- [ ] README.md is complete
- [ ] Setup instructions work
- [ ] Architecture explained
- [ ] Trade-offs documented

### Repository
- [ ] Code pushed to GitHub
- [ ] Repo is private
- [ ] Collaborators invited
- [ ] Clean commit history
- [ ] .env not committed

### Demo (Optional but Recommended)
- [ ] Record 2-3 minute video
- [ ] Show AI composing email
- [ ] Show AI searching/filtering
- [ ] Show sending email
- [ ] Add link to README

## Scoring Estimate

Based on your testing:

| Feature | Max Points | Your Score |
|---------|-----------|------------|
| Mail integration | 20 | ___ |
| Inbox/Sent views | 15 | ___ |
| Compose via UI | 10 | ___ |
| **AI compose** | 20 | ___ |
| **AI search/filter** | 15 | ___ |
| AI context aware | 10 | ___ |
| Real-time sync | 10 | ___ |
| **TOTAL CORE** | **100** | **___** |
| Bonus features | 25 | ___ |
| **GRAND TOTAL** | **125** | **___** |

## Common Issues and Fixes

### AI not filling form
- Check OpenAI API key is valid
- Look for errors in console
- Verify CopilotKit actions are registered

### Emails not loading
- Check Gmail API credentials
- Verify OAuth scopes are correct
- Try signing out and back in

### Send email fails
- Check gmail.send scope is enabled
- Verify internet connection
- Check API quota limits

## Success Criteria

**You're ready to submit if:**

✅ AI can compose an email and you SEE the form fill
✅ AI can search/filter and you SEE the inbox update
✅ You can send real emails through Gmail API
✅ Real-time sync works (30s polling)
✅ No critical bugs or errors

## Need to Test Everything Quickly?

Run this test sequence (5 minutes):

1. **Sign in** ✓
2. **Click inbox** - see emails ✓
3. **Click sent** - see sent emails ✓
4. **AI compose**: "Send email to test@example.com subject hi body test" ✓
5. **Watch form fill automatically** ← CRITICAL ✓
6. **AI search**: "Show emails from last 7 days" ✓
7. **Watch inbox filter** ← CRITICAL ✓
8. **Open email** - click any email ✓
9. **AI reply**: "Reply to this" ✓
10. **Manual send** - compose and send one email ✓

If all 10 work → **You're golden!** 🏆

---

**Good luck with testing! 🚀**

Report any issues and we can fix them before submission.
