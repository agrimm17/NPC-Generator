/**
 * NPC.JS - NPC (Non-Player Character) Data Model
 * 
 * This file handles all database operations for NPCs.
 * Uses JSON file storage for persistence.
 * 
 * NPC Structure:
 * - id: Unique identifier
 * - name: Character name
 * - race: Race/species
 * - class: Class/profession
 * - gender: Gender
 * - age: Age
 * - description: Full character description
 * - personality: Personality traits
 * - background: Character background
 * - role: Role in the world
 * - campaignId: Associated campaign (optional)
 * - localeId: Associated locale (optional)
 * - isAIGenerated: Boolean flag for AI-generated NPCs
 * - aiGeneratedContent: Full AI-generated text
 * - createdAt/updatedAt: Timestamps
 * 
 * Storage: data/npcs.json
 * 
 * Methods:
 * - getAll(campaignId): Get all NPCs (optionally filtered by campaign)
 * - getById(id): Get single NPC by ID
 * - create(npcData): Create new NPC
 * - update(id, updates): Update existing NPC
 * - delete(id): Delete NPC
 */

const fs = require('fs-extra');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const NPC_FILE = path.join(DATA_DIR, 'npcs.json');

// Ensure data directory exists
fs.ensureDirSync(DATA_DIR);

class NPC {
  static async getAll(campaignId = null) {
    try {
      if (await fs.pathExists(NPC_FILE)) {
        const data = await fs.readJson(NPC_FILE);
        let npcs = data.npcs || [];
        if (campaignId) {
          npcs = npcs.filter(n => n.campaignId === campaignId);
        }
        return npcs;
      }
      return [];
    } catch (error) {
      console.error('Error reading NPCs:', error);
      return [];
    }
  }

  static async getById(id) {
    const npcs = await this.getAll();
    return npcs.find(n => n.id === id);
  }

  static async create(npcData) {
    const npcs = await this.getAll();
    const newNPC = {
      id: Date.now().toString(),
      ...npcData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    npcs.push(newNPC);
    await fs.writeJson(NPC_FILE, { npcs }, { spaces: 2 });
    return newNPC;
  }

  static async update(id, updates) {
    const npcs = await this.getAll();
    const index = npcs.findIndex(n => n.id === id);
    if (index === -1) return null;
    
    npcs[index] = {
      ...npcs[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await fs.writeJson(NPC_FILE, { npcs }, { spaces: 2 });
    return npcs[index];
  }

  static async delete(id) {
    const npcs = await this.getAll();
    const filtered = npcs.filter(n => n.id !== id);
    await fs.writeJson(NPC_FILE, { npcs: filtered }, { spaces: 2 });
    return true;
  }
}

module.exports = NPC;

