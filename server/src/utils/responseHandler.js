export function successResponse(res, data, status = 200) {
  return res.status(status).json(data);
}

export function errorResponse(res, message, status = 400) {
  return res.status(status).json({ message });
}


