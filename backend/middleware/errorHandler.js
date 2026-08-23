/**
 * Handles requests to endpoints that do not exist
 */
export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    error: {
      message: `Cannot ${req.method} ${req.originalUrl} - Endpoint not found`,
      statusCode: 404
    }
  });
};

/**
 * Global Exception and Mongoose Validation Error Handler
 */
export const globalErrorHandler = (err, req, res, next) => {
  console.error(`💥 [Error Handler]:`, err);

  // Mongoose CastError (invalid ObjectId format)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: {
        message: `Invalid ID format '${err.value}'`,
        statusCode: 400
      }
    });
  }

  // Mongoose Schema Validation Error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((el) => el.message);
    return res.status(400).json({
      success: false,
      error: {
        message: `Validation Failed: ${messages.join(', ')}`,
        statusCode: 400,
        details: messages
      }
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error: {
      message: err.message || 'Internal Server Error',
      statusCode: statusCode
    }
  });
};
