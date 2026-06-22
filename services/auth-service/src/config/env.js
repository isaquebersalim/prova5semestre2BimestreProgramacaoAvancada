const path = require("node:path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, "../../../../.env") });

const env = {
  port: Number(process.env.AUTH_SERVICE_PORT || 3002),
  jwtSecret: process.env.JWT_SECRET || "development-jwt-secret",
  internalApiKey: process.env.INTERNAL_API_KEY || "development-internal-key",
  corsOrigins: process.env.CORS_ORIGINS || "*",
  userServiceUrl: process.env.USER_SERVICE_URL || "http://localhost:3001",
  tokenExpiresIn: process.env.JWT_EXPIRES_IN || "1h",
};

module.exports = { env };

