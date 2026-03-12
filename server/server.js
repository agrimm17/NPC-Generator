/**
 * SERVER.JS - Main Express Server Entry Point
 * 
 * This file sets up and starts the Express server for the AI-Brainstorming NPC Generator.
 * 
 * Responsibilities:
 * - Initializes Express application
 * - Configures middleware (CORS, JSON parsing)
 * - Sets up API routes
 * - Serves React app in production
 * - Starts the server on specified port
 * 
 * Key Components:
 * - Express: Web framework for Node.js
 * - CORS: Enables cross-origin requests (needed for React frontend)
 * - dotenv: Loads environment variables from .env file
 * 
 * Port: Defaults to 5001 (or PORT from .env)
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// ============================================
// MIDDLEWARE CONFIGURATION
// ============================================
// CORS: Allows React frontend (running on different port) to make requests
app.use(cors());
// JSON parser: Allows server to parse JSON request bodies
app.use(express.json());
// URL-encoded parser: Allows server to parse form data
app.use(express.urlencoded({ extended: true }));

// ============================================
// ROUTES
// ============================================
// All API endpoints are prefixed with /api
// Routes are defined in ./routes/api.js
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// Serve static files from React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

