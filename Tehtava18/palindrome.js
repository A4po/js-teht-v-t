const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Kysytään käyttäjältä sana
rl.question("Anna sana: ", (input) => {

    const word = input.toLowerCase();

    // Käännetään sana takaperin
    const reversed = word.split("").reverse().join("");

    // Verrataan sanoja
    if (word === reversed) {
        console.log("Sana on palindromi");
    } else {
        console.log("Sana ei ole palindromi");
    }

    rl.close();
});