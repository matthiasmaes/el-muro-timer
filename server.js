const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, 'data.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function ensureDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    const initial = { lastResetAt: new Date().toISOString() };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    const fallback = { lastResetAt: new Date().toISOString() };
    fs.writeFileSync(DATA_FILE, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

function readData() {
  return ensureDataFile();
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

app.get('/api/last-reset', (req, res) => {
  try {
    const data = readData();
    res.json(data);
  } catch (err) {
    console.error('Error in GET /api/last-reset:', err);
    // Fallback: respond with "now" so UI still works, even if persistence failed
    res.status(200).json({ lastResetAt: new Date().toISOString() });
  }
});

app.post('/api/reset', (req, res) => {
  try {
    const now = new Date().toISOString();
    const data = { lastResetAt: now };
    try {
      writeData(data);
    } catch (err) {
      console.error('Error writing data file in POST /api/reset:', err);
      // continue; response will still be sent
    }
    res.json(data);
  } catch (err) {
    console.error('Error in POST /api/reset:', err);
    res.status(500).json({ error: 'Failed to reset timer' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

