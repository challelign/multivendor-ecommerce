const createOrder = require("../service/createOrderService");
exports.createOrder = async (req, res) => {
  try {
    const result = await createOrder.createOrder(req, res);
    return res.status(200).send(result);
  } catch (error) {
    console.error("Error creating order:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
