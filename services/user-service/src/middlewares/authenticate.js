const jwt = require("jsonwebtoken");
const { AppError } = require("../errors/AppError");

function createAuthenticateMiddleware(jwtSecret) {
  return function authenticate(req, res, next) {
    const authorization = req.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return next(
        new AppError(
          "Token de autenticação não informado.",
          401,
          "TOKEN_REQUIRED",
        ),
      );
    }

    const token = authorization.slice("Bearer ".length).trim();

    try {
      req.auth = jwt.verify(token, jwtSecret, {
        algorithms: ["HS256"],
      });
      return next();
    } catch {
      return next(
        new AppError(
          "Token inválido ou expirado.",
          401,
          "INVALID_TOKEN",
        ),
      );
    }
  };
}

module.exports = { createAuthenticateMiddleware };

