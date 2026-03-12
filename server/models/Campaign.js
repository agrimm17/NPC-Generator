/**
 * CAMPAIGN.JS - Campaign Data Model
 * 
 * This file handles all database operations for Campaigns (tabletop RPG campaigns).
 * Uses JSON file storage (no database required - simple file-based storage).
 * 
 * Campaign Structure:
 * - id: Unique identifier (timestamp-based)
 * - name: Campaign name
 * - title: Optional campaign title
 * - description: Brief description
 * - history: Campaign history/context (used by AI for NPC generation)
 * - createdAt: Creation timestamp
 * - updatedAt: Last update timestamp
 * 
 * Storage: data/campaigns.json
 * 
 * Methods:
 * - getAll(): Get all campaigns
 * - getById(id): Get single campaign by ID
 * - create(campaignData): Create new campaign
 * - update(id, updates): Update existing campaign
 * - delete(id): Delete campaign
 */

const fs = require('fs-extra');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const CAMPAIGN_FILE = path.join(DATA_DIR, 'campaigns.json');

// Ensure data directory exists (creates if it doesn't)
fs.ensureDirSync(DATA_DIR);

class Campaign {
  static async getAll() {
    try {
      if (await fs.pathExists(CAMPAIGN_FILE)) {
        const data = await fs.readJson(CAMPAIGN_FILE);
        return data.campaigns || [];
      }
      return [];
    } catch (error) {
      console.error('Error reading campaigns:', error);
      return [];
    }
  }

  static async getById(id) {
    const campaigns = await this.getAll();
    return campaigns.find(c => c.id === id);
  }

  static async create(campaignData) {
    const campaigns = await this.getAll();
    const newCampaign = {
      id: Date.now().toString(),
      ...campaignData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    campaigns.push(newCampaign);
    await fs.writeJson(CAMPAIGN_FILE, { campaigns }, { spaces: 2 });
    return newCampaign;
  }

  static async update(id, updates) {
    const campaigns = await this.getAll();
    const index = campaigns.findIndex(c => c.id === id);
    if (index === -1) return null;
    
    campaigns[index] = {
      ...campaigns[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await fs.writeJson(CAMPAIGN_FILE, { campaigns }, { spaces: 2 });
    return campaigns[index];
  }

  static async delete(id) {
    const campaigns = await this.getAll();
    const filtered = campaigns.filter(c => c.id !== id);
    await fs.writeJson(CAMPAIGN_FILE, { campaigns: filtered }, { spaces: 2 });
    return true;
  }
}

module.exports = Campaign;

