const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const logger = require("../config/logger");
const { getClientIp } = require("../utils/ip.util");
exports.notify = async (req, res) => {
  try {
    const payload = req.body;
    logger.info("Telebirr Notify Received", {
      payload
    });
    console.log("================payload============");
    console.log(payload);
    // 1. Verify signature
    // const isValid = verifySignature(payload);
    // if (!isValid) {
    //   logger.warn("Invalid Telebirr signature", { payload });
    //   return res.status(400).json({ code: "FAIL", msg: "INVALID_SIGN" });
    // }

    // 2. Business validation
    if (payload.result !== "SUCCESS") {
      logger.warn("Payment failed", payload);
      return res.status(200).json({ code: "SUCCESS" });
    }

    const {
      merch_order_id,
      prepay_id
    } = payload.biz_content;

    // 3. Update order status (example)
    // await Order.update({ status: "PAID" }, { where: { merch_order_id } });

    logger.info("Payment successful", {
      merch_order_id,
      prepay_id
    });

    // 4. Acknowledge Telebirr
    return res.status(200).json({
      code: "SUCCESS",
      msg: "OK"
    });

  } catch (err) {
    logger.error("Notify handler error", err);
    return res.status(500).json({ code: "FAIL" });
  }
};

