const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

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

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`Silverado running at http://localhost:${PORT}`);
});
