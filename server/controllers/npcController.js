/**
 * NPC_CONTROLLER.JS - NPC Request Handlers
 * 
 * This file contains all the route handler functions for NPC-related API endpoints.
 * Controllers handle HTTP requests, interact with models, and return responses.
 * 
 * Key Functions:
 * - getAll: Get all NPCs (with optional campaign filter)
 * - getById: Get single NPC by ID
 * - generate: Generate new NPC using AI (main feature)
 * - create: Create NPC manually (without AI)
 * - update: Update existing NPC
 * - delete: Delete NPC
 * 
 * The generate function is the core feature - it:
 * 1. Fetches campaign history (if campaignId provided)
 * 2. Fetches locale information (if localeId provided)
 * 3. Calls AI service to generate NPC
 * 4. Saves generated NPC to database
 * 5. Returns the generated NPC
 */

const NPC = require('../models/NPC');
const Campaign = require('../models/Campaign');
const Locale = require('../models/Locale');
const { generateNPCWithAI } = require('../utils/aiService');

const npcController = {
  // ============================================
  // GET ALL NPCS
  // ============================================
  // Query param: ?campaignId=xxx (optional filter)
  // Returns: Array of NPCs
  getAll: async (req, res) => {
    try {
      const { campaignId } = req.query;
      const npcs = await NPC.getAll(campaignId);
      res.json(npcs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get single NPC by ID
  getById: async (req, res) => {
    try {
      const npc = await NPC.getById(req.params.id);
      if (!npc) {
        return res.status(404).json({ error: 'NPC not found' });
      }
      res.json(npc);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // ============================================
  // GENERATE NPC WITH AI
  // ============================================
  // This is the main feature - generates NPCs using OpenAI
  // Request body: { campaignId?, characterData?, localeId? }
  // Returns: Generated NPC object
  generate: async (req, res) => {
    try {
      const { campaignId, characterData, localeId } = req.body;

      // Step 1: Get campaign history if campaignId provided
      // This context helps AI generate campaign-appropriate NPCs
      let campaignHistory = null;
      if (campaignId) {
        const campaign = await Campaign.getById(campaignId);
        if (campaign) {
          campaignHistory = campaign.history || '';
        }
      }

      // Get locale information if localeId provided
      let localeInfo = null;
      if (localeId) {
        const locale = await Locale.getById(localeId);
        if (locale) {
          localeInfo = locale;
        }
      }

      // Generate NPC using AI
      const generatedNPC = await generateNPCWithAI({
        campaignHistory,
        characterData: characterData || {},
        localeInfo
      });

      // Save generated NPC to database
      const savedNPC = await NPC.create({
        ...generatedNPC,
        campaignId: campaignId || null,
        localeId: localeId || null,
        isAIGenerated: true
      });

      res.json(savedNPC);
    } catch (error) {
      console.error('Error generating NPC:', error);
      console.error('Error stack:', error.stack);
      const errorMessage = error.message || 'An unknown error occurred while generating the NPC';
      res.status(500).json({ error: errorMessage });
    }
  },

  // Create NPC manually
  create: async (req, res) => {
    try {
      const npc = await NPC.create(req.body);
      res.status(201).json(npc);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update NPC
  update: async (req, res) => {
    try {
      const npc = await NPC.update(req.params.id, req.body);
      if (!npc) {
        return res.status(404).json({ error: 'NPC not found' });
      }
      res.json(npc);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Delete NPC
  delete: async (req, res) => {
    try {
      await NPC.delete(req.params.id);
      res.json({ message: 'NPC deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = npcController;

