/**
 * LOCALE.JS - Locale Data Model
 * 
 * This file handles all database operations for Locales (locations in the game world).
 * Locales represent cities, regions, villages, etc. with cultural and environmental details.
 * 
 * Locale Structure:
 * - id: Unique identifier
 * - name: Locale name (e.g., "Waterdeep", "The Shire")
 * - type: Type of locale (e.g., "City", "Village", "Forest")
 * - description: General description
 * - culture: Cultural aspects, customs, traditions
 * - economy: Economic system, trade, resources
 * - climate: Climate description
 * - notes: Additional information
 * - campaignId: Associated campaign (optional)
 * - createdAt/updatedAt: Timestamps
 * 
 * Storage: data/locales.json
 * 
 * Methods:
 * - getAll(campaignId): Get all locales (optionally filtered by campaign)
 * - getById(id): Get single locale by ID
 * - create(localeData): Create new locale
 * - update(id, updates): Update existing locale
 * - delete(id): Delete locale
 */

const fs = require('fs-extra');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const LOCALE_FILE = path.join(DATA_DIR, 'locales.json');

// Ensure data directory exists
fs.ensureDirSync(DATA_DIR);

class Locale {
  static async getAll(campaignId = null) {
    try {
      if (await fs.pathExists(LOCALE_FILE)) {
        const data = await fs.readJson(LOCALE_FILE);
        let locales = data.locales || [];
        if (campaignId) {
          locales = locales.filter(l => l.campaignId === campaignId);
        }
        return locales;
      }
      return [];
    } catch (error) {
      console.error('Error reading locales:', error);
      return [];
    }
  }

  static async getById(id) {
    const locales = await this.getAll();
    return locales.find(l => l.id === id);
  }

  static async create(localeData) {
    const locales = await this.getAll();
    const newLocale = {
      id: Date.now().toString(),
      ...localeData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    locales.push(newLocale);
    await fs.writeJson(LOCALE_FILE, { locales }, { spaces: 2 });
    return newLocale;
  }

  static async update(id, updates) {
    const locales = await this.getAll();
    const index = locales.findIndex(l => l.id === id);
    if (index === -1) return null;
    
    locales[index] = {
      ...locales[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    await fs.writeJson(LOCALE_FILE, { locales }, { spaces: 2 });
    return locales[index];
  }

  static async delete(id) {
    const locales = await this.getAll();
    const filtered = locales.filter(l => l.id !== id);
    await fs.writeJson(LOCALE_FILE, { locales: filtered }, { spaces: 2 });
    return true;
  }
}

module.exports = Locale;

