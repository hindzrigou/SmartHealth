// Check if user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  
  return res.status(401).json({
    error: true,
    message: 'Authentication required. Please login.'
  });
};

// Check if user has specific role
const hasRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        error: true,
        message: 'Authentication required'
      });
    }
    
    const userRole = req.session.role;
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        error: true,
        message: 'Access forbidden. Insufficient permissions.'
      });
    }
    
    next();
  };
};

module.exports = { isAuthenticated, hasRole };