// Custom 404 handler for unmatched routes
// Returns JSON 404 response instead of default HTML
const notFound = (req, res, next) => {
  res.status(404).json({
    message: 'Route not found',
  });
};

export default notFound;
