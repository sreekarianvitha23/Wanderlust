const Review=require("../models/review.js");
const Listing=require("../models/listing.js");

//index Review

module.exports.indexReview=async (req, res) => {
        const allListings = await Listing.find({});

        res.render("listings/index.ejs", {
            allListings
        });
    };
//Post review
module.exports.postReview=async (req, res) => {
        let listing = await Listing.findById(req.params.id);
        let newReview = new Review(req.body.review);
        newReview.author = req.user._id;

        listing.reviews.push(newReview);

        await newReview.save();
        await listing.save();

        req.flash("success", "New review created");
        res.redirect(`/listings/${listing._id}`);
    }
//Destroy review
module.exports.destroyReview=async (req, res) => {
        const { id, reviewId } = req.params;

        await Listing.findByIdAndUpdate(id, {
            $pull: { reviews: reviewId }
        });

        await Review.findByIdAndDelete(reviewId);

        req.flash("success", "Review deleted successfully!");
        res.redirect(`/listings/${id}`);
    }