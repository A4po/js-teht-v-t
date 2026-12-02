const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// 5. Middleware-funktio
app.use((req, res, next) => {
    console.log(req.method + " " + req.url);
    next();
});

// 1. GET-metodi
app.get("/", (req, res) => {
    res.send("Hello World!");
});

// 2. GET-metodi yhdellä parametrilla
app.get("/user/:name", (req, res) => {
    res.send("Hello " + req.params.name);
});

// 3. GET-metodi kahdella parametrilla
app.get("/user/:firstname/:lastname", (req, res) => {
    res.send(
        "Hello " + req.params.firstname + " " +
        req.params.lastname
    );
});

// 4. POST-metodi
app.post("/book", (req, res) => {
    const book = req.body;

    res.status(201).json({
        message: "Book received",
        book: book
    });
});

// Käynnistetään palvelin
app.listen(port, () => {
    console.log("Server running on port " + port);
});