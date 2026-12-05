
import { errorResponse } from "../utils/apiResponse.js";

function notFound(req, res) {
  res.status(404).json(
    errorResponse(`Route not found: ${req.method} ${req.originalUrl}`)
  );
}

export default notFound;
