import crypto from "crypto";
import https from "https";

// Helper function to make POST requests without rejecting unauthorized certs mapping to request's behavior
function httpsPost(
  urlStr: string,
  body: any,
  headers: Record<string, string>,
): Promise<any> {
  return new Promise((resolve, reject) => {
    const url = new URL(urlStr);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: "POST",
      headers,
      rejectUnauthorized: false,
    };

    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => {
        data += chunk;
      });
      res.on("end", () => {
        if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(new Error("Failed to parse response JSON: " + data));
          }
        } else {
          reject(new Error(`HTTP Error ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on("error", (e) => reject(e));
    req.write(JSON.stringify(body));
    req.end();
  });
}

// Fields not participating in signature
const excludeFields = [
  "sign",
  "sign_type",
  "header",
  "refund_info",
  "openType",
  "raw_request",
  "biz_content",
];

export function createTimeStamp() {
  return Math.round(Date.now() / 1000).toString();
}

// create a 32 length random string
export function createNonceStr() {
  const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let str = "";
  for (let i = 0; i < 32; i++) {
    const index = Math.floor(Math.random() * chars.length);
    str += chars[index];
  }
  return str;
}

export function signString(text: string, privateKey: string): string {
  // Telebirr API and legacy code specify 'SHA256withRSAandMGF1'
  // This corresponds to RSASSA-PSS padding with SHA256
  const sign = crypto.createSign("SHA256");
  sign.update(text);
  sign.end();

  const signature = sign.sign(
    {
      key: privateKey,
      padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
      // MGF1 with SHA256 typically uses digest length for the salt
      saltLength: crypto.constants.RSA_PSS_SALTLEN_DIGEST,
    },
    "base64",
  );

  return signature;
}

export function signRequestObject(requestObject: any, privateKey: string) {
  let fields: string[] = [];
  let fieldMap: Record<string, any> = {};

  for (let key in requestObject) {
    if (excludeFields.includes(key)) {
      continue;
    }
    fields.push(key);
    fieldMap[key] = requestObject[key];
  }

  // the fields in "biz_content" must Participating signature
  if (requestObject.biz_content) {
    let biz = requestObject.biz_content;
    for (let key in biz) {
      if (excludeFields.includes(key)) {
        continue;
      }
      fields.push(key);
      fieldMap[key] = biz[key];
    }
  }

  // sort by ascii
  fields.sort();

  let signStrList: string[] = [];
  for (let i = 0; i < fields.length; i++) {
    let key = fields[i];
    if (key) {
      signStrList.push(key + "=" + fieldMap[key]);
    }
  }
  let signOriginStr = signStrList.join("&");
  console.log("signOriginStr", signOriginStr);

  return signString(signOriginStr, privateKey);
}

export async function applyFabricToken() {
  const baseUrl = process.env.TELEBIRR_BASE_URL;
  const appId = process.env.TELEBIRR_FABRIC_APP_ID;
  const appSecret = process.env.TELEBIRR_APP_SECRET;

  if (!baseUrl || !appId || !appSecret) {
    throw new Error("Missing Telebirr configuration variables.");
  }

  const data = await httpsPost(
    `${baseUrl}/payment/v1/token`,
    { appSecret: appSecret },
    {
      "Content-Type": "application/json",
      "X-APP-Key": appId,
    },
  );

  return data;
}

export function createMerchantOrderId() {
  return Date.now().toString();
}

export function createRequestObject(
  title: string,
  amount: number | string,
  notifyUrl: string,
  merchantOrderId: string = createMerchantOrderId(),
) {
  const timestamp = createTimeStamp();
  const nonce_str = createNonceStr();

  let req: any = {
    timestamp,
    nonce_str,
    method: "payment.preorder",
    version: "1.0",
  };

  let biz = {
    notify_url: notifyUrl || process.env.TELEBIRR_NOTIFY_URL,
    appid: process.env.TELEBIRR_MERCHANT_APP_ID,
    merch_code: process.env.TELEBIRR_MERCHANT_CODE,
    merch_order_id: merchantOrderId,
    trade_type: "Checkout",
    title: title,
    total_amount: String(amount),
    trans_currency: "ETB",
    timeout_express: "120m",
    business_type: "BuyGoods",
    payee_identifier: process.env.TELEBIRR_MERCHANT_CODE,
    payee_identifier_type: "04",
    payee_type: "5000",
    redirect_url: process.env.TELEBIRR_REDIRECT_URL,
    callback_info: "From web",
  };

  req.biz_content = biz;

  // Format private key correctly if passed as single line from env
  let privateKey = process.env.TELEBIRR_PRIVATE_KEY || "";
  if (!privateKey.trim()) {
    throw new Error(
      "TELEBIRR_PRIVATE_KEY is missing from environment variables.",
    );
  }

  if (
    !privateKey.includes("-----BEGIN PRIVATE KEY-----") &&
    !privateKey.includes("-----BEGIN RSA PRIVATE KEY-----")
  ) {
    // If user forgot the PEM headers, add them
    privateKey = `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`;
  }
  // Convert literal '\n' string to actual newlines
  privateKey = privateKey.replace(/\\n/g, "\n");

  req.sign = signRequestObject(req, privateKey);
  req.sign_type = "SHA256WithRSA";

  return req;
}

export async function requestCreateOrder(
  fabricToken: string,
  title: string,
  amount: number | string,
  merchantOrderId: string,
) {
  const reqObject = createRequestObject(
    title,
    amount,
    process.env.TELEBIRR_NOTIFY_URL as string,
    merchantOrderId,
  );

  const baseUrl = process.env.TELEBIRR_BASE_URL;
  const appId = process.env.TELEBIRR_FABRIC_APP_ID;

  if (!baseUrl || !appId) {
    throw new Error("Missing Telebirr configuration variables.");
  }

  const data = await httpsPost(
    `${baseUrl}/payment/v1/merchant/preOrder`,
    reqObject,
    {
      "Content-Type": "application/json",
      "X-APP-Key": appId,
      Authorization: fabricToken,
    },
  );

  return data;
}

export function createRawRequest(prepayId: string) {
  let map = {
    appid: process.env.TELEBIRR_MERCHANT_APP_ID,
    merch_code: process.env.TELEBIRR_MERCHANT_CODE,
    nonce_str: createNonceStr(),
    prepay_id: prepayId,
    timestamp: createTimeStamp(),
  };

  let privateKey = process.env.TELEBIRR_PRIVATE_KEY || "";
  if (!privateKey.trim()) {
    throw new Error(
      "TELEBIRR_PRIVATE_KEY is missing from environment variables.",
    );
  }

  if (
    !privateKey.includes("-----BEGIN PRIVATE KEY-----") &&
    !privateKey.includes("-----BEGIN RSA PRIVATE KEY-----")
  ) {
    privateKey = `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`;
  }
  privateKey = privateKey.replace(/\\n/g, "\n");

  let sign = signRequestObject(map, privateKey);

  let rawRequest = [
    "appid=" + map.appid,
    "merch_code=" + map.merch_code,
    "nonce_str=" + map.nonce_str,
    "prepay_id=" + map.prepay_id,
    "timestamp=" + map.timestamp,
    "sign=" + sign,
    `sign_type=SHA256WithRSA`,
  ].join("&");

  return rawRequest;
}

export function createCheckoutUrl(prepayId: string) {
  let rawRequest = createRawRequest(prepayId);
  return (
    process.env.TELEBIRR_WEB_BASE_URL +
    rawRequest +
    "&version=1.0&trade_type=Checkout"
  );
}

/**
 * Query the status of a Telebirr order.
 */
export async function queryOrder(merchOrderId: string, fabricToken: string) {
  const timestamp = createTimeStamp();
  const nonce_str = createNonceStr();

  const reqObject: any = {
    timestamp,
    nonce_str,
    method: "payment.queryorder",
    version: "1.0",
    biz_content: {
      appid: process.env.TELEBIRR_MERCHANT_APP_ID,
      merch_code: process.env.TELEBIRR_MERCHANT_CODE,
      merch_order_id: merchOrderId,
    },
  };

  // Format private key correctly
  let privateKey = process.env.TELEBIRR_PRIVATE_KEY || "";
  if (!privateKey.trim()) {
    throw new Error(
      "TELEBIRR_PRIVATE_KEY is missing from environment variables.",
    );
  }
  if (
    !privateKey.includes("-----BEGIN PRIVATE KEY-----") &&
    !privateKey.includes("-----BEGIN RSA PRIVATE KEY-----")
  ) {
    privateKey = `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`;
  }
  privateKey = privateKey.replace(/\\n/g, "\n");

  reqObject.sign = signRequestObject(reqObject, privateKey);
  reqObject.sign_type = "SHA256WithRSA";

  const baseUrl = process.env.TELEBIRR_BASE_URL;
  const appId = process.env.TELEBIRR_FABRIC_APP_ID;

  const data = await httpsPost(
    `${baseUrl}/payment/v1/merchant/queryOrder`,
    reqObject,
    {
      "Content-Type": "application/json",
      "X-APP-Key": appId || "",
      Authorization: fabricToken,
    },
  );

  console.log("[QUERY_ORDER]", data);
  return data;
}

/**
 * Initiate a Mandate (InApp/Subscription) order request.
 */
export async function requestCreateMandateOrder(
  fabricToken: string,
  title: string,
  amount: number | string,
  contractNo: string,
  merchantOrderId: string = createMerchantOrderId(),
) {
  const timestamp = createTimeStamp();
  const nonce_str = createNonceStr();

  const reqObject: any = {
    timestamp,
    nonce_str,
    method: "payment.preorder",
    version: "1.0",
  };

  const biz = {
    notify_url: process.env.TELEBIRR_NOTIFY_URL,
    trade_type: "InApp",
    appid: process.env.TELEBIRR_MERCHANT_APP_ID,
    merch_code: process.env.TELEBIRR_MERCHANT_CODE,
    merch_order_id: merchantOrderId,
    title: title,
    total_amount: String(amount),
    trans_currency: "ETB",
    timeout_express: "120m",
    payee_identifier: process.env.TELEBIRR_MERCHANT_CODE,
    payee_identifier_type: "04",
    payee_type: "5000",
    mandate_data: {
      mctContractNo: contractNo,
      mandateTemplateId: "103001",
      executeTime: new Date().toISOString().split("T")[0],
    },
    redirect_url: process.env.TELEBIRR_REDIRECT_URL,
  };

  reqObject.biz_content = biz;

  // Format private key correctly
  let privateKey = process.env.TELEBIRR_PRIVATE_KEY || "";
  if (!privateKey.trim()) {
    throw new Error(
      "TELEBIRR_PRIVATE_KEY is missing from environment variables.",
    );
  }
  if (
    !privateKey.includes("-----BEGIN PRIVATE KEY-----") &&
    !privateKey.includes("-----BEGIN RSA PRIVATE KEY-----")
  ) {
    privateKey = `-----BEGIN PRIVATE KEY-----\n${privateKey}\n-----END PRIVATE KEY-----`;
  }
  privateKey = privateKey.replace(/\\n/g, "\n");

  reqObject.sign = signRequestObject(reqObject, privateKey);
  reqObject.sign_type = "SHA256WithRSA";

  const baseUrl = process.env.TELEBIRR_BASE_URL;
  const appId = process.env.TELEBIRR_FABRIC_APP_ID;

  const data = await httpsPost(
    `${baseUrl}/payment/v1/merchant/preOrder`,
    reqObject,
    {
      "Content-Type": "application/json",
      "X-APP-Key": appId || "",
      Authorization: fabricToken,
    },
  );

  console.log("[PRE_ORDER_DATA]", data);
  return data;
}

/**
 * Verify the signature of a Telebirr notification callback.
 * Uses the Telebirr Public Key (if provided in env).
 */
export function verifySignature(payload: any): boolean {
  const { sign, sign_type, ...content } = payload;

  if (!sign) return false;

  // The content to verify is usually the sorted key-value pairs
  // similar to how we sign, but excluding sign and sign_type.
  // Note: Telebirr notifications might have nested fields.

  let fields: string[] = [];
  let fieldMap: Record<string, any> = {};

  for (let key in content) {
    if (excludeFields.includes(key)) continue;
    fields.push(key);
    fieldMap[key] = content[key];
  }

  // If biz_content is present and participating
  if (content.biz_content) {
    for (let key in content.biz_content) {
      if (excludeFields.includes(key)) continue;
      fields.push(key);
      fieldMap[key] = content.biz_content[key];
    }
  }

  fields.sort();
  const signOriginStr = fields.map((k) => `${k}=${fieldMap[k]}`).join("&");

  const publicKey = process.env.TELEBIRR_PUBLIC_KEY;
  if (!publicKey) {
    console.warn(
      "TELEBIRR_PUBLIC_KEY not set. Skipping signature verification (INSECURE).",
    );
    return true; // Return true as a fallback if not configured, but log warning
  }

  let formattedPublicKey = publicKey;
  if (!formattedPublicKey.includes("-----BEGIN PUBLIC KEY-----")) {
    formattedPublicKey = `-----BEGIN PUBLIC KEY-----\n${formattedPublicKey}\n-----END PUBLIC KEY-----`;
  }
  formattedPublicKey = formattedPublicKey.replace(/\\n/g, "\n");

  try {
    const verify = crypto.createVerify("SHA256");
    verify.update(signOriginStr);
    verify.end();

    return verify.verify(
      {
        key: formattedPublicKey,
        padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: crypto.constants.RSA_PSS_SALTLEN_DIGEST,
      },
      sign,
      "base64",
    );
  } catch (error) {
    console.error("Signature verification error:", error);
    return false;
  }
}
