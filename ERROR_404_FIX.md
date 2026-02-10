# 🔧 ERROR FIX: 404 Not Found

## 🚨 The Error You're Seeing

```
GET http://localhost:3000/ 404 (Not Found)
GET http://localhost:3000/_next/static/chunks/main-app.js net::ERR_ABORTED 404 (Not Found)
```

## 🎯 What This Means

**404 Not Found** means the Next.js server is either:
1. ❌ Not running properly
2. ❌ Running but not serving files correctly
3. ❌ The build is corrupted or incomplete
4. ❌ Port conflict with another process

## ✅ QUICK FIX (Try This First)

### Step 1: Stop All Running Processes

```bash
# Kill any process on port 3000
kill -9 $(lsof -ti:3000)

# Or if that doesn't work:
pkill -9 node
```

### Step 2: Clean Build

```bash
# Remove old build
rm -rf .next

# Clear node modules cache (optional but recommended)
rm -rf node_modules/.cache
```

### Step 3: Restart Dev Server

```bash
npm run dev
```

**Wait for this message:**
```
✓ Ready in 2-3s
○ Local: http://localhost:3000
```

### Step 4: Test

Open: http://localhost:3000

---

## 🔍 WHY THIS HAPPENS

### Reason 1: Missing Environment Variables

**Symptom:** App starts but shows 404

**Check your .env file:**
```bash
cat .env
```

Should have REAL credentials, not:
- ❌ `your-google-client-id-here`
- ❌ `your-openai-api-key-here`

**Fix:** Follow [CREDENTIALS_SETUP.md](CREDENTIALS_SETUP.md)

### Reason 2: Incomplete Build

**Symptom:** `_next/static/chunks/...` files missing

**Fix:**
```bash
# Clean rebuild
rm -rf .next
npm run dev
```

### Reason 3: Port Already in Use

**Symptom:** Terminal shows port 3000 error

**Fix:**
```bash
# Kill process on port 3000
kill -9 $(lsof -ti:3000)

# Then restart
npm run dev
```

### Reason 4: Corrupted node_modules

**Symptom:** Module not found errors

**Fix:**
```bash
# Remove and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

## 🛠️ COMPLETE TROUBLESHOOTING STEPS

### Step 1: Check if Dev Server is Running

```bash
# Check what's on port 3000
lsof -i:3000
```

**Expected output:**
```
COMMAND   PID   USER
node    12345  rajman
```

If nothing shows → Server not running

**Fix:**
```bash
npm run dev
```

### Step 2: Check .env File Exists

```bash
ls -la .env
```

**If missing:**
```bash
cp .env.example .env
# Then edit with real credentials
```

### Step 3: Verify Dependencies Installed

```bash
# Check node_modules exists
ls -d node_modules

# If missing, install:
npm install
```

### Step 4: Check Next.js Build

```bash
# Should show build files
ls -la .next/
```

**If missing or empty:**
```bash
rm -rf .next
npm run dev
```

### Step 5: Check Console for Errors

**In terminal running `npm run dev`, look for:**

**✅ Good:**
```
✓ Ready in 2.3s
○ Local: http://localhost:3000
```

**❌ Bad:**
```
Error: Cannot find module '@radix-ui/react-alert-dialog'
```

**Fix module errors:**
```bash
npm install
```

### Step 6: Check Browser Console

**Open browser console (F12):**

**If you see:**
```
Failed to load resource: net::ERR_CONNECTION_REFUSED
```

→ Server not running

**Fix:**
```bash
npm run dev
```

---

## 🚀 NUCLEAR OPTION (If Nothing Works)

```bash
# Kill all node processes
pkill -9 node

# Clean everything
rm -rf .next
rm -rf node_modules
rm -rf package-lock.json

# Fresh install
npm install

# Install missing dependencies (from your enhancements)
npm install @radix-ui/react-alert-dialog@^1.0.5

