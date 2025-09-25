class Library {
    constructor(libTitle) {
        this.libraryTitle = libTitle;
        this.books = [];
    }

    // Добавляем новую книгу. Если `isbn` уже есть в базе, то увеличиваю количество книг. (поле `quantity`)
    addBook(title, author, year, isbn, quantity = 1) {
        const newBook = {
            title: title,
            author: author,
            year: year,
            isbn: isbn,
            totalQuantity: quantity,
            availableQuantity: quantity,
            borrowedBy: []
        };
        const findBook = this.books.filter(book => book.isbn == isbn);
        if (findBook.length) {
            this.books.map(book => { if (book == findBook[0]) { return book.totalQuantity += findBook[0].totalQuantity } else { book.totalQuantity } })
        } else {
            this.books.push(newBook)
        }
        return newBook;
    }

    // Вывожу список всех книг.
    printBooks() {
        for (let i = 0; i < this.books.length; i++) {
            console.log(`${this.books[i].title} ${this.books[i].author} ${this.books[i].year} ${this.books[i].isbn} ${this.books[i].totalQuantity}`)
        }
    }

    // Поиск книги
    findBook(searchTerm) {
        return this.books.filter(book => book.title.includes(searchTerm));
    }

    // Статистика по книгам
    getBookStats() {
        const totalQuantity = this.books.reduce((accum, val) => accum + val.totalQuantity, 0);
        const availableQuantity = this.books.reduce((accum, val) => accum + val.availableQuantity, 0);
        const statistic = {
            totalQuantity: totalQuantity,
            availableQuantity: availableQuantity,
            issued: totalQuantity - availableQuantity,
            mostPopularBooks: this.books.sort((a, b) => b.borrowedBy.length - a.borrowedBy.length).slice(0, 2)
        }
        return statistic;
    }
}


// Создание библиотеки
const cityLibrary = new Library("Городская библиотека №1");

// Добавление книг
cityLibrary.addBook("Преступление и наказание", "Федор Достоевский", 1866, "978-5-12345-678-9", 3);
cityLibrary.addBook("Мастер и Маргарита", "Михаил Булгаков", 1967, "978-5-12345-679-6", 2);
cityLibrary.addBook("Мастер и Маргарита", "Михаил Булгаков", 1967, "978-5-12345-679-6", 2);
cityLibrary.addBook("Книга 1", "Автор 1", 2020, "ISBN-001", 2);
cityLibrary.addBook("Книга 2", "Автор 2", 2021, "ISBN-002", 1);

// Ищем книги
const foundBooks = cityLibrary.findBook("Мастер");
console.log(foundBooks.length); // Должно вернуть 1
foundBooks[0].borrowedBy.push({ readerId: "R001", dueDate: "2024-02-15" });
foundBooks[0].borrowedBy.push({ readerId: "R001", dueDate: "2024-02-15" });

const foundBooks2 = cityLibrary.findBook("Книга 1");
console.log(foundBooks.length); // Должно вернуть 1
foundBooks2[0].borrowedBy.push({ readerId: "R001", dueDate: "2024-02-15" });
foundBooks2[0].borrowedBy.push({ readerId: "R001", dueDate: "2024-02-15" });
foundBooks2[0].borrowedBy.push({ readerId: "R001", dueDate: "2024-02-15" });

// Получаем статистику по книгам.
console.log("-----------------------------------------------------")
console.log(cityLibrary.getBookStats());
cityLibrary.printBooks();