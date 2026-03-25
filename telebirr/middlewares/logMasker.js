const SENSITIVE_FIELDS = [
  "pin",
  "token",
  "access_token",
  "refresh_token",
  "authorization",
  "password",
  "signature",
];

const mask = (obj = {}) => {
  if (typeof obj !== "object" || obj === null) return obj;

  const clone = Array.isArray(obj) ? [...obj] : { ...obj };

  for (const key of Object.keys(clone)) {
    if (SENSITIVE_FIELDS.includes(key.toLowerCase())) {
      clone[key] = "***";
    } else if (typeof clone[key] === "object") {
      clone[key] = mask(clone[key]);
    }
  }

  return clone;
};

module.exports = mask;
