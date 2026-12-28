
if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");

const ExpressError = require("./utils/ExpressError.js");

// Routers
const listingsRouter = require("./Routes/listing.js");
const reviewsRouter = require("./Routes/review.js");
const userRouter = require("./Routes/user.js");
const bookingsRouter = require("./Routes/booking.js");

// Authentication and sessions
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

// Database configuration
const dbUrl = process.env.ATLASDB_URL;
const PORT = process.env.PORT || 8080;

// EJS configuration
app.engine("ejs", ejsMate);
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Basic middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// MongoDB session store
const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET
    },
    touchAfter: 24 * 3600
});

store.on("error", (err) => {
    console.log("Error in Mongo session store:", err);
});

// Session configuration
const sessionOptions = {
    store: store,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
};

app.use(session(sessionOptions));
app.use(flash());

// Passport configuration
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Global EJS variables
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user || null;
    next();
});

// Homepage route
app.get("/", (req, res) => {
    res.redirect("/listings");
});

// Application routes
app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);
app.use("/", bookingsRouter);

// Favicon
app.get("/favicon.ico", (req, res) => {
    res.status(204).end();
});

// 404 handling
app.use((req, res, next) => {
    console.log("UNMATCHED REQUEST:", req.method, req.originalUrl);
    next(new ExpressError(404, "Page not found"));
});

// Error handling
app.use((err, req, res, next) => {
    const { statusCode = 500 } = err;

    res.status(statusCode).render("listings/error.ejs", {
        err
    });
});

// Database connection and server startup
async function main() {
    if (!dbUrl) {
        throw new Error("ATLASDB_URL is missing!");
    }

    await mongoose.connect(dbUrl);
    console.log("MongoDB connection successful");

    app.listen(PORT, () => {
        console.log(`Server is listening on port ${PORT}`);
    });
}

main().catch((err) => {
    console.log("Application startup error:", err);
});
