const express = require("express");
const router = express.Router();
const passport = require("passport");

const { saveRedirectUrl } = require("../middleware.js");
const wrapAsync = require("../utils/wrapAsync.js");
const userController = require("../controllers/user.js");

// SIGNUP GET ROUTE
router.route("/signup")
.get(userController.renderSignupForm)
// SIGNUP POST ROUTE
.post( wrapAsync(userController.signUpUser));

// LOGIN GET ROUTE
router.route("/login")
.get(userController.renderLoginForm)
// LOGIN POST ROUTE
.post(
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true
    }),
    userController.loginUser
);

// LOGOUT ROUTE
router.get("/logout", userController.renderLogoutForm);

module.exports = router;
