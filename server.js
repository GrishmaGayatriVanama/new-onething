const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Poll SCM automatically triggered my Jenki build!");
});

app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Gayi" },
        { id: 2, name: "Greeshu" }
    ]);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Serrunning on port .... ${PORT}`);
});