
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const PaymentNotification = sequelize.define(
  "PaymentNotification",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    merch_order_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    payment_order_id: {
      type: DataTypes.STRING,
    },

    trans_id: {
      type: DataTypes.STRING,
    },

    total_amount: {
      type: DataTypes.DECIMAL(10, 2),
    },

    currency: {
      type: DataTypes.STRING,
    },

    trade_status: {
      type: DataTypes.STRING, // Completed, Failed, etc.
    },

    notify_time: {
      type: DataTypes.STRING,
    },

    trans_end_time: {
      type: DataTypes.STRING,
    },

    sign: {
      type: DataTypes.TEXT,
    },

    sign_type: {
      type: DataTypes.STRING,
    },

    raw_payload: {
      type: DataTypes.JSONB, // FULL CALLBACK BODY
    },
  },
  {
    tableName: "payment_notifications",
    timestamps: true,
  }
);

module.exports = PaymentNotification;
