/**
 * CAMPAIGN_CONTROLLER.JS - Campaign Request Handlers
 * 
 * This file contains all route handler functions for Campaign-related API endpoints.
 * Handles standard CRUD operations for campaigns.
 * 
 * Functions:
 * - getAll: Get all campaigns
 * - getById: Get single campaign by ID
 * - create: Create new campaign
 * - update: Update existing campaign
 * - delete: Delete campaign
 */

const Campaign = require('../models/Campaign');

const campaignController = {
  // Get all campaigns
  getAll: async (req, res) => {
    try {
      const campaigns = await Campaign.getAll();
      res.json(campaigns);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get single campaign by ID
  getById: async (req, res) => {
    try {
      const campaign = await Campaign.getById(req.params.id);
      if (!campaign) {
        return res.status(404).json({ error: 'Campaign not found' });
      }
      res.json(campaign);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Create new campaign
  create: async (req, res) => {
    try {
      const campaign = await Campaign.create(req.body);
      res.status(201).json(campaign);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update campaign
  update: async (req, res) => {
    try {
      const campaign = await Campaign.update(req.params.id, req.body);
      if (!campaign) {
        return res.status(404).json({ error: 'Campaign not found' });
      }
      res.json(campaign);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Delete campaign
  delete: async (req, res) => {
    try {
      await Campaign.delete(req.params.id);
      res.json({ message: 'Campaign deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = campaignController;

