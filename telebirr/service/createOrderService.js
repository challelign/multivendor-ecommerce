const applyFabricToken = require("./applyFabricTokenService");
const tools = require("../utils/tools");
const config = require("../config/config");
var request = require("request");
 const {Order} = require("../models");
exports.createOrder = async (req, res) => {
  try {
  const {title, amount,orderId } = req.body;
  let applyFabricTokenResult = await applyFabricToken();
  let fabricToken = applyFabricTokenResult.token;
  let order_request_id=orderId;
    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ message: "Invalid title" });
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }
 if (!fabricToken) {
      return res.status(500).json({ error: "Failed to get Telebirr token" });
    }
  let createOrderResult = await exports.requestCreateOrder(
    fabricToken,
    title,
    amount
  );
let prepayId = createOrderResult.biz_content.prepay_id;
let merch_order_id = createOrderResult.biz_content.merch_order_id;
if (!createOrderResult || !createOrderResult.biz_content?.prepay_id) {
      return res.status(500).json({ message: "Failed to create order with Telebirr" });
    }
const checkOutUrl= createCheckoutUrl(prepayId);
 await Order.create({
    merch_order_id,
    title,
    amount,
    order_request_id, //orderId
    prepay_id: prepayId,
    checkout_url: checkOutUrl,
    status: "PENDING",
    raw_request: req.body,
    raw_response: createOrderResult,
  });
// Return URL to frontend
res.json({
  checkOutUrl
});
}
catch (error) {
  console.log(error);
  return res.status(500).json({ error: "Internal Server Error" });
  }
};

exports.requestCreateOrder = async (fabricToken, title, amount) => {
  return new Promise((resolve) => {
    let reqObject = createRequestObject(title, amount);
    var options = {
      method: "POST",
      url: config.baseUrl + "/payment/v1/merchant/preOrder",
      headers: {
        "Content-Type": "application/json",
        "X-APP-Key": config.fabricAppId,
        Authorization: fabricToken,
      },
      rejectUnauthorized: false, //add when working with https sites
      requestCert: false, //add when working with https sites
      agent: false, //add when working with https sites
      body: JSON.stringify(reqObject),
    };

    request(options, function (error, response) {
      if (error) throw new Error(error);
      let result = JSON.parse(response.body);
      resolve(result);
    });
  });
};

function createRequestObject(title, amount) {
  let req = {
    timestamp: tools.createTimeStamp(),
    nonce_str: tools.createNonceStr(),
    method: "payment.preorder",
    version: config.version,
  };
  let biz = {
    notify_url:config.notifyUrl,
    appid: config.merchantAppId,
    merch_code: config.merchantCode,
    merch_order_id: createMerchantOrderId(),
    trade_type:config.tradeType,
    title: title,
    total_amount:String(amount),
    trans_currency: config.currency,
    timeout_express: "120m",
    business_type: config.businessType,
    payee_identifier: config.merchantCode,
    payee_identifier_type: "04",
    payee_type: "5000",
    redirect_url: config.redirectUrl,
    callback_info: config.callback_info,
  };
  req.biz_content = biz;
  req.sign = tools.signRequestObject(req);
  req.sign_type = config.signType;
  //console.log(req);
  return req;
}

function createMerchantOrderId() {
  return new Date().getTime() + "";
}

function createRawRequest(prepayId) {
  let map = {
    appid: config.merchantAppId,
    merch_code: config.merchantCode,
    nonce_str: tools.createNonceStr(),
    prepay_id: prepayId,
    timestamp: tools.createTimeStamp(),
  };
  let sign = tools.signRequestObject(map);
  // order by ascii in array
  let rawRequest = [
    "appid=" + map.appid,
    "merch_code=" + map.merch_code,
    "nonce_str=" + map.nonce_str,
    "prepay_id=" + map.prepay_id,
    "timestamp=" + map.timestamp,
    "sign=" + sign,
    `sign_type=${config.signType}`,
  ].join("&");
  return rawRequest;
}

function createCheckoutUrl(prepayId){
  let rawRequest = createRawRequest(prepayId);
  return config.webBaseUrl + rawRequest + config.webExtraParams;
}

