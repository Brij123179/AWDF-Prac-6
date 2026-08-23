import React from 'react';
import { Search, RefreshCw } from 'lucide-react';

const TaskFilters = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  onRefresh,
  isLoading
}) => {
  return (
    <div className="glass-card filters-bar">
      {/* Search Input */}
      <div className="search-wrapper">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          className="form-input search-input"
          placeholder="Search task title or description..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Completion Status Filter Buttons */}
      <div className="filter-group">
        <button
          type="button"
          className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
          onClick={() => setStatusFilter('all')}
        >
          All Status
        </button>
        <button
          type="button"
          className={`filter-btn ${statusFilter === 'active' ? 'active' : ''}`}
          onClick={() => setStatusFilter('active')}
        >
          Active
        </button>
        <button
          type="button"
          className={`filter-btn ${statusFilter === 'completed' ? 'active' : ''}`}
          onClick={() => setStatusFilter('completed')}
        >
          Completed
        </button>
      </div>

      {/* Priority Dropdown */}
      <div className="filter-group">
        <select
          className="form-select"
          style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem', width: 'auto' }}
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onRefresh}
          disabled={isLoading}
          title="Re-fetch tasks from MongoDB"
        >
          <RefreshCw size={14} className={isLoading ? 'spin-icon' : ''} />
        </button>
      </div>
    </div>
  );
};

export default TaskFilters;
