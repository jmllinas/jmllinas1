import React, { useState, useEffect } from 'react';
import IssueList from '../components/IssueList';
import StatsPanel from '../components/StatsPanel';
import '../index.css';

const AdminDashboard = () => {
  // Mock data for issues
  const [issues, setIssues] = useState([
    {
      id: 1,
      title: 'Fuga de agua en cocina',
      description: 'Humedad detectada en pared de cocina',
      provider: 'LARES',
      date: new Date('2023-03-15'),
      status: 'yellow', // green, yellow, red
      priority: false,
      images: {
        before: null,
        after: null
      },
      video: null,
      voiceNote: null
    },
    {
      id: 2,
      title: 'Problema eléctrico sala',
      description: 'Interruptor no responde correctamente',
      provider: 'LINDES',
      date: new Date('2023-03-16'),
      status: 'green',
      priority: true,
      images: {
        before: null,
        after: null
      },
      video: null,
      voiceNote: null
    },
    {
      id: 3,
      title: 'Techo gotera',
      description: 'Reparación pendiente por parte de terceros',
      provider: 'ADEX',
      date: new Date('2023-03-14'),
      status: 'red',
      priority: false,
      images: {
        before: null,
        after: null
      },
      video: null,
      voiceNote: null
    }
  ]);

  // Mock data for providers
  const [providers] = useState({
    'VMZ LICONS': ['LARES', 'LINDES', 'ADEX', 'EONLINE', 'N&P', 'LOPEL', 'FINCEX'],
    'LINDES': ['VMZ', 'IMPER', 'J.P', 'TLL', 'AGUSTV', 'H STAY']
  });

  const [selectedProviderGroup, setSelectedProviderGroup] = useState('VMZ LICONS');
  const [selectedProvider, setSelectedProvider] = useState('LARES');
  const [showNewIssueForm, setShowNewIssueForm] = useState(false);

  // Filter issues by selected provider
  const filteredIssues = issues.filter(issue => issue.provider === selectedProvider);

  // Calculate stats
  const totalIssues = issues.length;
  const resolvedIssues = issues.filter(issue => issue.status === 'green').length;
  const pendingIssues = issues.filter(issue => issue.status !== 'green').length;
  
  // Calculate average resolution time (mock calculation)
  const avgResolutionTime = 530; // minutes

  return (
    <div className="admin-dashboard">
      <header style={{
        backgroundColor: '#2196F3',
        color: 'white',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1>Panel de Administración</h1>
        <button 
          onClick={() => setShowNewIssueForm(!showNewIssueForm)}
          style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Nuevo Aviso
        </button>
      </header>

      {/* New Issue Form */}
      {showNewIssueForm && (
        <div style={{
          backgroundColor: 'white',
          padding: '1rem',
          margin: '1rem',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3>Nuevo Aviso</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const newIssue = {
              id: issues.length + 1,
              title: formData.get('title'),
              description: formData.get('description'),
              provider: formData.get('provider'),
              date: new Date(),
              status: 'yellow',
              priority: formData.get('priority') === 'on',
              images: { before: null, after: null },
              video: null,
              voiceNote: null
            };
            setIssues([...issues, newIssue]);
            setShowNewIssueForm(false);
            e.target.reset();
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <input 
                type="text" 
                name="title" 
                placeholder="Título del aviso" 
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  marginBottom: '0.5rem'
                }}
              />
              <textarea 
                name="description" 
                placeholder="Descripción detallada" 
                required
                rows="3"
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  marginBottom: '0.5rem'
                }}
              ></textarea>
              <select 
                name="provider"
                required
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  marginBottom: '0.5rem'
                }}
              >
                {providers[selectedProviderGroup].map(provider => (
                  <option key={provider} value={provider}>{provider}</option>
                ))}
              </select>
              <label style={{ display: 'flex', alignItems: 'center' }}>
                <input type="checkbox" name="priority" /> Prioritario
              </label>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                type="submit"
                style={{
                  backgroundColor: '#4CAF50',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Crear
              </button>
              <button 
                type="button"
                onClick={() => setShowNewIssueForm(false)}
                style={{
                  backgroundColor: '#f44336',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stats Panel */}
      <StatsPanel 
        total={totalIssues} 
        resolved={resolvedIssues} 
        pending={pendingIssues} 
        avgTime={avgResolutionTime} 
      />

      {/* Provider Group Tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '2px solid #ddd',
        backgroundColor: '#f5f5f5'
      }}>
        {Object.keys(providers).map(group => (
          <button
            key={group}
            onClick={() => {
              setSelectedProviderGroup(group);
              setSelectedProvider(providers[group][0]);
            }}
            className={selectedProviderGroup === group ? 'active-tab' : ''}
            style={{
              padding: '1rem 2rem',
              border: 'none',
              backgroundColor: selectedProviderGroup === group ? '#2196F3' : '#f5f5f5',
              color: selectedProviderGroup === group ? 'white' : 'black',
              cursor: 'pointer',
              fontWeight: selectedProviderGroup === group ? 'bold' : 'normal'
            }}
          >
            {group}
          </button>
        ))}
      </div>

      {/* Provider Tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid #ddd',
        backgroundColor: '#e0e0e0'
      }}>
        {providers[selectedProviderGroup].map(provider => {
          // Check if this provider has any pending issues to show flashing alert
          const hasPending = issues.some(issue => 
            issue.provider === provider && issue.status !== 'green'
          );
          
          return (
            <button
              key={provider}
              onClick={() => setSelectedProvider(provider)}
              className={`${selectedProvider === provider ? 'active-tab' : ''} ${hasPending ? 'flash-alert' : ''}`}
              style={{
                padding: '0.75rem 1.5rem',
                border: 'none',
                backgroundColor: selectedProvider === provider ? '#424242' : '#e0e0e0',
                color: selectedProvider === provider ? 'white' : 'black',
                cursor: 'pointer',
                fontWeight: selectedProvider === provider ? 'bold' : 'normal',
                position: 'relative'
              }}
            >
              {provider}
              {hasPending && (
                <span style={{
                  position: 'absolute',
                  top: '5px',
                  right: '5px',
                  width: '10px',
                  height: '10px',
                  backgroundColor: 'red',
                  borderRadius: '50%'
                }}></span>
              )}
            </button>
          );
        })}
      </div>

      {/* Issue List */}
      <div style={{ padding: '1rem' }}>
        <h2>Avisos para {selectedProvider}</h2>
        <IssueList issues={filteredIssues} setIssues={setIssues} isAdmin={true} />
      </div>
    </div>
  );
};

export default AdminDashboard;