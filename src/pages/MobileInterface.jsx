import React, { useState, useEffect } from 'react';
import '../index.css';

const MobileInterface = () => {
  // Mock data for worker's assigned issues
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
      status: 'assigned', // newly assigned to worker
      priority: true,
      images: {
        before: null,
        after: null
      },
      video: null,
      voiceNote: null
    }
  ]);

  // Filter only issues assigned to this worker
  const workerIssues = issues.filter(issue => 
    issue.status === 'assigned' || issue.status === 'yellow' || issue.status === 'red'
  );

  const updateIssueStatus = (issueId, newStatus) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => 
        issue.id === issueId 
          ? { ...issue, status: newStatus } 
          : issue
      )
    );
  };

  const handleAccept = (issueId) => {
    updateIssueStatus(issueId, 'yellow');
  };

  const handleReject = (issueId) => {
    // When rejected, change status back to 'pending' so admin can reassign
    updateIssueStatus(issueId, 'pending');
  };

  const handleComplete = (issueId) => {
    updateIssueStatus(issueId, 'green');
  };

  return (
    <div className="mobile-interface mobile-view">
      <header style={{
        backgroundColor: '#2196F3',
        color: 'white',
        padding: '1rem',
        textAlign: 'center'
      }}>
        <h1>Panel de Reparador</h1>
      </header>

      <div style={{ marginTop: '1rem' }}>
        <h2>Sus Avisos Asignados</h2>
        
        {workerIssues.length === 0 ? (
          <p>No tiene avisos asignados actualmente.</p>
        ) : (
          workerIssues.map(issue => (
            <div 
              key={issue.id} 
              className="whatsapp-style"
              style={{
                borderLeft: issue.priority ? '4px solid orange' : '4px solid transparent'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>{issue.title}</h3>
                <span style={{ fontSize: '0.8rem', color: '#666' }}>
                  {issue.date.toLocaleDateString()}
                </span>
              </div>
              
              <p>{issue.description}</p>
              
              <div style={{ 
                display: 'flex', 
                gap: '0.5rem', 
                marginTop: '1rem',
                flexWrap: 'wrap'
              }}>
                {issue.status === 'assigned' && (
                  <>
                    <button
                      onClick={() => handleAccept(issue.id)}
                      style={{
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      ACEPTO
                    </button>
                    <button
                      onClick={() => handleReject(issue.id)}
                      style={{
                        backgroundColor: '#f44336',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      RECHAZO
                    </button>
                  </>
                )}
                
                {(issue.status === 'yellow' || issue.status === 'red') && (
                  <button
                    onClick={() => handleComplete(issue.id)}
                    style={{
                      backgroundColor: '#2196F3',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    COMPLETAR
                    </button>
                )}
                
                <button
                  style={{
                    backgroundColor: '#FF9800',
                    color: 'white',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  CÁMARA
                </button>
                
                <button
                  style={{
                    backgroundColor: '#9C27B0',
                    color: 'white',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  MICRÓFONO
                </button>
              </div>
              
              <div style={{ 
                marginTop: '0.5rem', 
                fontSize: '0.8rem', 
                color: '#666',
                display: 'flex',
                gap: '1rem'
              }}>
                <span>Estado: 
                  <span 
                    className={`status-${issue.status}`} 
                    style={{ 
                      marginLeft: '0.5rem', 
                      padding: '0.2rem 0.5rem', 
                      borderRadius: '3px',
                      backgroundColor: 
                        issue.status === 'green' ? '#4CAF50' : 
                        issue.status === 'yellow' ? '#ffeb3b' : 
                        issue.status === 'red' ? '#f44336' : '#bdbdbd',
                      color: 'black'
                    }}
                  >
                    {issue.status === 'green' ? 'Completado' : 
                     issue.status === 'yellow' ? 'En proceso' : 
                     issue.status === 'red' ? 'Imposible arreglo' : 
                     issue.status === 'assigned' ? 'Asignado' : 'Pendiente'}
                  </span>
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MobileInterface;