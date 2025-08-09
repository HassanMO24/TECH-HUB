# Quick Start Guide - Real-Time TechHub

Get your real-time synchronization system running in 3 simple steps!

## 🚀 Quick Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

### Step 3: Test the System
```bash
npm test
```

## 🌐 Access Your Website

- **Main Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin.html

## ✅ What You'll See

When the server starts, you'll see:
```
Server running on http://localhost:3000
Real-time synchronization enabled
Available endpoints:
  - GET /api/data - Get all shared data
  - POST /api/update-products - Update products
  - POST /api/update-orders - Update orders
  - GET /health - Server health check
```

## 🧪 Test the Real-Time Features

1. **Open multiple browser tabs** with the main website
2. **Open the admin panel** in another tab
3. **Add/edit/delete products** in the admin panel
4. **Watch changes appear instantly** in all main website tabs
5. **Place orders** on the main website
6. **See orders appear instantly** in the admin panel

## 🔧 Troubleshooting

**Server won't start?**
- Make sure Node.js is installed
- Check if port 3000 is available
- Run `npm install` first

**Changes not appearing?**
- Make sure you're using http://localhost:3000 (not file://)
- Check browser console for errors
- Verify server is running

**Need help?**
- Check the full setup guide: `REALTIME_SETUP.md`
- Run the test script: `npm test`
- Check server health: http://localhost:3000/health

## 🎉 You're Ready!

Your real-time system is now working! All changes made on the admin page will be instantly visible to all users across all devices. 