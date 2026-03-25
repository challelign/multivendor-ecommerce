const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Order = sequelize.define(
  "Order",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    order_request_id: {
      type: DataTypes.STRING,
      unique: true,
    },
    merch_order_id: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },

    currency: {
      type: DataTypes.STRING,
      defaultValue: "ETB",
    },

    prepay_id: {
      type: DataTypes.STRING,
    },

    checkout_url: {
      type: DataTypes.TEXT,
    },

    status: {
      type: DataTypes.ENUM(
        "INITIATED",
        "PENDING",
        "SUCCESS",
        "FAILED"
      ),
      defaultValue: "INITIATED",
    },

    raw_request: {
      type: DataTypes.JSONB,
    },

    raw_response: {
      type: DataTypes.JSONB,
    },
  },
  {
    tableName: "orders",
    timestamps: true,
  }
);

module.exports = Order;