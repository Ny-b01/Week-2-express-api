const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Read JSON
app.use(express.json());

// Bonus Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Serve HTML
app.use(express.static(path.join(__dirname, "public")));

// GET /
app.get("/", (req, res) => {
    res.send("My Week 2 API!");
});

// POST /user
app.post("/user", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {

        return res.status(400).json({
            message: "Please provide name and email."
        });

    }

    res.json({
        message: `Hello, ${name}!`
    });

});

// GET /user/:id
app.get("/user/:id", (req, res) => {

    const id = req.params.id;

    res.send(`User ${id} profile`);

});

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});