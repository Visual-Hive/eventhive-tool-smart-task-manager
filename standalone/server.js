/**
 * Smart Task Manager — Standalone Server
 * Serves tool.html with persistent storage via a simple JSON file backend.
 * Run: node server.js
 */
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;
const DATA_FILE = path.join(__dirname, 'data', 'db.json');

app.use(express.json({ limit: '10mb' }));

// Serve tool.html
app.get('/', (req, res) => {
    const toolHtml = fs.readFileSync(path.join(__dirname, '..', 'tool.html'), 'utf-8');
    const config = JSON.stringify({
        __hosted: false,
        __standalone: true,
        __apiBase: '/api'
    });
    const injected = toolHtml.replace('EVENTHIVE_CONFIG = {}', `EVENTHIVE_CONFIG = ${config}`);
    res.setHeader('Content-Type', 'text/html');
    res.send(injected);
});

// API: get state
app.get('/api/state', (req, res) => {
    if (!fs.existsSync(DATA_FILE)) return res.json({});
    res.json(JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')));
});

// API: save state
app.post('/api/state', (req, res) => {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(req.body, null, 2));
    res.json({ ok: true });
});

app.listen(PORT, () => {
    console.log(`Smart Task Manager running at http://localhost:${PORT}`);
});
