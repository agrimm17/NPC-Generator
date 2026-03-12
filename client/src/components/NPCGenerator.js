/**
 * NPC_GENERATOR.JS - NPC Generation Form Component
 * 
 * This component provides the UI for generating NPCs using AI.
 * 
 * Features:
 * - Campaign selection (optional) - provides context for AI
 * - Locale selection (optional) - provides location context
 * - Optional character data input fields:
 *   - Name, Race, Class, Gender, Age, Role
 *   - Personality traits (textarea)
 *   - Background/History (textarea)
 * - AI generation button
 * - Display of generated NPC
 * 
 * Props:
 * - campaigns: Array of available campaigns
 * - selectedCampaign: Currently selected campaign ID
 * - setSelectedCampaign: Function to update selected campaign
 * - locales: Array of available locales
 * - onNPCGenerated: Callback when NPC is successfully generated
 * 
 * State:
 * - characterData: Form data for optional character specifications
 * - selectedLocale: Selected locale ID
 * - loading: Loading state during API call
 * - error: Error message if generation fails
 * - success: Success message
 * - generatedNPC: The generated NPC object
 */

import React, { useState } from 'react';
import axios from 'axios';

function NPCGenerator({ campaigns, selectedCampaign, setSelectedCampaign, locales, onNPCGenerated }) {
  const [characterData, setCharacterData] = useState({
    name: '',
    race: '',
    class: '',
    gender: '',
    age: '',
    personality: '',
    role: '',
    background: ''
  });
  const [selectedLocale, setSelectedLocale] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [generatedNPC, setGeneratedNPC] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCharacterData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    setGeneratedNPC(null);

    try {
      const response = await axios.post('/api/npcs/generate', {
        campaignId: selectedCampaign || null,
        characterData: Object.fromEntries(
          Object.entries(characterData).filter(([_, v]) => v !== '')
        ),
        localeId: selectedLocale || null
      });

      setGeneratedNPC(response.data);
      setSuccess('NPC generated successfully!');
      
      // Clear form
      setCharacterData({
        name: '',
        race: '',
        class: '',
        gender: '',
        age: '',
        personality: '',
        role: '',
        background: ''
      });
      setSelectedLocale('');

      if (onNPCGenerated) {
        onNPCGenerated();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate NPC. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Generate NPC with AI</h2>
      
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <form onSubmit={handleGenerate}>
        <div className="form-group">
          <label>Campaign (Optional)</label>
          <select
            value={selectedCampaign || ''}
            onChange={(e) => setSelectedCampaign(e.target.value || null)}
          >
            <option value="">None</option>
            {campaigns.map(campaign => (
              <option key={campaign.id} value={campaign.id}>
                {campaign.name || campaign.title || `Campaign ${campaign.id}`}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Locale (Optional)</label>
          <select
            value={selectedLocale}
            onChange={(e) => setSelectedLocale(e.target.value)}
          >
            <option value="">None</option>
            {locales
              .filter(locale => !selectedCampaign || locale.campaignId === selectedCampaign)
              .map(locale => (
                <option key={locale.id} value={locale.id}>
                  {locale.name}
                </option>
              ))}
          </select>
        </div>

        <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: '#667eea' }}>
          Optional Character Data
        </h3>
        <p style={{ marginBottom: '1.5rem', color: '#666', fontStyle: 'italic' }}>
          Leave fields blank to let AI generate them
        </p>

        <div className="form-row">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={characterData.name}
              onChange={handleInputChange}
              placeholder="NPC name (optional)"
            />
          </div>

          <div className="form-group">
            <label>Race/Species</label>
            <input
              type="text"
              name="race"
              value={characterData.race}
              onChange={handleInputChange}
              placeholder="e.g., Human, Elf, Dwarf (optional)"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Class/Profession</label>
            <input
              type="text"
              name="class"
              value={characterData.class}
              onChange={handleInputChange}
              placeholder="e.g., Warrior, Merchant, Wizard (optional)"
            />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select
              name="gender"
              value={characterData.gender}
              onChange={handleInputChange}
            >
              <option value="">Any</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Age</label>
            <input
              type="text"
              name="age"
              value={characterData.age}
              onChange={handleInputChange}
              placeholder="e.g., Young, Middle-aged, Elderly (optional)"
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <input
              type="text"
              name="role"
              value={characterData.role}
              onChange={handleInputChange}
              placeholder="e.g., Shopkeeper, Guard, Noble (optional)"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Personality Traits (Optional)</label>
          <textarea
            name="personality"
            value={characterData.personality}
            onChange={handleInputChange}
            placeholder="Describe desired personality traits..."
          />
        </div>

        <div className="form-group">
          <label>Background/History (Optional)</label>
          <textarea
            name="background"
            value={characterData.background}
            onChange={handleInputChange}
            placeholder="Describe desired background or history..."
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Generating NPC...' : 'Generate NPC with AI'}
        </button>
      </form>

      {generatedNPC && (
        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '1rem', color: '#667eea' }}>Generated NPC</h3>
          <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
            {generatedNPC.aiGeneratedContent || generatedNPC.description}
          </div>
        </div>
      )}
    </div>
  );
}

export default NPCGenerator;

