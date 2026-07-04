
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

// Home Page
app.get("/", (req, res) => {
    res.render("index");
});

// Register Page
app.get("/register", (req, res) => {
    res.render("register");
});

app.post("/register", (req, res) => {

    const fullname = req.body.fullname;
    const email = req.body.email;
    const password = req.body.password;
    const course = req.body.course;

    res.render("dashboard", {
        fullname,
        email,
        password,
        course
    });

});

// Login Page
app.get("/login", (req, res) => {
    res.render("login");
});

// Login Form Submission
app.post("/login", (req, res) => {
    const fullname = req.body.fullname;
    const email = req.body.email;
    const course = req.body.course;

    res.render("dashboard", {
        fullname,
        email,
        course
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});