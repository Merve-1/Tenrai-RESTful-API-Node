
export function successResponse(data, message = "Request successful") {
  return {
    success: true,
    message,
    data
  };
}

export function errorResponse(message, errors = null) {
  return {
    success: false,
    message,
    errors
  };
}
