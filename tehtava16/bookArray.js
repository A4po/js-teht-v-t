// Luodaan bookArray taulukko
const bookArray = [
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
];

// Tulostetaan taulukon tietotyyppi
console.log("2. Tietotyyppi:");
console.log(typeof bookArray);

// Tulostetaan koko taulukon sisältö
console.log("3. Taulukon sisältö:");
console.log(bookArray);

// Tulostetaan taulukon ensimmäinen rivi
console.log("4. Ensimmäinen rivi:");
console.log(bookArray[0]);

// Tulostetaan ensimmäisen kirjan nimi
console.log("5. Ensimmäisen kirjan nimi:");
console.log(bookArray[0].name);

// Tulostetaan taulukon rivien määrä
console.log("6. Rivien määrä:");
console.log(bookArray.length);

// Tulostetaan kaikkien kirjojen nimet
console.log("7. Kaikkien kirjojen nimet:");

bookArray.forEach(book => {
    console.log(book.name);
});