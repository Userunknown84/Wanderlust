const User  = require("../models/user");

module.exports.renderSignUpForm =  (req, res) => {
  res.render("users/signup.ejs");
};

module.exports.signUp = async (req, res,next) => {
    try {
      const { email, password } = req.body;
      const newUser = new User({ email });
      const registeredUser = await User.register(newUser, password);
      req.login(registeredUser, (err) => {
        if (err) return next(err);
        req.flash("success", "Welcome to WanderLust!");
        res.redirect("/listings");
      });
    } catch (e) {
      req.flash("error", e.message);
      res.redirect("/signup");
    }
  };

  // module.exports.signUp = async (req, res) => {
  //   try {
  //     const { email, username, password } = req.body;
  //     const newUser = new User({ email, username });
  //     const registeredUser = await User.register(newUser, password);
  //     req.login(registeredUser, (err) => {
  //       if (err) return next(err);
  //       req.flash("success", "Welcome to WanderLust!");
  //       res.redirect("/listings");
  //     });
  //   } catch (e) {
  //     req.flash("error", e.message);
  //     res.redirect("/signup");
  //   }
  // };

module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};


module.exports.loginForm =   async(req, res) => {
    console.log("LOGIN SUCCESS:", req.user);
    req.flash("success", "Welcome back WanderLust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
  };


module.exports.logout = (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    req.flash("success", "Logged out successfully!");
    res.redirect("/listings");
  });
};