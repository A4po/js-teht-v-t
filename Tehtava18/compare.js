const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Kysytään käyttäjältä kaksi lukua
rl.question("Anna ensimmäinen luku: ", (input1) => {
    rl.question("Anna toinen luku: ", (input2) => {

        const a = Number(input1);
        const b = Number(input2);

        // Verrataan lukuja
        if (a > b) {
            console.log("Suurempi luku on " + a);
        } else if (b > a) {
            console.log("Suurempi luku on " + b);
        } else {
            console.log("Luvut ovat yhtä suuret");
        }

        rl.close();
    });
});