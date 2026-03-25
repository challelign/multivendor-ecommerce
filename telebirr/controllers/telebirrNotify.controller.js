const paymentService = require("../service/payment.service");
exports.telebirrNotify = async (req, res) => {
  try {
    await paymentService.handleTelebirrNotify(req.body);
    return res.status(200).json({ message: "OK" });
  } catch (err) {
    console.error("Notify error:", err);
    return res.status(200).json({ message: "OK" });
  }
};
