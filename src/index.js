const sequelize = require("./database");
const { Author, Book } = require("./models");

async function main() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });

    const author = await Author.create({
      name: "Имя автора",
      country: "Страна"
    });

    await author.createBook({
      title: "Первая книга",
      year: 2020,
      genre: "Роман"
    });

    await author.createBook({
      title: "Вторая книга",
      year: 2023,
      genre: "Рассказ"
    });

    const books = await author.getBooks();
    console.log(`Книг автора: ${books.length}`);

    const authors = await Author.findAll({
      include: [{ model: Book, as: "books" }]
    });

    console.log(JSON.stringify(authors, null, 2));
  } finally {
    await sequelize.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
