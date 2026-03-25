const morgan = require("morgan");
const fs = require("fs");
const path = require("path");
const getClientIp = require("../utils/ip.util");

const today = new Date().toISOString().slice(0, 10);

const accessLogStream = fs.createWriteStream(
  path.join("logs", `access-${today}.log`),
  { flags: "a" }
);

const httpLogger = morgan(
  (tokens, req, res) => {
    return [
      tokens.date(req, res, "iso"),
      "| IP:",
      getClientIp(req),
      "|",
      tokens.method(req, res),
      tokens.url(req, res),
      "|",
      tokens.status(req, res),
      "|",
      tokens["response-time"](req, res),
      "ms",
    ].join(" ");
  },
  { stream: accessLogStream }
);

module.exports = httpLogger;
