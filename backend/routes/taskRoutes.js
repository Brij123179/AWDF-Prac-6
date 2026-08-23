import express from 'express';
import { taskController } from '../controllers/taskController.js';

const router = express.Router();

// Task CRUD Routes
router.get('/', taskController.getAllTasks);
router.post('/', taskController.createTask);
router.post('/seed', taskController.seedTasks);
router.get('/:id', taskController.getTaskById);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export default router;
