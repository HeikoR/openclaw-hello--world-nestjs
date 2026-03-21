import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/hello', (_req, res) => {
  res.json({ message: 'Hello World' });
});

app.get('/api/goodbye', (_req, res) => {
  res.json({ message: 'Tschüss!' });
});

app.get('/api/party', (_req, res) => {
  res.json({ message: '🎉 Lass uns feiern!' });
});

module.exports = app;
