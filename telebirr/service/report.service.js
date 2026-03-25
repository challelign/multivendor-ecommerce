const { Order,PaymentNotification } = require("../models");
const { Op } = require("sequelize");

/**
 * Fetch orders with optional filters
 * @param {Object} filters - status, startDate, endDate
 * @returns {Promise<Array>} orders
 */
exports.getPaymentNotifications = async (filters = {}) => {
  const { startDate, endDate } = filters;
  let where = {};
  if (startDate || endDate) {
    where.createdAt = {};
    if (startDate) where.createdAt[Op.gte] = new Date(startDate);
    if (endDate) where.createdAt[Op.lte] = new Date(endDate);
  }
  const notifications = await PaymentNotification.findAll({
    where,
    order: [["createdAt", "DESC"]],
  });

  return notifications;
};

/**
 * Optional: Get summary report
 * @returns {Promise<Object>}
 */
exports.getOrdersSummary = async () => {
  const totalOrders = await Order.count();
  const totalSuccess = await Order.count({ where: { status: "SUCCESS" } });
  const totalFailed = await Order.count({ where: { status: "FAILED" } });
  const totalRevenue = await Order.sum("amount", { where: { status: "SUCCESS" } });
  return {
    totalOrders,
    totalSuccess,
    totalFailed,
    totalRevenue,
  };
};

exports.getOrders = async (filters = {}) => {
  const { status, startDate, endDate } = filters;

  let where = {};

  if (status) {
    where.status = status.toUpperCase();
  }

  if (startDate || endDate) {
    where.createdAt = {};
    if (startDate) where.createdAt[Op.gte] = new Date(startDate);
    if (endDate) where.createdAt[Op.lte] = new Date(endDate);
  }
  const orders = await Order.findAll({
    where,
    order: [["createdAt", "DESC"]],
  });

  return orders;
};