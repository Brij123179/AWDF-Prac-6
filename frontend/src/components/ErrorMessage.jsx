import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-banner">
      <AlertTriangle size={24} style={{ color: 'var(--accent-rose)', flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <h4 style={{ color: 'var(--accent-rose)', marginBottom: '0.2rem' }}>API Connection Error</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{message}</p>
      </div>
      {onRetry && (
        <button type="button" className="btn btn-danger btn-sm" onClick={onRetry}>
          <RefreshCw size={14} /> Retry API Request
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
