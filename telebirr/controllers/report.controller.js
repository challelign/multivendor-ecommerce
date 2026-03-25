const reportService = require("../service/report.service");

/**
 * GET /api/report/orders
 */
exports.getOrderReport = async (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;
    const orders = await reportService.getOrders({ status, startDate, endDate });
    res.json({ count: orders.length, orders });
  } catch (error) {
    console.error("Report Controller Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * GET /api/report/orders-summary
 */
exports.getOrderSummary = async (req, res) => {
  try {
    const summary = await reportService.getOrdersSummary();
    res.json(summary);
  } catch (error) {
    console.error("Report Summary Controller Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


exports.getNotificationReport = async (req, res) => {
  try {
    const {startDate, endDate } = req.query;
    const orders = await reportService.getPaymentNotifications({startDate, endDate });
    res.json({ count: orders.length, orders });
  } catch (error) {
    console.error("Report Controller Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};