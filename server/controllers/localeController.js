/**
 * LOCALE_CONTROLLER.JS - Locale Request Handlers
 * 
 * This file contains all route handler functions for Locale-related API endpoints.
 * Handles standard CRUD operations for locales (game world locations).
 * 
 * Functions:
 * - getAll: Get all locales (optionally filtered by campaign)
 * - getById: Get single locale by ID
 * - create: Create new locale
 * - update: Update existing locale
 * - delete: Delete locale
 */

const Locale = require('../models/Locale');

const localeController = {
  // Get all locales (optionally filtered by campaign)
  getAll: async (req, res) => {
    try {
      const { campaignId } = req.query;
      const locales = await Locale.getAll(campaignId);
      res.json(locales);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get single locale by ID
  getById: async (req, res) => {
    try {
      const locale = await Locale.getById(req.params.id);
      if (!locale) {
        return res.status(404).json({ error: 'Locale not found' });
      }
      res.json(locale);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Create new locale
  create: async (req, res) => {
    try {
      const locale = await Locale.create(req.body);
      res.status(201).json(locale);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update locale
  update: async (req, res) => {
    try {
      const locale = await Locale.update(req.params.id, req.body);
      if (!locale) {
        return res.status(404).json({ error: 'Locale not found' });
      }
      res.json(locale);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Delete locale
  delete: async (req, res) => {
    try {
      await Locale.delete(req.params.id);
      res.json({ message: 'Locale deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = localeController;

