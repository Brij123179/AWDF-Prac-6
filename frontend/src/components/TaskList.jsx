import React from 'react';
import TaskCard from './TaskCard';
import { Inbox, Database } from 'lucide-react';

const TaskList = ({ tasks, onToggleComplete, onEdit, onDeleteRequest, onSeed }) => {
  if (tasks.length === 0) {
    return (
      <div className="glass-card empty-state">
        <div className="empty-icon">
          <Inbox size={48} style={{ color: 'var(--accent-indigo)' }} />
        </div>
        <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>No Tasks Found</h3>
        <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Your MongoDB collection is empty or no tasks match your current filter parameters.
        </p>
        {onSeed && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={onSeed}>
            <Database size={14} /> Seed Sample Tasks into Database
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="tasks-list-grid">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDeleteRequest={onDeleteRequest}
        />
      ))}
    </div>
  );
};

export default TaskList;
