/**
 * NPC_LIST.JS - NPC Display and Management Component
 *
 * This component displays all generated NPCs in a list format.
 *
 * Features:
 * - Display all NPCs (optionally filtered by selected campaign)
 * - Expandable NPC cards (click to view full details)
 * - Delete NPCs
 * - Shows AI-generated badge for AI-created NPCs
 * - Displays NPC metadata (race, class, gender, age)
 *
 * Props:
 * - selectedCampaign: Campaign ID to filter NPCs (null shows all)
 *
 * State:
 * - npcs: Array of NPCs to display
 * - loading: Loading state while fetching
 * - selectedNPC: Currently expanded NPC (for showing full details)
 * - error: Error message if fetch fails
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';

function NPCList({ selectedCampaign }) {
  const [npcs, setNPCs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNPC, setSelectedNPC] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNPCs();
  }, [selectedCampaign]);

  const fetchNPCs = async () => {
    setLoading(true);
    try {
      const url = selectedCampaign
        ? `/api/npcs?campaignId=${selectedCampaign}`
        : '/api/npcs';
      const response = await axios.get(url);
      setNPCs(response.data);
    } catch (err) {
      setError('Failed to load NPCs');
      console.error('Error fetching NPCs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this NPC?')) {
      return;
    }

    try {
      await axios.delete(`/api/npcs/${id}`);
      fetchNPCs();
    } catch (err) {
      setError('Failed to delete NPC');
    }
  };

  if (loading) {
    return <div className='loading'>Loading NPCs...</div>;
  }

  return (
    <div>
      <div className='card'>
        <h2>Generated NPCs</h2>
        {selectedCampaign && (
          <p style={{ color: '#666', marginBottom: '1rem' }}>
            Showing NPCs for selected campaign
          </p>
        )}
        {error && <div className='error'>{error}</div>}

        {npcs.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>
            No NPCs yet. Generate some using the "Generate NPC" tab!
          </p>
        ) : (
          <div>
            {npcs.map((npc) => (
              <div
                key={npc.id}
                style={{
                  padding: '1.5rem',
                  marginBottom: '1rem',
                  background:
                    selectedNPC?.id === npc.id ? '#e8f0fe' : '#f8f9fa',
                  borderRadius: '8px',
                  border:
                    selectedNPC?.id === npc.id
                      ? '2px solid #667eea'
                      : '1px solid #e0e0e0',
                  cursor: 'pointer',
                }}
                onClick={() =>
                  setSelectedNPC(selectedNPC?.id === npc.id ? null : npc)
                }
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
                      {npc.name}
                      {npc.isAIGenerated && (
                        <span
                          style={{
                            marginLeft: '0.5rem',
                            fontSize: '0.8rem',
                            background: '#667eea',
                            color: 'white',
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                          }}
                        >
                          AI Generated
                        </span>
                      )}
                    </h3>
                    <div
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        marginBottom: '1rem',
                        color: '#666',
                        fontSize: '0.9rem',
                      }}
                    >
                      {npc.race && (
                        <span>
                          <strong>Race:</strong> {npc.race}
                        </span>
                      )}
                      {npc.class && (
                        <span>
                          <strong>Class:</strong> {npc.class}
                        </span>
                      )}
                      {npc.gender && (
                        <span>
                          <strong>Gender:</strong> {npc.gender}
                        </span>
                      )}
                      {npc.age && (
                        <span>
                          <strong>Age:</strong> {npc.age}
                        </span>
                      )}
                    </div>
                    {selectedNPC?.id === npc.id && (
                      <div
                        style={{
                          marginTop: '1rem',
                          padding: '1rem',
                          background: 'white',
                          borderRadius: '6px',
                          whiteSpace: 'pre-wrap',
                          lineHeight: '1.6',
                          color: '#555',
                        }}
                      >
                        {npc.aiGeneratedContent ||
                          npc.description ||
                          'No description available'}
                      </div>
                    )}
                  </div>
                  <button
                    className='btn btn-danger'
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(npc.id);
                    }}
                    style={{
                      fontSize: '0.9rem',
                      padding: '0.5rem 1rem',
                      marginLeft: '1rem',
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default NPCList;
