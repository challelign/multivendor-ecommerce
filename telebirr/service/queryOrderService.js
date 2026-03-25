const request = require("request-promise-native");
const tools = require("../utils/tools");
const config = require("../config/config");
exports.queryOrder = async (merchOrderId, fabricToken) => {
  if (!merchOrderId) throw new Error("Missing merchOrderId");
  if (!fabricToken) throw new Error("Missing fabricToken");
  const reqObject = {
    timestamp: tools.createTimeStamp(),
    nonce_str: tools.createNonceStr(),
    method: "payment.queryorder",
    version: config.version,
    sign_type: config.signType,
    biz_content: {
      appid: config.merchantAppId,
      merch_code: config.merchantCode,
      merch_order_id: merchOrderId,
    },
  };
  reqObject.sign = tools.signRequestObject(reqObject);
  const options = {
    method: "POST",
    url: `${config.baseUrl}/payment/v1/merchant/queryOrder`,
    headers: {
      "Content-Type": "application/json",
      "X-APP-Key": config.fabricAppId,
      Authorization: fabricToken,
    },
    body: JSON.stringify(reqObject),
    rejectUnauthorized: false,
  };
  const response = await request(options);
  return JSON.parse(response);
};
