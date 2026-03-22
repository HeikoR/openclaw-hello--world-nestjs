const cors = require('cors');

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  const url = req.url;
  
  if (url === '/api/hello' || url === '/hello') {
    return res.status(200).json({ message: 'Hello World from Vercel!' });
  }
  if (url === '/api/goodbye' || url === '/goodbye') {
    return res.status(200).json({ message: 'Tschüss!' });
  }
  if (url === '/api/party' || url === '/party') {
    return res.status(200).json({ message: '🎉 Lass uns feiern!' });
  }
  if (url === '/health' || url === '/api/health') {
    return res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
  }
  
  return res.status(404).json({ error: 'Not found' });
};
