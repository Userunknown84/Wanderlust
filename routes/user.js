const express = require("express");
const router = express.Router();
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync");
const User = require("../models/user");
const {saveRedirectUrl} = require("../middleware");
const userController = require("../controllers/users");


router.route("/signup")
.get(userController.renderSignUpForm)
.post(wrapAsync(userController.signUp));

router.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),userController.loginForm);
// .post(userController.loginForm);


// ================= SIGNUP =================
// router.get("/signup",userController.renderSignUpForm);

// router.post(
//   "/signup",
//   wrapAsync(userController.signUp)
// );

// ================= LOGIN =================
// router.get("/login", userController.renderLoginForm);

// router.post(
//   "/login",saveRedirectUrl,
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: true,
//   }),
//   async(req, res) => {
//     console.log("LOGIN SUCCESS:", req.user);
//     req.flash("success", "Welcome back WanderLust!");
//     let redirectUrl = res.locals.redirectUrl || "/listings";
//     res.redirect(res.locals.redirectUrl);
//   }
// );

// router.post("/login", userController.loginForm);


router.get("/logout", userController.logout);

module.exports = router;