const sequelize = require("./database");
require("../models");
const logger = require("./logger");
const initDatabase = async () => {
  try {
    await sequelize.authenticate();
    logger.info("Database connected successfully.");
    if (process.env.NODE_ENV === "development") {
      await sequelize.sync({ alter: true });
     logger.info("Models synchronized.");
    }
  } catch (error) {
    logger.error("Database initialization failed:", error);
    process.exit(1);
  }
};

module.exports = initDatabase;
