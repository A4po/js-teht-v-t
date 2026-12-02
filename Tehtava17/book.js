// Luodaan book-olio
const book = {

    bookArray: [
        {
            id_book: 1,
            name: "Tuntematon sotilas",
            author: "Väinö Linna",
            isbn: "9789510000001"
        },
        {
            id_book: 2,
            name: "Seitsemän veljestä",
            author: "Aleksis Kivi",
            isbn: "9789510000002"
        },
        {
            id_book: 3,
            name: "Sinuhe egyptiläinen",
            author: "Mika Waltari",
            isbn: "9789510000003"
        }
    ],

    // Tulostetaan kaikki kirjat
    getAllBooks() {
        console.log(this.bookArray);
    },

    // Tulostetaan yksittäisen kirjan tiedot
    getOneBook(x) {
        console.log(this.bookArray[x]);
    },

    // Lisätään uusi kirja taulukkoon
    addBook(id_book, name, author, isbn) {
        this.bookArray.push({
            id_book: id_book,
            name: name,
            author: author,
            isbn: isbn
        });
    }
};

// Testataan getAllBooks
console.log("Kaikki kirjat:");
book.getAllBooks();

// Testataan getOneBook
console.log("Ensimmäinen kirja:");
book.getOneBook(0);

// Testataan addBook
book.addBook(
    4,
    "Täällä Pohjantähden alla",
    "Väinö Linna",
    "9789510000004"
);

// Tulostetaan päivitetty taulukko
console.log("Kirjat lisäyksen jälkeen:");
book.getAllBooks();