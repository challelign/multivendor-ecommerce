const { Order} = require("../models");
const applyFabricToken = require("../service/applyFabricTokenService");
const queryOrderService = require("../service/queryOrderService");

exports.queryOrder = async (req, res) => {
  try {
    const { merchOrderId } = req.body;
    if (!merchOrderId || typeof merchOrderId !== "string") {
      return res.status(400).json({ message: "Invalid merchOrderId" });
    }
    // Get Fabric Token
    const tokenResult = await applyFabricToken();
    const fabricToken = tokenResult.token;
    if (!fabricToken) {
      return res.status(500).json({ message: "Failed to get Telebirr token" });
    }

    // Call service to query order
    const result = await queryOrderService.queryOrder(merchOrderId, fabricToken);

    if (result.result !== "SUCCESS") {
      return res.status(400).json({ message: "Query failed", details: result.msg });
    }
    const bizContent = result.biz_content;
    // Update local order
    const order = await Order.findOne({ where: { merch_order_id: merchOrderId } });
    if (!order) return res.status(404).json({ message: "Order not found" });

    let newStatus;
    switch (bizContent.order_status) {
      case "PAY_SUCCESS":
        newStatus = "SUCCESS";
        break;
      case "PAY_FAILED":
      case "ORDER_CLOSED":
        newStatus = "FAILED";
        break;
      default:
        newStatus = "PENDING";
    }

    order.status = newStatus;
    await order.save();

    // Update seat reservations if payment succeeded
    // if (newStatus === "SUCCESS") {
    //   await SeatReservation.update(
    //     { reserved: true },
    //     { where: { order_id: merchOrderId, reserved: false } }
    //   );
    // }

    res.json({
      merchOrderId: bizContent.merch_order_id,
      paymentOrderId: bizContent.payment_order_id,
      totalAmount: bizContent.total_amount,
      tradeStatus: bizContent.order_status,
      localStatus: newStatus,
      trans_time: bizContent.trans_time,
      trans_id: bizContent.trans_id,
      trans_currency: bizContent.trans_currency,
    });
  } catch (error) {
    console.error("Query Order Controller Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
