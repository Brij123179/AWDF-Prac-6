/**
 * Express Middleware: Validates Content-Type header for POST/PUT requests
 */
export const validateContentType = (req, res, next) => {
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    const contentType = req.headers['content-type'];
    if (!contentType || !contentType.includes('application/json')) {
      return res.status(415).json({
        success: false,
        error: {
          message: 'Unsupported Media Type. Request body must be formatted as application/json',
          statusCode: 415
        }
      });
    }
  }
  next();
};
