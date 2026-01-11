const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const T212_API_KEY = process.env.T212_API_KEY;
const T212_BASE_URL = process.env.T212_ENV === 'live'
  ? 'https://live.trading212.com'
  : 'https://demo.trading212.com';

app.get('/api/prices', async (req, res) => {
  try {
    const response = await fetch('https://data-asg.goldprice.org/dbXRates/USD');
    const data = await response.json();

    res.json({
      XAUUSD: data.items?.[0]?.xauPrice || null,
      XAGUSD: data.items?.[0]?.xagPrice || null,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching prices:', error);
    res.status(500).json({ error: 'Failed to fetch prices' });
  }
});

app.get('/api/portfolio', async (req, res) => {
  if (!T212_API_KEY) {
    return res.status(400).json({ error: 'T212_API_KEY not configured' });
  }

  try {
    const response = await fetch(`${T212_BASE_URL}/api/v0/equity/portfolio`, {
      headers: { 'Authorization': T212_API_KEY }
    });
    const positions = await response.json();
    res.json(positions);
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    res.status(500).json({ error: 'Failed to fetch portfolio' });
  }
});

app.get('/api/account', async (req, res) => {
  if (!T212_API_KEY) {
    return res.status(400).json({ error: 'T212_API_KEY not configured' });
  }

  try {
    const response = await fetch(`${T212_BASE_URL}/api/v0/equity/account/cash`, {
      headers: { 'Authorization': T212_API_KEY }
    });
    const account = await response.json();
    res.json(account);
  } catch (error) {
    console.error('Error fetching account:', error);
    res.status(500).json({ error: 'Failed to fetch account' });
  }
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Silverado running at http://localhost:${PORT}`);
});
