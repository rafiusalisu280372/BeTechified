require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// 1. BONUS: Custom Request Logger Middleware
// ==========================================
const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} request to ${req.url}`);
    next();
};

app.use(requestLogger);

// ==========================================
// 2. Built-in Middleware (JSON Parsing & Static Files)
// ==========================================
// Enable JSON body parsing for POST requests
app.use(express.json());

// Serve static HTML page at GET /
app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// 3. API Routes
// ==========================================

// Route: POST /user
// Accepts { name, email } and responds with "Hello, [name]!"
// Validates missing fields and returns HTTP 400 Bad Request
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Error Handling: 400 for missing data
    if (!name || !email) {
        return res.status(400).json({
            error: "Bad Request",
            message: "Both 'name' and 'email' are required fields."
        });
    }

    return res.status(200).send(`Hello, ${name}!`);
});

// Route: GET /user/:id
// Responds with "User [id] profile"
app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    return res.status(200).send(`User ${id} profile`);
});

// ==========================================
// 4. Start Server
// ==========================================
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});