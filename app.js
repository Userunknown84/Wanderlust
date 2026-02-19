if(process.env.NODE_ENV != "production"){
  require('dotenv').config();
}
console.log(process.env);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const MongoStore = require("connect-mongodb-session")(session);
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const User = require("./models/user");
const listingsRouter = require("./routes/listing");
const reviewsRouter = require("./routes/review");
const userRouter = require("./routes/user");
const ExpressError = require("./utils/ExpressError");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const mongoUrl = process.env.MONGODB_URL;

/* ================= MIDDLEWARE ================= */
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

/* ================= VIEW ENGINE ================= */
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ================= DATABASE ================= */
mongoose
  .connect(mongoUrl)
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log(err));


  const store = MongoStore({
  mongoUrl: mongoUrl,
  crypto:{
    secret:process.env.SECRET,
  },
  touchAfter:24*3600,
});
store.on("error",(err)=>{
  console.log("ERROR in MONGO SESSION STORE",err);
})


/* ================= SESSION ================= */
app.use(
  session({
    store,
    name: "wanderlust-session",
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false, 
    cookie: {
      secure: false,
      httpOnly: true,
      expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  })
);


passport.use(new LocalStrategy({ usernameField: "email" }, User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



/* ================= PASSPORT ================= */
app.use(passport.initialize());
app.use(passport.session());

app.use(flash());

/* ================= LOCALS ================= */
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currentUser = req.user;
  next();
});
/* ================= ROUTES ================= */
app.use("/", userRouter);
app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);

app.get("/",(req,res)=>{
  res.send("root is live");
})

/* ================= 404 ================= */
app.all(/(.*)/, (req, res, next) => {
  next(new ExpressError(404, "Page Not Found!!"));
});

/* ================= ERROR HANDLER ================= */
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("error.ejs", { message });
});

/* ================= SERVER ================= */
app.listen(8080, () => {
  console.log("Server running on port 8080");
});