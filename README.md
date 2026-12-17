# Author - Book

Консольное приложение на Node.js, Sequelize и SQLite. Один автор может иметь несколько книг. Связь задана через `Author.hasMany(Book)` и `Book.belongsTo(Author)` с внешним ключом `authorId`.

## Запуск

```bash
npm install
npm start
```

Скрипт пересоздаёт таблицы, добавляет автора и две книги, выводит число его книг и результат запроса с `include`. Файл базы `database.sqlite` создаётся рядом с проектом.
