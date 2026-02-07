# 🔧 DeliveryAI - Troubleshooting & Fixes Guide

## 🚨 Common Issues & Solutions

---

## Issue 1: "npm start" fails or app doesn't load

### ❌ Problem
```
Error: ENOENT: no such file or directory...
or
Something is already running on port 3000
```

### ✅ Solution

**Step 1: Clean Install**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

**Step 2: Kill Port 3000**
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Then try again
npm start
```

**Step 3: Clear Cache**
```bash
npm cache clean --force
rm -rf node_modules
npm install
npm start
```

---

## Issue 2: "Cannot GET /" or blank white page

### ❌ Problem
- Page loads but shows nothing
- Console shows errors
- App seems to be running

### ✅ Solution

**Step 1: Check index.html**
Verify you're using the corrected version with proper styling.

**Step 2: Check App.jsx imports**
```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// Make sure all imports exist
```

**Step 3: Check browser console (F12)**
- Look for red error messages
- Check Network tab for failed requests
- Check if api calls are failing

**Step 4: Restart everything**
```bash
# Kill both servers
# Terminal 1: Ctrl+C
# Terminal 2: Ctrl+C

# Restart Backend
cd FINAL_BACKEND
npm run dev

# Restart Frontend (new terminal)
cd frontend
npm start
```

---

## Issue 3: "Module not found" errors

### ❌ Problem
```
Module not found: Can't resolve './pages/Home.jsx'
Error: 'useState' is not exported from 'react'
```

### ✅ Solution

**Missing Files:**
```bash
# Make sure all files exist in frontend/src/
ls -la src/pages/
ls -la src/components/
ls -la src/store/
ls -la src/services/
```

**Reinstall Dependencies:**
```bash
cd frontend
npm install
# Wait for it to complete (may take 2-3 minutes)
npm start
```

**Check Node Version:**
```bash
node --version  # Should be v14+ 
npm --version   # Should be v6+
```

---

## Issue 4: Backend API not connecting

### ❌ Problem
```
GET http://localhost:5000/api/... 404 or Connection refused
POST /api/auth/login failed
```

### ✅ Solution

**Step 1: Check Backend Running**
```bash
# In backend terminal, should see:
# Server running on port 5000
# MongoDB connected

# If not, check:
cd FINAL_BACKEND
npm install
npm run dev
```

**Step 2: Check .env File**
```bash
# frontend/.env should have:
REACT_APP_API_URL=http://localhost:5000/api

# FINAL_BACKEND/.env should have:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/delivery-ai-platform
JWT_SECRET=your_secret
OPENAI_API_KEY=your_key
```

**Step 3: Test Backend Directly**
```bash
# Open browser and visit:
http://localhost:5000/api/restaurants

# Should see JSON response or error message
# If connection refused, backend isn't running
```

**Step 4: Check CORS**
```bash
# Error in console like:
# "Access to XMLHttpRequest blocked by CORS policy"

# Solution: Backend already has CORS enabled
# But verify in server.js:
const cors = require('cors');
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000'
}));
```

---

## Issue 5: MongoDB connection error

### ❌ Problem
```
MongoError: connect ECONNREFUSED 127.0.0.1:27017
Error: Invalid connection string
```

### ✅ Solution

**Option A: Use Local MongoDB**
```bash
# macOS with Homebrew
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo apt-get install mongodb
sudo systemctl start mongodb

# Windows
# Download from: https://www.mongodb.com/try/download/community
# Then: "mongod" in terminal
```

**Option B: Use MongoDB Atlas (Cloud)**
```
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Copy connection string
5. Update .env:
   MONGODB_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/delivery-ai-platform
6. Restart backend
```

**Test MongoDB:**
```bash
# If using local
mongo

# If using Atlas
# Connection string should be in .env
```

---

## Issue 6: OpenAI API errors

### ❌ Problem
```
Error: API key not configured
Error: Invalid API key
Error: Rate limit exceeded
```

### ✅ Solution

**Step 1: Get API Key**
```
1. Go to https://platform.openai.com/api-keys
2. Login/create account
3. Create new secret key
4. Copy the key
```

**Step 2: Add to .env**
```bash
# FINAL_BACKEND/.env
OPENAI_API_KEY=sk-xxxxxxxxxxxxx

