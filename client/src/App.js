/**
 * APP.JS - Main React Application Component
 *
 * This is the root component of the React frontend application.
 *
 * Responsibilities:
 * - Manages application state (campaigns, locales, selected campaign)
 * - Handles tab navigation between different views
 * - Fetches initial data (campaigns, locales)
 * - Renders the main UI structure (header, navigation, content)
 *
 * Component Structure:
 * - Header: Title and navigation tabs
 * - Main Content: Conditionally renders based on active tab:
 *   - Generate NPC: NPCGenerator component
 *   - NPCs: NPCList component
 *   - Campaigns: CampaignManager component
 *   - Locales: LocaleManager component
 *
 * State Management:
 * - activeTab: Current active tab ('generate', 'npcs', 'campaigns', 'locales')
 * - campaigns: Array of all campaigns
 * - selectedCampaign: Currently selected campaign ID (for filtering)
 * - locales: Array of all locales
 */

import React, { useState, useEffect } from 'react';
import './App.css';
import CampaignManager from './components/CampaignManager';
import NPCGenerator from './components/NPCGenerator';
import LocaleManager from './components/LocaleManager';
import NPCList from './components/NPCList';

function App() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  const [activeTab, setActiveTab] = useState('generate'); // Current active tab
  const [campaigns, setCampaigns] = useState([]); // All campaigns
  const [selectedCampaign, setSelectedCampaign] = useState(null); // Selected campaign ID
  const [locales, setLocales] = useState([]); // All locales

  // ============================================
  // DATA FETCHING
  // ============================================
  // Fetch campaigns and locales on component mount
  useEffect(() => {
    fetchCampaigns();
    fetchLocales();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const response = await fetch('/api/campaigns');
      const data = await response.json();
      setCampaigns(data);
    } catch (error) {
      console.error('Error fetching campaigns:', error);
    }
  };

  const fetchLocales = async () => {
    try {
      const response = await fetch('/api/locales');
      const data = await response.json();
      setLocales(data);
    } catch (error) {
      console.error('Error fetching locales:', error);
    }
  };

  return (
    <div className='App'>
      <header className='App-header'>
        <h1>AI-Brainstorming: NPC Generator</h1>
        <nav className='nav-tabs'>
          <button
            className={activeTab === 'generate' ? 'active' : ''}
            onClick={() => setActiveTab('generate')}
          >
            Generate NPC
          </button>
          <button
            className={activeTab === 'npcs' ? 'active' : ''}
            onClick={() => setActiveTab('npcs')}
          >
            NPCs
          </button>
          <button
            className={activeTab === 'campaigns' ? 'active' : ''}
            onClick={() => setActiveTab('campaigns')}
          >
            Campaigns
          </button>
          <button
            className={activeTab === 'locales' ? 'active' : ''}
            onClick={() => setActiveTab('locales')}
          >
            Locales
          </button>
        </nav>
      </header>

      <main className='App-main'>
        {activeTab === 'generate' && (
          <NPCGenerator
            campaigns={campaigns}
            selectedCampaign={selectedCampaign}
            setSelectedCampaign={setSelectedCampaign}
            locales={locales}
            onNPCGenerated={() => {
              // Refresh NPC list if on that tab
              if (activeTab === 'npcs') {
                window.location.reload();
              }
            }}
          />
        )}
        {activeTab === 'npcs' && (
          <NPCList selectedCampaign={selectedCampaign} />
        )}
        {activeTab === 'campaigns' && (
          <CampaignManager
            campaigns={campaigns}
            onCampaignsChange={fetchCampaigns}
            onSelectCampaign={setSelectedCampaign}
            selectedCampaign={selectedCampaign}
          />
        )}
        {activeTab === 'locales' && (
          <LocaleManager
            locales={locales}
            onLocalesChange={fetchLocales}
            campaigns={campaigns}
            selectedCampaign={selectedCampaign}
          />
        )}
      </main>
    </div>
  );
}

export default App;
