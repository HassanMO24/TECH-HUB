# Real-Time Synchronization Setup Guide

This guide explains how to set up and use the real-time synchronization system for your TechHub website.

## Overview

The real-time system ensures that all changes made on the admin page (adding, editing, or deleting products/orders) are immediately reflected on the main website and visible to all users across all devices in real-time.

## Features

- **Real-time product updates**: Changes to products on admin page instantly appear on main website
- **Real-time order synchronization**: New orders from main website instantly appear on admin page
- **Cross-device synchronization**: All changes are visible on all devices simultaneously
- **Automatic reconnection**: System automatically reconnects if connection is lost
- **Fallback to local data**: Works offline using cached data when server is unavailable

## Setup Instructions

### 1. Install Dependencies

Make sure you have Node.js installed, then install the required packages:

```bash
npm install express socket.io
```

### 2. Start the Server

Run the server to enable real-time synchronization:

```bash
node server.js
```

The server will start on `http://localhost:3000` and you'll see:
```
Server running on http://localhost:3000
Real-time synchronization enabled
Available endpoints:
  - GET /api/data - Get all shared data
  - POST /api/update-products - Update products
  - POST /api/update-orders - Update orders
  - GET /health - Server health check
```

### 3. Access Your Website

- **Main Website**: `http://localhost:3000`
- **Admin Dashboard**: `http://localhost:3000/admin.html`

## How It Works

### For Admin Users

1. **Adding Products**: When you add a product on the admin page, it's immediately:
   - Saved to localStorage
   - Sent to the server
   - Broadcasted to all connected main website users
   - Visible on all devices instantly

2. **Editing Products**: When you edit a product:
   - Changes are saved locally
   - Updates are sent to server
   - All connected users see the changes immediately

3. **Deleting Products**: When you delete a product:
   - Product is removed from local storage
   - Deletion is sent to server
   - Product disappears from all connected main websites

4. **Managing Orders**: Order status changes are synchronized across all devices

### For Main Website Users

1. **Viewing Products**: Products are loaded from the server and updated in real-time
2. **Placing Orders**: When a user places an order:
   - Order is saved locally
   - Order is sent to server
   - Admin dashboard receives the order immediately
   - Order appears in admin panel in real-time

## Technical Details

### Server Endpoints

- `GET /api/data` - Get all shared data (products and orders)
- `POST /api/update-products` - Update products via API
- `POST /api/update-orders` - Update orders via API
- `GET /health` - Check server status and connected clients

### Socket.IO Events

**From Admin to Server:**
- `adminDataChange` - Notify server of admin changes

**From Main Website to Server:**
- `newOrder` - Send new order to server
- `requestDataRefresh` - Request fresh data from server

**From Server to Clients:**
- `initialData` - Send initial data to new connections
- `dataUpdate` - Broadcast data updates to all clients
- `newOrderReceived` - Notify admin of new orders

### Data Flow

1. **Admin makes changes** → Local storage updated → Server notified → All clients updated
2. **User places order** → Local storage updated → Server notified → Admin dashboard updated
3. **New client connects** → Server sends current data → Client displays data
4. **Connection lost** → Client uses cached data → Automatic reconnection when available

## Troubleshooting

### Connection Issues

If you see "Connection lost" messages:

1. **Check if server is running**: Make sure `node server.js` is running
2. **Check port availability**: Ensure port 3000 is not used by another application
3. **Check firewall settings**: Ensure port 3000 is not blocked
4. **Restart server**: Stop the server (Ctrl+C) and restart it

### Data Not Syncing

If changes aren't appearing across devices:

1. **Check browser console**: Look for error messages
2. **Verify server status**: Visit `http://localhost:3000/health`
3. **Check network**: Ensure all devices are on the same network
4. **Refresh pages**: Try refreshing both admin and main website

### Performance Issues

If the system feels slow:

1. **Check server logs**: Look for high client counts or errors
2. **Monitor network**: Ensure stable internet connection
3. **Clear browser cache**: Clear localStorage if needed
4. **Restart server**: Sometimes helps with memory issues

## Advanced Configuration

### Custom Port

To use a different port, modify `server.js`:

```javascript
const PORT = process.env.PORT || 3001; // Change 3000 to your preferred port
```

Then update the client connections in `script.js` and `admin.html`:

```javascript
socket = io('http://localhost:3001'); // Update port number
```

### Production Deployment

For production deployment:

1. **Use environment variables** for configuration
2. **Set up proper CORS** for your domain
3. **Use HTTPS** for secure connections
4. **Set up monitoring** for server health
5. **Configure logging** for debugging

### Scaling

For high-traffic scenarios:

1. **Use Redis** for session storage
2. **Implement load balancing**
3. **Use multiple server instances**
4. **Set up database persistence**

## Monitoring

### Server Health

Check server status at: `http://localhost:3000/health`

Response includes:
- Server status
- Number of connected clients
- Last update timestamp
- Data counts (products and orders)

### Client Status

Check browser console for:
- Connection status messages
- Real-time update notifications
- Error messages

## Security Considerations

1. **Input validation**: All data is validated before processing
2. **Rate limiting**: Consider implementing rate limiting for high-traffic sites
3. **Authentication**: Consider adding admin authentication for production
4. **Data sanitization**: Ensure all user inputs are properly sanitized

## Support

If you encounter issues:

1. Check the browser console for error messages
2. Verify server is running and accessible
3. Test with different browsers/devices
4. Check network connectivity
5. Review server logs for errors

The real-time system is designed to be robust and handle common issues automatically, but proper setup and monitoring ensure optimal performance. 