const getClientIp = (req) => {
  const forwarded = req.headers["x-forwarded-for"];

  if (forwarded) {
    // In case of multiple proxies, take the first IP
    return forwarded.split(",")[0].trim();
  }

  return req.socket?.remoteAddress || req.ip;
};

module.exports = getClientIp;
