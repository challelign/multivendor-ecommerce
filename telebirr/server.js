
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const http = require("http");
const app = require("./app");
const initDatabase = require("./config/db.init");
const server = http.createServer(app);
console.log('DB_HOST:', process.env.DB_HOST);
console.log('NODE_ENV:', process.env.NODE_ENV);
(async () => {
    try {
  await initDatabase();
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
   } catch (err) {
    console.error("startup error:", err);
  }
})();
