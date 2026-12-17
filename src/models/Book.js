const { DataTypes } = require("sequelize");
const sequelize = require("../database");

const Book = sequelize.define("Book", {
  title: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0
    }
  },
  genre: {
    type: DataTypes.STRING(80),
    allowNull: false
  }
}, {
  tableName: "books"
});

module.exports = Book;
