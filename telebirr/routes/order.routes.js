const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller");
const queryOrderController = require("../controllers/queryOrder.controller");
router.post("/create/order", orderController.createOrder);
router.post("/query/order", queryOrderController.queryOrder);
module.exports = router;
