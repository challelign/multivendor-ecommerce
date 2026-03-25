const logger = require("../config/logger");
const mask = require("./logMasker");

const requestResponseLogger = (req, res, next) => {
  const start = Date.now();

  logger.info(
    `REQUEST | ${req.method} ${req.originalUrl} | BODY: ${JSON.stringify(
      mask(req.body)
    )}`
  );

  const originalSend = res.send;

  res.send = function (body) {
    const duration = Date.now() - start;

    logger.info(
      `RESPONSE | ${req.method} ${req.originalUrl} | STATUS: ${
        res.statusCode
      } | TIME: ${duration}ms | BODY: ${body}`
    );

    originalSend.call(this, body);
  };

  next();
};

module.exports = requestResponseLogger;
