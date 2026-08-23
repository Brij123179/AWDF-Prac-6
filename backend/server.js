import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { requestLogger } from './middleware/logger.js';
import { validateContentType } from './middleware/validateContentType.js';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandler.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Global Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(validateContentType);
app.use(requestLogger);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    service: 'Practical 6 Express & MongoDB Backend',
    database: 'MongoDB (taskdb_p6)',
    timestamp: new Date().toISOString()
  });
});

// Mounting Task API Routes
app.use('/api/tasks', taskRoutes);

// Error Handling Middlewares
app.use(notFoundHandler);
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`
🚀 Practical 6 Backend Server running on http://localhost:${PORT}
🍃 Connected to MongoDB 'taskdb_p6' via Mongoose ODM
📋 Task REST Endpoints: http://localhost:${PORT}/api/tasks
  `);
});

export default app;
