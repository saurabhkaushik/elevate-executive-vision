const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 8080;

// Check if we're in production or development
const isProduction = process.env.NODE_ENV === 'production';

// If in production, serve files from 'dist' directory (Vite build output)
// Otherwise, serve from 'public' directory
const staticDir = isProduction ? 'dist' : 'public';

// Serve static files
app.use(express.static(path.join(__dirname, staticDir)));

// Serve index.html for all routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, staticDir, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`Serving static files from: ${staticDir}`);
});
