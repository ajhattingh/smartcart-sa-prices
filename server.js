const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors()); // Allows SmartCart SA in your browser to fetch /prices.json

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'SmartCart SA Price API is running! Visit /prices.json'
  });
});

app.get('/prices.json', (req, res) => {
  try {
    const filePath = path.join(__dirname, 'prices.json');
    const data = fs.readFileSync(filePath, 'utf8');
    res.setHeader('Content-Type', 'application/json');
    res.send(data);
  } catch (err) {
    res.status(500).json({ error: 'Could not read prices.json' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`SmartCart SA Price API listening on port ${PORT}`);
});
