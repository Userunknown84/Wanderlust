const express = require("express");
const app = express();
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ================= SESSION ================= */
const sessionOptions = {
  secret: "mysupersecretstring",
  resave: false,
  saveUninitialized: false, // important fix
};

app.use(session(sessionOptions));
app.use(flash());

/* ================= LOCALS ================= */
app.use((req, res, next) => {
  res.locals.successMsg = req.flash("success");
  res.locals.errorMsg = req.flash("error");
  next();
});

/* ================= ROUTES ================= */
app.get("/register", (req, res) => {
  const { name = "anonymous" } = req.query;
  req.session.name = name;

  if (name === "anonymous") {
    req.flash("error", "User not registered");
  } else {
    req.flash("success", "User registered successfully!");
  }

  res.redirect("/hello");
});

app.get("/hello", (req, res) => {
  res.render("index.ejs", {
    name: req.session.name || "Guest",
  });
});

app.get("/", (req, res) => {
  res.send("Hi, I am root!");
});

/* ================= SERVER ================= */
app.listen(3000, () => {
  console.log("Server is listening on port 3000");
});