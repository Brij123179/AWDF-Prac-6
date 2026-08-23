import Task from '../models/taskModel.js';

/**
 * Task Controller - Implements Mongoose model CRUD operations against MongoDB
 */
export const taskController = {
  /**
   * GET /api/tasks
   * Retrieve all tasks with optional filters (completed, priority, search)
   */
  getAllTasks: async (req, res, next) => {
    try {
      const { completed, priority, search } = req.query;
      const query = {};

      if (completed !== undefined && completed !== '') {
        query.completed = completed === 'true';
      }

      if (priority && priority !== 'all') {
        query.priority = priority.toLowerCase();
      }

      if (search && search.trim() !== '') {
        query.$or = [
          { title: { $regex: search.trim(), $options: 'i' } },
          { description: { $regex: search.trim(), $options: 'i' } }
        ];
      }

      const tasks = await Task.find(query).sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/tasks/:id
   */
  getTaskById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const task = await Task.findById(id);

      if (!task) {
        return res.status(404).json({
          success: false,
          error: {
            message: `Task with ID '${id}' not found`,
            statusCode: 404
          }
        });
      }

      res.status(200).json({
        success: true,
        data: task
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/tasks
   * Create a new task document in MongoDB
   */
  createTask: async (req, res, next) => {
    try {
      const { title, description, completed, priority } = req.body;

      const newTask = await Task.create({
        title,
        description,
        completed: completed !== undefined ? Boolean(completed) : false,
        priority: priority || 'medium'
      });

      res.status(201).json({
        success: true,
        message: 'Task created successfully in MongoDB',
        data: newTask
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * PUT /api/tasks/:id
   * Update task document by ID
   */
  updateTask: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { title, description, completed, priority } = req.body;

      const updateFields = {};
      if (title !== undefined) updateFields.title = title;
      if (description !== undefined) updateFields.description = description;
      if (completed !== undefined) updateFields.completed = Boolean(completed);
      if (priority !== undefined) updateFields.priority = priority;

      const updatedTask = await Task.findByIdAndUpdate(id, updateFields, {
        new: true,
        runValidators: true
      });

      if (!updatedTask) {
        return res.status(404).json({
          success: false,
          error: {
            message: `Task with ID '${id}' not found`,
            statusCode: 404
          }
        });
      }

      res.status(200).json({
        success: true,
        message: 'Task updated successfully in MongoDB',
        data: updatedTask
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * DELETE /api/tasks/:id
   * Remove task document from MongoDB
   */
  deleteTask: async (req, res, next) => {
    try {
      const { id } = req.params;
      const deletedTask = await Task.findByIdAndDelete(id);

      if (!deletedTask) {
        return res.status(404).json({
          success: false,
          error: {
            message: `Task with ID '${id}' not found`,
            statusCode: 404
          }
        });
      }

      res.status(200).json({
        success: true,
        message: `Task with ID '${id}' deleted successfully from MongoDB`,
        data: deletedTask
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/tasks/seed
   * Optional helper to seed initial task data if collection is empty
   */
  seedTasks: async (req, res, next) => {
    try {
      const count = await Task.countDocuments();
      if (count > 0) {
        return res.status(200).json({
          success: true,
          message: 'Database already contains tasks',
          count
        });
      }

      const sampleTasks = [
        {
          title: 'Complete Practical 6 Integration',
          description: 'Connect React UI frontend to Node/Express backend with MongoDB database persistence.',
          completed: true,
          priority: 'high'
        },
        {
          title: 'Setup Mongoose Schema & REST Endpoints',
          description: 'Implement Task schema, validation rules, CORS middleware, and HTTP route handlers.',
          completed: true,
          priority: 'medium'
        },
        {
          title: 'Verify End-to-End Persistence',
          description: 'Perform CRUD operations via UI and confirm state persists across browser reloads.',
          completed: false,
          priority: 'high'
        },
        {
          title: 'Review IBM Coursera Module 3 Concepts',
          description: 'Review full-stack flow, asynchronous fetch patterns, and loading/error handling.',
          completed: false,
          priority: 'low'
        }
      ];

      const inserted = await Task.insertMany(sampleTasks);
      res.status(201).json({
        success: true,
        message: 'Successfully seeded database with initial sample tasks',
        count: inserted.length,
        data: inserted
      });
    } catch (error) {
      next(error);
    }
  }
};
