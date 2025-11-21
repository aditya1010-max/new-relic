require('newrelic');     // MUST be first
const express = require('express');
const app = express();
// ... rest of app

app.get('/', (req, res) => {
  res.send('Hello, world!');
});

const PORT = process.env.PORT || 3000;