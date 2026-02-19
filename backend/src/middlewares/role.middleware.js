export const roleMiddleware = (role) => (req, res, next) => {

  if (!req.user){
    return res.status(401).json({ message: "Unauthorized" });
  } 

  if (req.user.role !== role){
    return res.status(403).json({ message: "Forbidden: Access denied" });
  }
  next();
};

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied. Admin only.",
      });
    }
    next();
  };
};