# Restart backend: npm run dev
```

**Step 3: Check API Key**
```bash
# Make sure key starts with "sk-"
# Make sure account has credits/billing
# Make sure key hasn't expired
```

**Step 4: Test AI Feature**
```
1. Login to app
2. Go to AI Assistant
3. Try "Symptom Analysis"
4. Check terminal for errors
```

---

## Issue 7: Login/Authentication not working

### ❌ Problem
```
Cannot read property 'token' of undefined
Login returns 401 Unauthorized
Token not stored in localStorage
```

### ✅ Solution

**Step 1: Check Demo Credentials**
```
Email: demo@example.com
Password: password123

If registration fails, create new account first
```

**Step 2: Check localStorage**
```javascript
// In browser console (F12):
localStorage.getItem('auth')
// Should return JWT token if logged in
```

**Step 3: Check authStore**
```javascript
// In browser console:
import useAuthStore from './store/authStore';
useAuthStore.getState()
// Should show user and token
```

**Step 4: Clear Storage**
```javascript
// In browser console:
localStorage.clear()
sessionStorage.clear()

// Then try login again
```

---

## Issue 8: Styles not loading (no CSS)

### ❌ Problem
```
App has no styling
Buttons have no colors
Page is plain white
```

### ✅ Solution

**Step 1: Check Tailwind Installation**
```bash
cd frontend
npm install tailwindcss autoprefixer postcss
npm start
```

**Step 2: Check index.css**
```bash
# Make sure src/index.css exists and has:
@import 'tailwindcss/base';
@import 'tailwindcss/components';
@import 'tailwindcss/utilities';
```

**Step 3: Check tailwind.config.js**
```bash
# Should exist in root and have content paths
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  // ...
}
```

**Step 4: Rebuild**
```bash
npm run build
# Or for development:
npm start
```

---

## Issue 9: Can't find pages or components

### ❌ Problem
```
Cannot find module './pages/Home'
Failed to compile
```

### ✅ Solution

**Check File Structure:**
```bash
# Frontend structure should be:
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── RestaurantCard.jsx
│   │   ├── PharmacyCard.jsx
│   │   └── ShopCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Restaurants.jsx
│   │   ├── Pharmacies.jsx
│   │   ├── Shops.jsx
│   │   ├── AIAssistant.jsx
│   │   ├── Profile.jsx
│   │   └── Cart.jsx
│   ├── services/
│   │   └── api.js
│   ├── store/
│   │   ├── authStore.js
│   │   └── cartStore.js
│   ├── App.jsx
│   ├── index.jsx
│   └── index.css
```

If missing, create them using the code provided in the documentation.

---

## Issue 10: "localhost:3000 refused to connect"

### ❌ Problem
```
This site can't be reached
Connection refused
```

### ✅ Solution

**Step 1: Check if npm start ran**
```
Terminal should show:
Compiled successfully!
On Your Network: http://192.168.x.x:3000

If not showing, it didn't start
```

**Step 2: Start it again**
```bash
cd frontend
npm start
# Wait 5-10 seconds for compilation
# Then visit http://localhost:3000
```

**Step 3: Check terminal for errors**
```
Look for red error messages
Look for "Failed to compile"
Fix the error, save, and it will auto-reload
```

---

## 🚀 Quick Fix: Start Fresh

If everything is broken, try this:

```bash
# Kill all processes
# Terminal 1: Ctrl+C
# Terminal 2: Ctrl+C

# Clean everything
cd FINAL_BACKEND
rm -rf node_modules package-lock.json
npm cache clean --force

cd ../frontend
rm -rf node_modules package-lock.json
npm cache clean --force

# Reinstall
cd FINAL_BACKEND
npm install
npm run dev

# New terminal
cd frontend
npm install
npm start

# Visit http://localhost:3000
```

---

## 📋 Verification Checklist

- [ ] Both servers running (port 5000 & 3000)
- [ ] Frontend loads on http://localhost:3000
- [ ] No red errors in browser console
- [ ] Can login with demo@example.com
- [ ] Can see restaurants/pharmacies/shops
- [ ] Search and filter work
- [ ] Can add items to cart
- [ ] Cart persists after refresh
- [ ] Responsive on mobile
- [ ] AI features work when logged in

---

## 🆘 If All Else Fails

1. Read the error message carefully
2. Check browser console (F12)
3. Check backend terminal
4. Check QUICK_START.md
5. Check README_COMPLETE.md
6. Try restarting both servers
7. Try fresh npm install

---

## 📞 Still Need Help?

Check these files:
- **QUICK_START.md** - Setup issues
- **README_COMPLETE.md** - General help
- **SITE_MAP.md** - Navigation issues
- **FRONTEND_README.md** - Frontend setup

---

**Most common fix: Restart both servers!** 🚀

Just press Ctrl+C in both terminals and run `npm run dev` and `npm start` again.
