const { timingSafeEqual } = require("node:crypto");
const { AppError } = require("../errors/AppError");

function safelyEqual(firstValue, secondValue) {
  const first = Buffer.from(firstValue || "");
  const second = Buffer.from(secondValue || "");

  return (
    first.length === second.length && timingSafeEqual(first, second)
  );
}

function createInternalAuthMiddleware(internalApiKey) {
  return function internalAuth(req, res, next) {
    const providedKey = req.get("x-internal-api-key");

    if (!safelyEqual(providedKey, internalApiKey)) {
      return next(
        new AppError(
          "Acesso interno não autorizado.",
          401,
          "INVALID_INTERNAL_KEY",
        ),
      );
    }

    return next();
  };
}

module.exports = { createInternalAuthMiddleware };
