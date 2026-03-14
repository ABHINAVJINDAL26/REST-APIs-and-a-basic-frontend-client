const AppError = require("../utils/AppError");

const validateRequired = (fields) => (req, res, next) => {
  const missing = fields.filter((field) => req.body[field] === undefined || req.body[field] === null || req.body[field] === "");

  if (missing.length > 0) {
    return next(new AppError(`Missing required field(s): ${missing.join(", ")}`, 400));
  }

  next();
};

module.exports = { validateRequired };
