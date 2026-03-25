const express = require("express");
const router = express.Router();
const notifyController = require("../controllers/notify.controller");
const telebirrNotifyController = require("../controllers/telebirrNotify.controller");
router.post("/test/notify", notifyController.notify);
router.post("/telebirr/notify", telebirrNotifyController.telebirrNotify);
module.exports = router;
