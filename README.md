# TechHub - Real-Time E-commerce Platform

A modern e-commerce website with real-time synchronization that allows admin changes to be instantly visible to all users across all devices.

## ✨ Features

### Real-Time Synchronization
- **Instant Updates**: Changes made on admin page appear immediately on main website
- **Cross-Device Sync**: All changes visible on all devices simultaneously
- **Live Order Management**: New orders appear instantly in admin panel
- **Automatic Reconnection**: System reconnects automatically if connection is lost

### E-commerce Features
- **Product Management**: Add, edit, delete products with images/emojis
- **Shopping Cart**: Full cart functionality with quantity management
- **Order Processing**: Complete checkout system with customer details
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Search & Filter**: Advanced product search and filtering
- **Category Management**: Organize products by laptops, phones, accessories

## 🚀 Quick Start

### Option 1: Windows (Recommended)
1. Double-click `setup.bat`
2. Wait for installation to complete
3. Server will start automatically
4. Open http://localhost:3000

### Option 2: Manual Setup
```bash
# Install dependencies
npm install

# Start server
npm start

# Test the system
npm test
```

## 🌐 Access Your Website

- **Main Website**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin.html
- **Server Health**: http://localhost:3000/health

## 📁 File Structure

```
WEB/
├── server.js              # Real-time server with Socket.IO
├── index.html            # Main website
├── admin.html            # Admin dashboard
├── script.js             # Main JavaScript with real-time features
├── styles.css            # Styling
├── package.json          # Dependencies
├── setup.bat             # Windows setup script
├── test-realtime.js      # System test script
├── REALTIME_SETUP.md     # Detailed setup guide
├── QUICK_START.md        # Quick start guide
└── README.md             # This file
```

## 🔧 How Real-Time Works

### Admin Actions → Main Website
1. Admin adds/edits/deletes product
2. Change saved to localStorage
3. Change sent to server via Socket.IO
4. Server broadcasts to all connected main websites
5. All users see changes instantly

### Main Website → Admin
1. User places order
2. Order saved to localStorage
3. Order sent to server via Socket.IO
4. Admin dashboard receives order immediately
5. Order appears in admin panel in real-time

## 🧪 Testing the System

### Manual Testing
1. Open multiple browser tabs with main website
2. Open admin panel in another tab
3. Make changes in admin panel
4. Watch changes appear instantly in all tabs

### Automated Testing
```bash
npm test
```

This will test:
- Server connection
- Real-time updates
- API endpoints
- Health monitoring

## 📊 Server Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Main website |
| `/admin.html` | GET | Admin dashboard |
| `/api/data` | GET | Get all shared data |
| `/api/update-products` | POST | Update products |
| `/api/update-orders` | POST | Update orders |
| `/health` | GET | Server health check |

## 🔍 Monitoring

### Server Health
Visit http://localhost:3000/health to see:
- Server status
- Connected clients count
- Last update timestamp
- Data counts (products/orders)

### Browser Console
Check browser console for:
- Connection status
- Real-time update notifications
- Error messages

## 🛠️ Troubleshooting

### Common Issues

**Server won't start**
- Install Node.js from https://nodejs.org/
- Run `npm install` to install dependencies
- Check if port 3000 is available

**Changes not appearing**
- Use http://localhost:3000 (not file://)
- Check browser console for errors
- Verify server is running

**Connection issues**
- Check firewall settings
- Ensure port 3000 is not blocked
- Restart server with `node server.js`

### Getting Help
1. Check browser console for error messages
2. Run `npm test` to verify system
3. Check server health at http://localhost:3000/health
4. Review `REALTIME_SETUP.md` for detailed guide

## 🔒 Security Notes

- This setup is for development/testing
- For production, consider:
  - Adding admin authentication
  - Implementing rate limiting
  - Using HTTPS
  - Setting up proper CORS

## 📈 Performance

The real-time system is optimized for:
- Low latency updates (< 100ms)
- Automatic reconnection
- Fallback to cached data
- Efficient data synchronization

## 🎯 Use Cases

Perfect for:
- Small to medium e-commerce sites
- Real-time inventory management
- Live order tracking
- Multi-device synchronization
- Demo and testing environments

## 📞 Support

If you need help:
1. Check the troubleshooting section above
2. Review the detailed setup guide in `REALTIME_SETUP.md`
3. Run the test script with `npm test`
4. Check server health at http://localhost:3000/health

## 🎉 Success!

Once everything is working, you'll have:
- ✅ Real-time product updates
- ✅ Live order synchronization
- ✅ Cross-device compatibility
- ✅ Automatic reconnection
- ✅ Professional e-commerce platform

Your TechHub website is now ready for real-time operation! 