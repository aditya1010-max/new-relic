require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

// Home Route
app.get('/', (req, res) => {
  res.json({ message: "New Relic monitoring active!" });
});

// Simulated slow endpoint (to see APM traces)
app.get('/slow', async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 2000));
  res.send("Slow API response after 2 seconds.");
});

module.exports = app;
