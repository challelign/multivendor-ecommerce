const authToken = require("../service/authTokenService");

exports.applyH5Token = (req, res) => {
  authToken.authToken(req, res);
};
