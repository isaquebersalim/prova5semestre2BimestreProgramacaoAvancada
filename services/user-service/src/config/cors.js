function createCorsOptions(originsValue) {
  if (originsValue === "*") {
    return { origin: "*" };
  }

  const allowedOrigins = originsValue
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return {
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      const error = new Error("Origem não permitida pelo CORS.");
      error.statusCode = 403;
      return callback(error);
    },
  };
}

module.exports = { createCorsOptions };

