const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Author = sequelize.define("Author", {
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  country: {
    type: DataTypes.STRING(80),
    allowNull: false
  }
}, {
  tableName: "authors"
});

module.exports = Author;
