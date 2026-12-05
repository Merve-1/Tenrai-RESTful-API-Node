import { errorResponse } from "../utils/apiResponse.js";

function errorHandler(error, req, res, next) {
  console.error("API ERROR:", error);

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      process.env.NODE_ENV === "development"
        ? error.message
        : statusCode === 500
          ? "Internal Server Error"
          : error.message,
    errors: null
  });
}

export default errorHandler;