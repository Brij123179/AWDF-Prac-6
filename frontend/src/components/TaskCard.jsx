import React, { useState } from 'react';
import { Check, Edit2, Trash2, Calendar, Loader2, Clock } from 'lucide-react';

const TaskCard = ({ task, onToggleComplete, onEdit, onDeleteRequest }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggle = async () => {
    if (task.isOptimistic) return;
    setIsUpdating(true);
    await onToggleComplete(task._id, !task.completed);
    setIsUpdating(false);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Just now';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div
      className={`glass-card task-card ${task.completed ? 'completed-card' : ''}`}
      style={{
        opacity: task.isOptimistic ? 0.7 : task.completed ? 0.75 : 1,
        borderStyle: task.isOptimistic ? 'dashed' : 'solid'
      }}
    >
      <div>
        <div className="task-card-header">
          <h3 className="task-title">
            {task.title}
            {task.isOptimistic && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginLeft: '8px',
                  fontSize: '0.7rem',
                  color: 'var(--accent-amber)',
                  background: 'rgba(245, 158, 11, 0.15)',
                  padding: '2px 6px',
                  borderRadius: '4px'
                }}
              >
                <Clock size={10} className="spin-icon" /> Saving...
              </span>
            )}
          </h3>
          <span className={`priority-badge ${task.priority || 'medium'}`}>
            {task.priority || 'medium'}
          </span>
        </div>

        <p className="task-desc">
          {task.description || <em style={{ opacity: 0.6 }}>No description provided</em>}
        </p>
      </div>

      <div className="task-card-footer">
        <div className="task-date">
          <Calendar size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          {formatDate(task.createdAt)}
        </div>

        <div className="task-actions">
          {/* Toggle Complete Button */}
          <button
            type="button"
            className={`icon-btn ${task.completed ? 'completed' : ''}`}
            onClick={handleToggle}
            disabled={isUpdating || task.isOptimistic}
            title={task.completed ? 'Mark as active' : 'Mark as completed'}
            style={{ color: task.completed ? 'var(--accent-emerald)' : 'var(--text-muted)' }}
          >
            {isUpdating ? <Loader2 size={16} className="spin-icon" /> : <Check size={16} />}
          </button>

          {/* Edit Task Modal Trigger */}
          <button
            type="button"
            className="icon-btn"
            onClick={() => onEdit(task)}
            disabled={isUpdating || task.isOptimistic}
            title="Edit Task Details"
          >
            <Edit2 size={16} />
          </button>

          {/* Delete Task Button (Triggers Confirmation Modal) */}
          <button
            type="button"
            className="icon-btn danger"
            onClick={() => onDeleteRequest(task)}
            disabled={isUpdating || task.isOptimistic}
            title="Delete Task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
