const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Store shared data
let sharedData = {
    products: [],
    orders: [],
    lastUpdate: Date.now()
};

// Serve static files
app.use(express.static(path.join(__dirname)));

// Middleware to parse JSON
app.use(express.json());

// API endpoints for data synchronization
app.get('/api/data', (req, res) => {
    res.json(sharedData);
});

app.post('/api/update-products', (req, res) => {
    sharedData.products = req.body.products;
    sharedData.lastUpdate = Date.now();
    
    // Broadcast to all connected clients
    io.emit('dataUpdate', {
        type: 'products',
        data: sharedData.products,
        timestamp: sharedData.lastUpdate
    });
    
    res.json({ success: true, message: 'Products updated and broadcasted' });
});

app.post('/api/update-orders', (req, res) => {
    sharedData.orders = req.body.orders;
    sharedData.lastUpdate = Date.now();
    
    // Broadcast to all connected clients
    io.emit('dataUpdate', {
        type: 'orders',
        data: sharedData.orders,
        timestamp: sharedData.lastUpdate
    });
    
    res.json({ success: true, message: 'Orders updated and broadcasted' });
});

// Socket.IO connection handling
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // Send current data to new client
    socket.emit('initialData', sharedData);

    // Listen for admin changes
    socket.on('adminDataChange', (data) => {
        console.log('Admin made changes:', data.type);
        
        if (data.type === 'products') {
            sharedData.products = data.data;
        } else if (data.type === 'orders') {
            sharedData.orders = data.data;
        }
        
        sharedData.lastUpdate = Date.now();
        
        // Broadcast to all connected clients except the sender
        socket.broadcast.emit('dataUpdate', {
            type: data.type,
            data: data.data,
            timestamp: sharedData.lastUpdate
        });
        
        console.log(`Broadcasted ${data.type} update to ${io.engine.clientsCount - 1} clients`);
    });

    // Handle client requesting data refresh
    socket.on('requestDataRefresh', (dataType) => {
        if (dataType === 'products') {
            socket.emit('dataUpdate', {
                type: 'products',
                data: sharedData.products,
                timestamp: sharedData.lastUpdate
            });
        } else if (dataType === 'orders') {
            socket.emit('dataUpdate', {
                type: 'orders',
                data: sharedData.orders,
                timestamp: sharedData.lastUpdate
            });
        }
    });

    // Handle new order from main website
    socket.on('newOrder', (orderData) => {
        console.log('New order received:', orderData.orderId);
        sharedData.orders.unshift(orderData);
        sharedData.lastUpdate = Date.now();
        
        // Broadcast new order to admin
        socket.broadcast.emit('newOrderReceived', orderData);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        connectedClients: io.engine.clientsCount,
        lastUpdate: sharedData.lastUpdate,
        dataCounts: {
            products: sharedData.products.length,
            orders: sharedData.orders.length
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Real-time synchronization enabled');
    console.log('Available endpoints:');
    console.log('  - GET /api/data - Get all shared data');
    console.log('  - POST /api/update-products - Update products');
    console.log('  - POST /api/update-orders - Update orders');
    console.log('  - GET /health - Server health check');
}); 