// Express 4-argument error-handling middleware
// Handles Mongoose ValidationError, duplicate key (11000), CastError, and generic 500s
const errorHandler = (err, req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  let statusCode = 500;
  let message = 'Server error';
  let errors = [];

  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    errors = Object.values(err.errors).map((val) => ({
      field: val.path,
      message: val.message,
    }));
  } else if (err.code === 11000) {
    // Mongoose duplicate key error
    statusCode = 409;
    message = 'Duplicate key error';
    // Extract the first duplicated field key
    const key = err.keyValue ? Object.keys(err.keyValue)[0] : null;
    if (key) {
      errors = [{ field: key, message: `${key} already exists` }];
    }
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource ID';
  }

  res.status(statusCode).json({
    message,
    ...(errors.length && { errors }),
  });
};

export default errorHandler;