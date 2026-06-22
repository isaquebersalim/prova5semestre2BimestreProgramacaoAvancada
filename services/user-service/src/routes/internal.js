const express = require("express");

function createInternalRouter({ controller, internalAuth }) {
  const router = express.Router();

  router.use(internalAuth);
  router.get("/users/credentials", controller.findCredentialsByEmail);

  return router;
}

module.exports = { createInternalRouter };
