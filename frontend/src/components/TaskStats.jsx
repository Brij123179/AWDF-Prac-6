import React from 'react';
import { Layers, CheckCircle2, Clock, Flame } from 'lucide-react';

const TaskStats = ({ tasks = [] }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter((t) => t.priority === 'high' && !t.completed).length;

  return (
    <div className="stats-grid">
      <div className="glass-card stat-card">
        <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-indigo)' }}>
          <Layers size={22} />
        </div>
        <div>
          <div className="stat-val">{total}</div>
          <div className="stat-lbl">Total Tasks</div>
        </div>
      </div>

      <div className="glass-card stat-card">
        <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-emerald)' }}>
          <CheckCircle2 size={22} />
        </div>
        <div>
          <div className="stat-val">{completed}</div>
          <div className="stat-lbl">Completed</div>
        </div>
      </div>

      <div className="glass-card stat-card">
        <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-amber)' }}>
          <Clock size={22} />
        </div>
        <div>
          <div className="stat-val">{pending}</div>
          <div className="stat-lbl">Pending</div>
        </div>
      </div>

      <div className="glass-card stat-card">
        <div className="stat-icon" style={{ background: 'rgba(244, 63, 94, 0.15)', color: 'var(--accent-rose)' }}>
          <Flame size={22} />
        </div>
        <div>
          <div className="stat-val">{highPriority}</div>
          <div className="stat-lbl">High Priority Active</div>
        </div>
      </div>
    </div>
  );
};

export default TaskStats;
