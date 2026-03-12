/**
 * API.JS - API Route Definitions
 * 
 * This file defines all API endpoints for the application.
 * Routes are organized by resource type (Campaigns, NPCs, Locales).
 * 
 * All routes are prefixed with /api (defined in server.js)
 * 
 * Route Structure:
 * - GET /api/resource - Get all resources
 * - GET /api/resource/:id - Get single resource by ID
 * - POST /api/resource - Create new resource
 * - PUT /api/resource/:id - Update existing resource
 * - DELETE /api/resource/:id - Delete resource
 * 
 * Special Routes:
 * - POST /api/npcs/generate - Generate NPC using AI (not standard CRUD)
 * 
 * Controllers handle the actual business logic for each route.
 */

const express = require('express');
const router = express.Router();

// Import controllers (they contain the actual route handler functions)
const campaignController = require('../controllers/campaignController');
const npcController = require('../controllers/npcController');
const localeController = require('../controllers/localeController');

// ============================================
// CAMPAIGN ROUTES
// ============================================
// Standard CRUD operations for campaigns
router.get('/campaigns', campaignController.getAll);
router.get('/campaigns/:id', campaignController.getById);
router.post('/campaigns', campaignController.create);
router.put('/campaigns/:id', campaignController.update);
router.delete('/campaigns/:id', campaignController.delete);

// ============================================
// NPC ROUTES
// ============================================
// Standard CRUD operations + AI generation endpoint
router.get('/npcs', npcController.getAll);
router.get('/npcs/:id', npcController.getById);
router.post('/npcs/generate', npcController.generate); // Special: AI generation
router.post('/npcs', npcController.create);
router.put('/npcs/:id', npcController.update);
router.delete('/npcs/:id', npcController.delete);

// ============================================
// LOCALE ROUTES
// ============================================
// Standard CRUD operations for locales
router.get('/locales', localeController.getAll);
router.get('/locales/:id', localeController.getById);
router.post('/locales', localeController.create);
router.put('/locales/:id', localeController.update);
router.delete('/locales/:id', localeController.delete);

module.exports = router;

