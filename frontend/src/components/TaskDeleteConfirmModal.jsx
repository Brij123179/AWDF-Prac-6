import React from 'react';
import { AlertTriangle, Trash2, X, Loader2 } from 'lucide-react';

const TaskDeleteConfirmModal = ({ task, isOpen, onClose, onConfirm, isDeleting }) => {
  if (!isOpen || !task) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-card modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '440px' }}>
        <div className="modal-header">
          <h3 style={{ color: 'var(--accent-rose)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={20} /> Confirm Task Deletion
          </h3>
          <button type="button" className="icon-btn" onClick={onClose} disabled={isDeleting}>
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
          Are you sure you want to permanently delete <strong style={{ color: 'var(--text-main)' }}>"{task.title}"</strong> from MongoDB? This action cannot be undone.
        </p>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isDeleting}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={() => onConfirm(task._id)} disabled={isDeleting}>
            {isDeleting ? <Loader2 size={16} className="spin-icon" /> : <Trash2 size={16} />} Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDeleteConfirmModal;
