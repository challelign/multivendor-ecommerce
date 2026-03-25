const express = require("express");
const bodyParser = require("body-parser");
const httpLogger = require("./config/httpLogger");
const logger = require("./config/logger");
const requestResponseLogger = require("./middlewares/requestResponseLogger");
const routes = require("./routes");
const app = express();
app.set("trust proxy", true);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
// CORS
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Authorization,X-API-KEY, Origin, X-Requested-With, Content-Type, Accept"
  );
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PATCH, PUT, DELETE"
  );
  next();
});
app.use(httpLogger);
app.use(requestResponseLogger);
// Routes
app.use("/api/v1",routes);

module.exports = app;


