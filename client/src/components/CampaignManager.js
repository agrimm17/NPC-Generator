/**
 * CAMPAIGN_MANAGER.JS - Campaign Management Component
 *
 * This component provides UI for managing campaigns (creating, editing, deleting, selecting).
 *
 * Features:
 * - View all campaigns
 * - Create new campaigns
 * - Edit existing campaigns
 * - Delete campaigns
 * - Select campaign (for filtering NPCs/locales)
 * - Display campaign history
 *
 * Props:
 * - campaigns: Array of all campaigns
 * - onCampaignsChange: Callback to refresh campaigns list
 * - onSelectCampaign: Function to set selected campaign
 * - selectedCampaign: Currently selected campaign ID
 *
 * State:
 * - showForm: Whether to show create/edit form
 * - editingCampaign: Campaign being edited (null if creating new)
 * - formData: Form input values
 * - error/success: Status messages
 */

import React, { useState } from 'react';
import axios from 'axios';

function CampaignManager({
  campaigns,
  onCampaignsChange,
  onSelectCampaign,
  selectedCampaign,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    history: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingCampaign) {
        await axios.put(`/api/campaigns/${editingCampaign.id}`, formData);
        setSuccess('Campaign updated successfully!');
      } else {
        await axios.post('/api/campaigns', formData);
        setSuccess('Campaign created successfully!');
      }

      setFormData({ name: '', title: '', history: '', description: '' });
      setShowForm(false);
      setEditingCampaign(null);
      onCampaignsChange();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save campaign');
    }
  };

  const handleEdit = (campaign) => {
    setEditingCampaign(campaign);
    setFormData({
      name: campaign.name || '',
      title: campaign.title || '',
      history: campaign.history || '',
      description: campaign.description || '',
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this campaign?')) {
      return;
    }

    try {
      await axios.delete(`/api/campaigns/${id}`);
      setSuccess('Campaign deleted successfully!');
      onCampaignsChange();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete campaign');
    }
  };

  return (
    <div>
      <div className='card'>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
          }}
        >
          <h2>Campaigns</h2>
          <button
            className='btn btn-primary'
            onClick={() => {
              setShowForm(!showForm);
              setEditingCampaign(null);
              setFormData({
                name: '',
                title: '',
                history: '',
                description: '',
              });
            }}
          >
            {showForm ? 'Cancel' : '+ New Campaign'}
          </button>
        </div>

        {error && <div className='error'>{error}</div>}
        {success && <div className='success'>{success}</div>}

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div className='form-row'>
              <div className='form-group'>
                <label>Campaign Name *</label>
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder='My Campaign'
                />
              </div>
              <div className='form-group'>
                <label>Title</label>
                <input
                  type='text'
                  name='title'
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder='Campaign Title'
                />
              </div>
            </div>

            <div className='form-group'>
              <label>Description</label>
              <textarea
                name='description'
                value={formData.description}
                onChange={handleInputChange}
                placeholder='Brief description of the campaign...'
              />
            </div>

            <div className='form-group'>
              <label>Campaign History *</label>
              <textarea
                name='history'
                value={formData.history}
                onChange={handleInputChange}
                required
                placeholder='Enter the history, events, and context of your campaign. This will be used by AI to generate contextually appropriate NPCs...'
                style={{ minHeight: '200px' }}
              />
            </div>

            <button type='submit' className='btn btn-primary'>
              {editingCampaign ? 'Update Campaign' : 'Create Campaign'}
            </button>
          </form>
        )}

        <div>
          {campaigns.length === 0 ? (
            <p style={{ color: '#666', fontStyle: 'italic' }}>
              No campaigns yet. Create one to get started!
            </p>
          ) : (
            campaigns.map((campaign) => (
              <div
                key={campaign.id}
                style={{
                  padding: '1.5rem',
                  marginBottom: '1rem',
                  background:
                    selectedCampaign === campaign.id ? '#e8f0fe' : '#f8f9fa',
                  borderRadius: '8px',
                  border:
                    selectedCampaign === campaign.id
                      ? '2px solid #667eea'
                      : '1px solid #e0e0e0',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <h3 style={{ marginBottom: '0.5rem', color: '#333' }}>
                      {campaign.name || campaign.title || 'Unnamed Campaign'}
                    </h3>
                    {campaign.title && campaign.title !== campaign.name && (
                      <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                        {campaign.title}
                      </p>
                    )}
                    {campaign.description && (
                      <p style={{ color: '#666', marginBottom: '0.5rem' }}>
                        {campaign.description}
                      </p>
                    )}
                    {campaign.history && (
                      <details style={{ marginTop: '1rem' }}>
                        <summary
                          style={{
                            cursor: 'pointer',
                            color: '#667eea',
                            fontWeight: '500',
                          }}
                        >
                          View History
                        </summary>
                        <p
                          style={{
                            marginTop: '0.5rem',
                            whiteSpace: 'pre-wrap',
                            color: '#555',
                          }}
                        >
                          {campaign.history}
                        </p>
                      </details>
                    )}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '0.5rem',
                      marginLeft: '1rem',
                    }}
                  >
                    <button
                      className='btn btn-secondary'
                      onClick={() => {
                        onSelectCampaign(
                          selectedCampaign === campaign.id ? null : campaign.id
                        );
                      }}
                      style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                    >
                      {selectedCampaign === campaign.id ? 'Deselect' : 'Select'}
                    </button>
                    <button
                      className='btn btn-secondary'
                      onClick={() => handleEdit(campaign)}
                      style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                    >
                      Edit
                    </button>
                    <button
                      className='btn btn-danger'
                      onClick={() => handleDelete(campaign.id)}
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

export default CampaignManager;
