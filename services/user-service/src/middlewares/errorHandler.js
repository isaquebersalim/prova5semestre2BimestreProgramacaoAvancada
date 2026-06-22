function notFoundHandler(req, res) {
  res.status(404).json({
    error: "NOT_FOUND",
    message: `Rota ${req.method} ${req.originalUrl} não encontrada.`,
  });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const statusCode = error.statusCode || 500;

  if (statusCode >= 500) {
    console.error(error);
  }

  return res.status(statusCode).json({
    error: error.code || "INTERNAL_SERVER_ERROR",
    message:
      statusCode >= 500 ? "Erro interno do servidor." : error.message,
  });
}

module.exports = { errorHandler, notFoundHandler };

