const Listing=require("./models/listing")
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema,reviewSchema } = require("./schema.js");
const Review = require("./models/review.js");
module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to create a listing!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};
//authentification

module.exports.isOwner=async(req,res,next)=>{
let {id}=req.params;
    let listing = await Listing.findById(id);

        if (!listing.owner.equals(res.locals.currUser._id)) {
            req.flash("error", "You aren't the owner of this listing!");
            return res.redirect(`/listings/${id}`);
        }
next();
    }

 module.exports.validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);

    if (error) {
        const errMsg = error.details
            .map((el) => el.message)
            .join(",");

        throw new ExpressError(400, errMsg);
    }

    next();
};   
module.exports.validateReview = (req, res, next) => {
    console.log("REVIEW REQUEST BODY:", req.body);

    const { error } = reviewSchema.validate(req.body);

    if (error) {
        const errMsg = error.details.map((el) => el.message).join(",");
        return next(new ExpressError(400, errMsg));
    }

    next();
};
module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;

    let reviewData = await Review.findById(reviewId);

    if (!reviewData.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You aren't the author of this review");
        return res.redirect(`/listings/${id}`);
    }

    next();
};