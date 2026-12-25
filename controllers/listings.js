const Listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");

const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const mapToken = process.env.MAP_TOKEN;
const User = require("../models/user.js");
const geocodingClient = mbxGeocoding({
    accessToken: mapToken
});
//Index route
// Index route

module.exports.index = async (req, res) => {
    const { category, destination, guests } = req.query;

    const allowedCategories = ["Homes", "Experiences", "Services"];

    const filter = {};

    // Category filter
    if (allowedCategories.includes(category)) {
        filter.category = category;
    }

    // Destination search
    if (destination && destination.trim() !== "") {
        const search = destination.trim();

        filter.$or = [
            { location: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } },
            { title: { $regex: search, $options: "i" } }
        ];
    }

    // Guest filter
    if (guests) {
        const guestCount = Number(guests);

        if (Number.isInteger(guestCount) && guestCount > 0) {
            filter.maxGuests = { $gte: guestCount };
        }
    }

    const allListings = await Listing.find(filter);

    const wishlist = req.user
        ? req.user.wishlist.map(id => id.toString())
        : [];

    res.render("listings/index.ejs", {
        allListings,
        wishlist,
        selectedCategory: category || "All",
        destination: destination || "",
        guests: guests || "2"
    });
};

//Show Listing
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing });
};

//Create listing    
// Create listing

module.exports.createListing = async (req, res) => {

    let response = await geocodingClient
        .forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();

    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);

    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    newListing.geometry = response.body.features[0].geometry;

    let savedListing = await newListing.save();

    console.log(savedListing);

    req.flash("success", "New listing created successfully!");
    res.redirect("/listings");
};


//Edit Listing
// Edit Listing
module.exports.editListing = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing you requested for does not exist");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace(
        "/upload",
        "/upload/h_300,w_250"
    );

    res.render("listings/edit.ejs", {
        listing,
        originalImageUrl
    });
};
//Update Listing

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing }
    );

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;

        listing.image = { url, filename };
        await listing.save();
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

//Delete Route
module.exports.deleteListing =async (req, res) => {
        const { id } = req.params;

        const deletedListing = await Listing.findByIdAndDelete(id);

        if (!deletedListing) {
            throw new ExpressError(404, "Listing not found");
        }

        req.flash("success", "Listing deleted successfully!");
        res.redirect("/listings");
    }

// Toggle Wishlist
module.exports.toggleWishlist = async (req, res) => {
    const { id } = req.params;
    const userId = req.user._id;

    // Check whether listing exists
    const listing = await Listing.findById(id);

    if (!listing) {
        return res.status(404).json({
            success: false,
            message: "Listing not found"
        });
    }

    // Find logged-in user
    const user = await User.findById(userId);

    // Check if listing is already in wishlist
    const alreadyAdded = user.wishlist.some(
        (listingId) => listingId.toString() === id
    );

    if (alreadyAdded) {
        // Remove from wishlist
        user.wishlist.pull(id);
    } else {
        // Add to wishlist
        user.wishlist.addToSet(id);
    }

    await user.save();

    res.json({
        success: true,
        added: !alreadyAdded
    });
};
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};