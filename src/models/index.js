const Author = require("./Author");
const Book = require("./Book");

Author.hasMany(Book, {
  as: "books",
  foreignKey: {
    name: "authorId",
    allowNull: false
  },
  onDelete: "CASCADE"
});

Book.belongsTo(Author, {
  as: "author",
  foreignKey: {
    name: "authorId",
    allowNull: false
  }
});

module.exports = { Author, Book };
