const express = require("express");
const router = express.Router();
const reportController = require("../controllers/report.controller");
router.get("/get-orders", reportController.getOrderReport);
router.get("/get-notifications", reportController.getNotificationReport);
router.get("/orders-summary", reportController.getOrderSummary);
module.exports = router;