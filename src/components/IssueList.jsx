import React from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import '../index.css';

const IssueList = ({ issues, setIssues, isAdmin = false }) => {
  const updateIssueStatus = (issueId, newStatus) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => 
        issue.id === issueId 
          ? { ...issue, status: newStatus } 
          : issue
      )
    );
  };

  const deleteIssue = (issueId) => {
    setIssues(prevIssues => prevIssues.filter(issue => issue.id !== issueId));
  };

  return (
    <div className="issue-list">
      <table style={{
        width: '100%',
        borderCollapse: 'collapse'
      }}>
        <thead>
          <tr style={{
            backgroundColor: '#f5f5f5'
          }}>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>Título</th>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>Descripción</th>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>Fecha</th>
            <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>Estado</th>
            {isAdmin && (
              <th style={{ padding: '0.75rem', textAlign: 'left', border: '1px solid #ddd' }}>Acciones</th>
            )}
          </tr>
        </thead>
        <tbody>
          {issues.map(issue => (
            <tr key={issue.id}>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>{issue.title}</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>{issue.description}</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                {format(new Date(issue.date), 'dd/MM/yyyy', { locale: es })}
              </td>
              <td style={{ 
                padding: '0.75rem', 
                border: '1px solid #ddd',
                backgroundColor: 
                  issue.status === 'green' ? '#4CAF50' : 
                  issue.status === 'yellow' ? '#ffeb3b' : 
                  issue.status === 'red' ? '#f44336' : '#bdbdbd',
                fontWeight: 'bold'
              }}>
                {issue.status === 'green' ? 'Completado' : 
                 issue.status === 'yellow' ? 'En proceso' : 
                 issue.status === 'red' ? 'Imposible arreglo' : 'Asignado'}
              </td>
              {isAdmin && (
                <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => updateIssueStatus(issue.id, 'green')}
                      disabled={issue.status === 'green'}
                      style={{
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        padding: '0.3rem 0.6rem',
                        borderRadius: '3px',
                        cursor: issue.status === 'green' ? 'not-allowed' : 'pointer',
                        opacity: issue.status === 'green' ? 0.6 : 1
                      }}
                    >
                      Fin tarea
                    </button>
                    <button
                      onClick={() => updateIssueStatus(issue.id, 'yellow')}
                      disabled={issue.status === 'yellow'}
                      style={{
                        backgroundColor: '#ffeb3b',
                        color: 'black',
                        border: 'none',
                        padding: '0.3rem 0.6rem',
                        borderRadius: '3px',
                        cursor: issue.status === 'yellow' ? 'not-allowed' : 'pointer',
                        opacity: issue.status === 'yellow' ? 0.6 : 1
                      }}
                    >
                      Resuelve parcial
                    </button>
                    <button
                      onClick={() => updateIssueStatus(issue.id, 'red')}
                      disabled={issue.status === 'red'}
                      style={{
                        backgroundColor: '#f44336',
                        color: 'white',
                        border: 'none',
                        padding: '0.3rem 0.6rem',
                        borderRadius: '3px',
                        cursor: issue.status === 'red' ? 'not-allowed' : 'pointer',
                        opacity: issue.status === 'red' ? 0.6 : 1
                      }}
                    >
                      No posible arreglo
                    </button>
                    <button
                      onClick={() => deleteIssue(issue.id)}
                      style={{
                        backgroundColor: '#9E9E9E',
                        color: 'white',
                        border: 'none',
                        padding: '0.3rem 0.6rem',
                        borderRadius: '3px',
                        cursor: 'pointer'
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      
      {issues.length === 0 && (
        <p style={{ textAlign: 'center', padding: '1rem', color: '#666' }}>
          No hay avisos para mostrar
        </p>
      )}
    </div>
  );
};

export default IssueList;