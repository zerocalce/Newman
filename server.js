const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 8086;

app.use(bodyParser.json());

// Mock Data
const users = [
    { id: 1, name: "Admin User", email: "admin@example.com", role: "admin" },
    { id: 2, name: "Regular User", email: "user@example.com", role: "user" },
    { id: 3, name: "Manager User", email: "manager@example.com", role: "manager" }
];

const inventoryStats = {
    total_diamonds: 150,
    by_cut: { ideal: 50, premium: 40, good: 60 },
    by_clarity: { vvs1: 30, vs1: 40, si1: 80 },
    by_carat: { "0.5-1.0": 80, "1.0-1.5": 50, "1.5+": 20 }
};

// Middleware for authentication (Mock)
const authenticate = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (authHeader && authHeader.startsWith('Bearer ')) {
        // In a real app, verify the token
        next();
    } else {
        res.status(401).json({ message: "Unauthorized" });
    }
};

// Routes

// POST /v1/auth/login
app.post('/v1/auth/login', (req, res) => {
    const { email, password } = req.body;
    if (email && password) {
        res.json({
            access_token: "mock-access-token-12345",
            refresh_token: "mock-refresh-token-67890",
            expires_in: 3600
        });
    } else {
        res.status(400).json({ message: "Invalid credentials" });
    }
});

// POST /v1/auth/refresh
app.post('/v1/auth/refresh', (req, res) => {
    const { refresh_token } = req.body;
    if (refresh_token) {
        res.json({
            access_token: "mock-new-access-token-54321",
            refresh_token: "mock-new-refresh-token-09876",
            expires_in: 3600
        });
    } else {
        res.status(400).json({ message: "Invalid refresh token" });
    }
});

// GET /v1/users
app.get('/v1/users', authenticate, (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const role = req.query.role;

    let filteredUsers = users;
    if (role) {
        filteredUsers = users.filter(u => u.role === role);
    }

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

    res.json({
        data: paginatedUsers,
        page: page,
        limit: limit,
        total: filteredUsers.length
    });
});

// POST /v1/users
app.post('/v1/users', authenticate, (req, res) => {
    const { name, email, role } = req.body;
    if (name && email && role) {
        const newUser = {
            id: users.length + 1,
            name,
            email,
            role
        };
        users.push(newUser);
        res.status(201).json(newUser);
    } else {
        res.status(400).json({ message: "Missing required fields" });
    }
});

// DELETE /v1/users/:id
app.delete('/v1/users/:id', authenticate, (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        users.splice(index, 1);
        res.status(204).send();
    } else {
        res.status(404).json({ message: "User not found" });
    }
});

// GET /v1/diamonds/inventory
app.get('/v1/diamonds/inventory', authenticate, (req, res) => {
    res.json(inventoryStats);
});

const path = require('path');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.send(`
        <html>
            <head>
                <title>Diamond Admin API Mock Server</title>
                <style>
                    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; }
                    h1 { color: #333; }
                    .card { border: 1px solid #ddd; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
                    .btn { display: inline-block; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px; }
                    .btn:hover { background: #0056b3; }
                    code { background: #f4f4f4; padding: 2px 5px; border-radius: 3px; }
                </style>
            </head>
            <body>
                <h1>💎 Diamond Admin API Mock Server</h1>
                
                <div class="card">
                    <h2>📚 API Documentation</h2>
                    <p>Comprehensive API documentation generated from the Postman collection.</p>
                    <a href="/api-docs.html" class="btn">View API Documentation</a>
                </div>

                <div class="card">
                    <h2>🔌 API Status</h2>
                    <p>Status: <span style="color: green; font-weight: bold;">Running</span></p>
                    <p>Base URL: <code>http://localhost:8086/v1</code></p>
                </div>

                <div class="card">
                    <h2>🛠 Available Endpoints</h2>
                    <ul>
                        <li><strong>POST</strong> /v1/auth/login</li>
                        <li><strong>POST</strong> /v1/auth/refresh</li>
                        <li><strong>GET</strong> /v1/users</li>
                        <li><strong>POST</strong> /v1/users</li>
                        <li><strong>DELETE</strong> /v1/users/:id</li>
                        <li><strong>GET</strong> /v1/diamonds/inventory</li>
                    </ul>
                </div>
            </body>
        </html>
    `);
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Mock API server running at http://localhost:${port}`);
    });
}

module.exports = app;
