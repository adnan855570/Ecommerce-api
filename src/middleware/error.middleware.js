const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";
  let errors = err.errors || [];

  if (err.code === "P2002") {
    statusCode = 409;
    message = "A record with that value already exists.";
  }

  if (err.code === "P2025") {
    statusCode = 404;
    message = "Record not found.";
  }

  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token.";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token has expired.";
  }

  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};

export default errorMiddleware;
