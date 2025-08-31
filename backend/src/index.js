require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173', // Vite dev server (change for production)
  credentials: true
}));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', env: process.env.NODE_ENV || 'development' });
});

// simple route to test server
app.get('/', (req, res) => res.send('Nike E-com Backend — running'));

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
