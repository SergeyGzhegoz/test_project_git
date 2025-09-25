class Library {
    constructor(libTitle) {
        this.libraryTitle = libTitle;
        this.books = [];
    }

    // Добавляем новую книгу. Если `isbn` уже есть в базе, то увеличиваю количество книг. (поле `quantity`)
    addBook(title, author, year, isbn, quantity = 1) {
        const newBook = { title: title, author: author, year: year, isbn: isbn, quantity: quantity };
        const findBook = this.books.filter(book => book.isbn == isbn);
        if (findBook.length) {
            this.books.map(book => { if (book == findBook[0]) { return book.quantity += findBook[0].quantity } else { book.quantity } })
        } else {
            this.books.push(newBook)
        }
        return newBook;
    }

    // Вывожу список всех книг.
    getBooks() {
        for (let i = 0; i < this.books.length; i++) {
            console.log(`${this.books[i].title} ${this.books[i].author} ${this.books[i].year} ${this.books[i].isbn} ${this.books[i].quantity}`)
        }
    }

    // Поиск книги
    findBook(searchTerm) {
        return this.books.filter(book => book.title.includes(searchTerm));
    }
}


// Создание библиотеки
const cityLibrary = new Library("Городская библиотека №1");

// Добавление книг
cityLibrary.addBook("Преступление и наказание", "Федор Достоевский", 1866, "978-5-12345-678-9", 3);
cityLibrary.addBook("Мастер и Маргарита", "Михаил Булгаков", 1967, "978-5-12345-679-6", 2);
cityLibrary.addBook("Мастер и Маргарита", "Михаил Булгаков", 1967, "978-5-12345-679-6", 2);

// Ищем книги
const foundBooks = cityLibrary.findBook("Мастер");
console.log(foundBooks.length); // Должно вернуть 1
