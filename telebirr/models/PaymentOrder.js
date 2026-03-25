const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const PaymentOrder = sequelize.define(
  "PaymentOrder",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    prepay_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("INITIATED", "PENDING", "SUCCESS", "FAILED"),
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
    tableName: "payment_orders",
    timestamps: true,
  }
);

module.exports = PaymentOrder;
