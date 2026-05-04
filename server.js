// server.js
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let latest = {};

// ESP8266 POSTs here
app.post('/api/data', (req, res) => {
  latest = { ...req.body, timestamp: Date.now() };
  console.log('Received:', latest);
  res.json({ ok: true });
});

// Website GETs here
app.get('/api/latest', (req, res) => {
  res.json(latest);
});

app.listen(3000, () => console.log('Server running on port 3000'));
