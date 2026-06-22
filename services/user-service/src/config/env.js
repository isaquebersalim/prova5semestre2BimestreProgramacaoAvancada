const path = require("node:path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, "../../../../.env") });

const env = {
  port: Number(process.env.USER_SERVICE_PORT || 3001),
  jwtSecret: process.env.JWT_SECRET || "development-jwt-secret",
  internalApiKey: process.env.INTERNAL_API_KEY || "development-internal-key",
  corsOrigins: process.env.CORS_ORIGINS || "*",
  usersFile:
    process.env.USERS_FILE ||
    path.resolve(__dirname, "../../data/users.json"),
};

module.exports = { env };

