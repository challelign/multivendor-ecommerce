 const { sequelize, Order, PaymentNotification } = require("../models");
const { confirmReservation } = require("./reservation.service");
 exports.handleTelebirrNotify = async (payload) => {
  return sequelize.transaction(async (t) => {
    const exists = await PaymentNotification.findOne({
      where: {
        merch_order_id: payload.merch_order_id,
        trans_id: payload.trans_id,
      },
      transaction: t,
    });
    if (!exists) {
      await PaymentNotification.create(
        {
          merch_order_id: payload.merch_order_id,
          payment_order_id: payload.payment_order_id,
          trans_id: payload.trans_id,
          trade_status: payload.trade_status,
          raw_payload: payload,
        },
        { transaction: t }
      );
    }

    const order = await Order.findOne({
      where: { merch_order_id: payload.merch_order_id },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });

    if (!order) return;

    if (order.status !== "SUCCESS") {
      order.status =
        payload.trade_status === "Completed"
          ? "SUCCESS"
          : "FAILED";
      await order.save({ transaction: t });
    }

    if (payload.trade_status === "Completed" && order) {
    setImmediate(() => {
      confirmReservation({
        reservationId: order.order_request_id,
        paymentRef: payload.trans_id
      });
    });
  }
  });
};
