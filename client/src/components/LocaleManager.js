/**
 * LOCALE_MANAGER.JS - Locale Management Component
 * 
 * This component provides UI for managing locales (game world locations).
 * 
 * Features:
 * - View all locales (filtered by campaign if selected)
 * - Create new locales
 * - Edit existing locales
 * - Delete locales
 * - Display locale details (culture, economy, climate, etc.)
 * 
 * Props:
 * - locales: Array of all locales
 * - onLocalesChange: Callback to refresh locales list
 * - campaigns: Array of campaigns (for association)
 * - selectedCampaign: Currently selected campaign (for filtering)
 * 
 * State:
 * - showForm: Whether to show create/edit form
 * - editingLocale: Locale being edited (null if creating new)
 * - formData: Form input values (name, type, description, culture, economy, climate, notes)
 * - error/success: Status messages
 */

import React, { useState } from 'react';
import axios from 'axios';

function LocaleManager({ locales, onLocalesChange, campaigns, selectedCampaign }) {
  const [showForm, setShowForm] = useState(false);
  const [editingLocale, setEditingLocale] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    description: '',
    culture: '',
    economy: '',
    climate: '',
    notes: '',
    campaignId: selectedCampaign || ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingLocale) {
        await axios.put(`/api/locales/${editingLocale.id}`, formData);
        setSuccess('Locale updated successfully!');
      } else {
        await axios.post('/api/locales', formData);
        setSuccess('Locale created successfully!');
      }
      
      setFormData({
        name: '',
        type: '',
        description: '',
        culture: '',
        economy: '',
        climate: '',
        notes: '',
        campaignId: selectedCampaign || ''
      });
      setShowForm(false);
      setEditingLocale(null);
      onLocalesChange();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save locale');
    }
  };

  const handleEdit = (locale) => {
    setEditingLocale(locale);
    setFormData({
      name: locale.name || '',
      type: locale.type || '',
      description: locale.description || '',
      culture: locale.culture || '',
      economy: locale.economy || '',
      climate: locale.climate || '',
      notes: locale.notes || '',
      campaignId: locale.campaignId || selectedCampaign || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this locale?')) {
      return;
    }

    try {
      await axios.delete(`/api/locales/${id}`);
      setSuccess('Locale deleted successfully!');
      onLocalesChange();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete locale');
    }
  };

  const filteredLocales = selectedCampaign
    ? locales.filter(l => l.campaignId === selectedCampaign)
    : locales;

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Locales</h2>
          <button
            className="btn btn-primary"
            onClick={() => {
              setShowForm(!showForm);
              setEditingLocale(null);
              setFormData({
                name: '',
                type: '',
                description: '',
                culture: '',
                economy: '',
                climate: '',
                notes: '',
                campaignId: selectedCampaign || ''
              });
            }}
          >
            {showForm ? 'Cancel' : '+ New Locale'}
          </button>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div className="form-row">
              <div className="form-group">
                <label>Locale Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Waterdeep, The Shire"
                />
              </div>
              <div className="form-group">
                <label>Type</label>
                <input
                  type="text"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  placeholder="e.g., City, Village, Forest, Desert"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Campaign (Optional)</label>
              <select
                name="campaignId"
                value={formData.campaignId}
                onChange={handleInputChange}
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
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="General description of the locale..."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Culture</label>
                <textarea
                  name="culture"
                  value={formData.culture}
                  onChange={handleInputChange}
                  placeholder="Cultural aspects, customs, traditions..."
                />
              </div>
              <div className="form-group">
                <label>Economy</label>
                <textarea
                  name="economy"
                  value={formData.economy}
                  onChange={handleInputChange}
                  placeholder="Economic system, trade, resources..."
                />
              </div>
            </div>

            <div className="form-group">
              <label>Climate</label>
              <input
                type="text"
                name="climate"
                value={formData.climate}
                onChange={handleInputChange}
                placeholder="e.g., Temperate, Tropical, Arctic"
              />
            </div>

            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Any other relevant information about this locale..."
              />
            </div>

            <button type="submit" className="btn btn-primary">
              {editingLocale ? 'Update Locale' : 'Create Locale'}
            </button>
          </form>
        )}

        <div>
          {filteredLocales.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>
              {selectedCampaign ? 'No locales for selected campaign.' : 'No locales yet. Create one to get started!'}
            </p>
          ) : (
            filteredLocales.map(locale => (
              <div
                key={locale.id}
                style={{
                  padding: '1.5rem',
                  marginBottom: '1rem',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                  border: '1px solid #e0e0e0'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ marginBottom: '0.5rem', color: '#333' }}>
                      {locale.name}
                      {locale.type && <span style={{ color: '#666', fontWeight: 'normal' }}> - {locale.type}</span>}
                    </h3>
                    {locale.description && (
                      <p style={{ color: '#666', marginBottom: '0.5rem' }}>{locale.description}</p>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                      {locale.culture && (
                        <div>
                          <strong style={{ color: '#667eea' }}>Culture:</strong>
                          <p style={{ color: '#555', marginTop: '0.25rem' }}>{locale.culture}</p>
                        </div>
                      )}
                      {locale.economy && (
                        <div>
                          <strong style={{ color: '#667eea' }}>Economy:</strong>
                          <p style={{ color: '#555', marginTop: '0.25rem' }}>{locale.economy}</p>
                        </div>
                      )}
                      {locale.climate && (
                        <div>
                          <strong style={{ color: '#667eea' }}>Climate:</strong>
                          <p style={{ color: '#555', marginTop: '0.25rem' }}>{locale.climate}</p>
                        </div>
                      )}
                    </div>
                    {locale.notes && (
                      <details style={{ marginTop: '1rem' }}>
                        <summary style={{ cursor: 'pointer', color: '#667eea', fontWeight: '500' }}>
                          Additional Notes
                        </summary>
                        <p style={{ marginTop: '0.5rem', whiteSpace: 'pre-wrap', color: '#555' }}>
                          {locale.notes}
                        </p>
                      </details>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '1rem' }}>
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleEdit(locale)}
                      style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(locale.id)}
                      style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default LocaleManager;

