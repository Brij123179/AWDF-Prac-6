import React, { useState, useEffect, useCallback } from 'react';
import TaskStats from '../components/TaskStats';
import TaskForm from '../components/TaskForm';
import TaskFilters from '../components/TaskFilters';
import TaskList from '../components/TaskList';
import TaskEditModal from '../components/TaskEditModal';
import TaskDeleteConfirmModal from '../components/TaskDeleteConfirmModal';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const TasksPage = ({ addToast, setApiStatus }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  // Edit Modal State
  const [editingTask, setEditingTask] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Delete Confirmation Modal State
  const [deletingTask, setDeletingTask] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch tasks from Node/Express API (MongoDB backed)
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/tasks');
      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}: Failed to load tasks from MongoDB backend.`);
      }

      const resData = await response.json();
      if (resData.success) {
        setTasks(resData.data);
        setApiStatus({ online: true });
      } else {
        throw new Error(resData.error?.message || 'Failed to fetch tasks.');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.message || 'Server connection failed. Ensure Express backend on port 5000 is running.');
      setApiStatus({ online: false });
    } finally {
      setLoading(false);
    }
  }, [setApiStatus]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Supplementary Problem #1: OPTIMISTIC UI UPDATE FOR TASK CREATION
  const handleCreateTask = async (taskPayload) => {
    setIsSubmitting(true);

    // 1. Create a temporary optimistic task object
    const tempId = `temp-${Date.now()}`;
    const optimisticTask = {
      _id: tempId,
      ...taskPayload,
      createdAt: new Date().toISOString(),
      isOptimistic: true
    };

    // 2. Immediately update UI state before server confirmation
    setTasks((prevTasks) => [optimisticTask, ...prevTasks]);
    addToast('Task added optimistically! Saving to database...', 'success');

    try {
      // 3. Perform backend API request
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskPayload)
      });

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        throw new Error(resData.error?.message || 'Failed to create task in MongoDB');
      }

      const savedTask = resData.data;

      // 4. Server confirmed: Replace optimistic task with actual MongoDB document
      setTasks((prevTasks) =>
        prevTasks.map((t) => (t._id === tempId ? savedTask : t))
      );

      addToast('Task confirmed and saved to MongoDB!', 'success');
      return true;
    } catch (err) {
      console.error('Optimistic create error:', err);

      // 5. Server error: Rollback optimistic task from state
      setTasks((prevTasks) => prevTasks.filter((t) => t._id !== tempId));
      addToast(`Creation failed: ${err.message}. Changes rolled back.`, 'error');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Toggle Completion
  const handleToggleComplete = async (taskId, newCompletedStatus) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: newCompletedStatus })
      });

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        throw new Error(resData.error?.message || 'Failed to update completion status');
      }

      setTasks((prev) =>
        prev.map((t) => (t._id === taskId ? { ...t, completed: newCompletedStatus } : t))
      );
      addToast(
        newCompletedStatus ? 'Task marked as completed' : 'Task marked as active',
        'success'
      );
    } catch (err) {
      console.error('Toggle error:', err);
      addToast(err.message || 'Failed to update task status', 'error');
    }
  };

  // Handle Task Update via Modal
  const handleSaveEdit = async (taskId, updateData) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      });

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        throw new Error(resData.error?.message || 'Failed to update task');
      }

      addToast('Task updated in MongoDB successfully!', 'success');
      await fetchTasks();
      return true;
    } catch (err) {
      console.error('Update error:', err);
      addToast(err.message || 'Error updating task', 'error');
      return false;
    }
  };

  // Supplementary Problem #2: CONFIRMATION DIALOG BEFORE DELETING TASK
  const handleOpenDeleteModal = (task) => {
    setDeletingTask(task);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async (taskId) => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE'
      });

      const resData = await response.json();

      if (!response.ok || !resData.success) {
        throw new Error(resData.error?.message || 'Failed to delete task from database');
      }

      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      addToast('Task permanently deleted from MongoDB', 'success');
      setIsDeleteModalOpen(false);
      setDeletingTask(null);
    } catch (err) {
      console.error('Delete error:', err);
      addToast(err.message || 'Error deleting task', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  // Handle Seed Sample Tasks
  const handleSeedTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/tasks/seed', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const resData = await response.json();

      if (resData.success) {
        addToast(resData.message || 'Sample tasks loaded into MongoDB', 'success');
        await fetchTasks();
      } else {
        throw new Error(resData.error?.message || 'Failed to seed sample tasks');
      }
    } catch (err) {
      addToast(err.message || 'Error seeding tasks', 'error');
      setLoading(false);
    }
  };

  // Filter tasks based on search and selected options
  const filteredTasks = tasks.filter((t) => {
    // Status Filter
    if (statusFilter === 'active' && t.completed) return false;
    if (statusFilter === 'completed' && !t.completed) return false;

    // Priority Filter
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;

    // Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = t.title && t.title.toLowerCase().includes(q);
      const matchDesc = t.description && t.description.toLowerCase().includes(q);
      return matchTitle || matchDesc;
    }

    return true;
  });

  return (
    <div className="tasks-page">
      <div className="page-header">
        <h1 className="page-title">
          Full-Stack <span className="gradient-text">Task Manager</span>
        </h1>
        <p className="page-subtitle">
          React Frontend UI connected to Node/Express REST API with real-time MongoDB Mongoose persistence.
        </p>
      </div>

      {/* Top Metrics Cards */}
      <TaskStats tasks={tasks} />

      {/* Main Grid Layout: Task Form + Task Display List */}
      <div className="task-grid-container">
        {/* Left Column: Form */}
        <TaskForm onTaskCreated={handleCreateTask} isSubmitting={isSubmitting} />

        {/* Right Column: Filters + List */}
        <div>
          <TaskFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            onRefresh={fetchTasks}
            isLoading={loading}
          />

          {loading ? (
            <Spinner message="Fetching task documents from MongoDB cluster..." />
          ) : error ? (
            <ErrorMessage message={error} onRetry={fetchTasks} />
          ) : (
            <TaskList
              tasks={filteredTasks}
              onToggleComplete={handleToggleComplete}
              onEdit={(task) => {
                setEditingTask(task);
                setIsEditModalOpen(true);
              }}
              onDeleteRequest={handleOpenDeleteModal}
              onSeed={handleSeedTasks}
            />
          )}
        </div>
      </div>

      {/* Task Edit Modal */}
      <TaskEditModal
        task={editingTask}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveEdit}
      />

      {/* Supplementary #2: Custom Delete Confirmation Dialog Modal */}
      <TaskDeleteConfirmModal
        task={deletingTask}
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingTask(null);
        }}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default TasksPage;
