const express = require("express");

function createUserRouter({ controller, authenticate }) {
  const router = express.Router();

  router.post("/", controller.create);
  router.get("/", authenticate, controller.list);
  router.get("/:id", authenticate, controller.findById);

  return router;
}

module.exports = { createUserRouter };

