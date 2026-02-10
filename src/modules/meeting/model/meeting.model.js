const { DataTypes } = require("sequelize");
const sequelize = require("../../../config/database");

const Meeting = sequelize.define("Meeting", {
  title: DataTypes.STRING,
  startTime: DataTypes.STRING,
  endTime: DataTypes.STRING,
});

module.exports = Meeting;

