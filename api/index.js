const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello World' });
});

app.get('/api/goodbye', (req, res) => {
  res.json({ message: 'Tschüss!' });
});

app.get('/api/party', (req, res) => {
  res.json({ message: '🎉 Lass uns feiern!' });
});

module.exports = app;
