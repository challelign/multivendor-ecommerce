const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");

router.post("/apply/h5token", authController.applyH5Token);

module.exports = router;
