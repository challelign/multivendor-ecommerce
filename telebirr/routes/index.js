const express = require("express");
const router = express.Router();
// Import all route files
const authRoutes = require("./auth.routes");
const orderRoutes = require("./order.routes");
const notifyRoutes = require("./notify.routes");
const reportRoutes = require("./report.routes");
// Use them under their respective base paths
router.use("/auth",authRoutes);
router.use("/order",orderRoutes);
router.use("/notify",notifyRoutes);
router.use("/report",reportRoutes);
module.exports = router;