# Start fresh
npm run dev
```

**Wait 30-60 seconds for:**
```
✓ Ready in X.Xs
○ Local: http://localhost:3000
```

Then open: http://localhost:3000

---

## 📋 CHECKLIST BEFORE STARTING

- [ ] `.env` file exists with REAL credentials
- [ ] No placeholder text in `.env`
- [ ] `npm install` completed successfully
- [ ] Port 3000 is free
- [ ] No other Next.js apps running
- [ ] Terminal shows "Ready in X.Xs"

---

## 🔍 COMMON ERROR PATTERNS

### Error: "EADDRINUSE: address already in use"

**Meaning:** Port 3000 is already taken

**Fix:**
```bash
kill -9 $(lsof -ti:3000)
npm run dev
```

### Error: "Cannot find module"

**Meaning:** Missing npm package

**Fix:**
```bash
npm install
```

### Error: "Invalid credentials"

**Meaning:** .env has placeholder values

**Fix:** Add real credentials - see [CREDENTIALS_SETUP.md](CREDENTIALS_SETUP.md)

### Error: "Failed to compile"

**Meaning:** TypeScript or syntax error

**Fix:**
```bash
# Check errors
npm run type-check

# See what's wrong
npm run lint
```

---

## 🎯 STEP-BY-STEP RECOVERY

### Current State Check

```bash
cd "/Users/rajman/rajman_code/AI-POWERED MAIL WEB APPLICATION - COMPLETE"

# 1. Check if server running
lsof -i:3000

# 2. Check .env exists
cat .env

# 3. Check dependencies
ls node_modules | wc -l
# Should show ~1300+ folders
```

### Recovery Procedure

```bash
# 1. Stop everything
kill -9 $(lsof -ti:3000)

# 2. Clean build
rm -rf .next

# 3. Verify .env
cat .env
# Should NOT see "your-google-client-id-here"

# 4. Install dependencies (if needed)
npm install

# 5. Start server
npm run dev
```

### Verify Success

**Terminal should show:**
```
✓ Ready in 2.3s
○ Local: http://localhost:3000
```

**Browser at http://localhost:3000 should show:**
- Sign in page
- OR
- Your inbox (if already signed in)

**NOT:**
- 404 page
- Blank page
- "Cannot connect" error

---

## 💡 PREVENTION

### Always Start Dev Server Properly

```bash
# GOOD
npm run dev

# BAD (don't use these)
node server.js
npm start (this is for production)
```

### Keep .env Updated

```bash
# Check credentials are real
cat .env | grep "your-"
# Should return NOTHING
```

### Clean Builds Regularly

```bash
# Before important work
rm -rf .next
npm run dev
```

---

## 🆘 STILL NOT WORKING?

### Check These

1. **Node version:**
```bash
node --version
# Should be v18+
```

2. **npm version:**
```bash
npm --version
# Should be 9+
```

3. **Disk space:**
```bash
df -h .
# Make sure you have space
```

4. **Permissions:**
```bash
ls -la .next
# Should be owned by you
```

### Last Resort

```bash
# Complete reset
cd ..
rm -rf "AI-POWERED MAIL WEB APPLICATION - COMPLETE"

# Re-clone or restore from backup
# Then:
cd "AI-POWERED MAIL WEB APPLICATION - COMPLETE"
npm install
# Configure .env
npm run dev
```

---

## 📞 Quick Commands Reference

```bash
# Stop server
kill -9 $(lsof -ti:3000)

# Clean build
rm -rf .next

# Fresh install
rm -rf node_modules && npm install

# Check server running
lsof -i:3000

# View server logs
npm run dev

# Check .env
cat .env

# Type check
npm run type-check

# Lint check
npm run lint
```

---

## ✅ SUCCESS CRITERIA

Your app is working when:

1. **Terminal shows:**
   ```
   ✓ Ready in 2.3s
   ○ Local: http://localhost:3000
   ```

2. **Browser shows:**
   - Sign in page with Google button
   - OR your inbox with emails

3. **Console shows:**
   - No red errors
   - No 404 messages
   - No connection refused errors

**Then you're good to go!** 🎉

---

## 🎯 MOST LIKELY FIX FOR YOUR ERROR

Based on the error `404 on /_next/static/chunks/`, try this:

```bash
# 1. Stop server
kill -9 $(lsof -ti:3000)

# 2. Clean build
rm -rf .next

# 3. Restart
npm run dev

# 4. Wait for "Ready in X.Xs"

# 5. Refresh browser
```

This fixes 90% of 404 errors! ✨
