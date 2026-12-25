
const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
// console.log("CONTROLLER FUNCTIONS:", {
//     index: typeof listingController.index,
//     createListing: typeof listingController.createListing,
//     renderNewForm: typeof listingController.renderNewForm,
//     toggleWishlist: typeof listingController.toggleWishlist,
//     editListing: typeof listingController.editListing,
//     updateListing: typeof listingController.updateListing,
//     deleteListing: typeof listingController.deleteListing,
//     showListing: typeof listingController.showListing
// });
const multer = require('multer');
const {storage}=require("../cloudConfig.js");
const upload = multer({ storage });

// INDEX ROUTE
router.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
)
;

// NEW ROUTE
router.get("/new", isLoggedIn, listingController.renderNewForm);
// WISHLIST ROUTE
router.post(
    "/wishlist/:id",
    isLoggedIn,
    wrapAsync(listingController.toggleWishlist)
);
// EDIT ROUTE
router.get(
    "/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.editListing)
);

// UPDATE ROUTE
router.post(
    "/wishlist/:id",
    isLoggedIn,
    wrapAsync(listingController.toggleWishlist)
);
// UPDATE ROUTE
router.route("/:id")
.put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"), // Multer first
    validateListing,                 // Then validation
    wrapAsync(listingController.updateListing)
)
// DELETE ROUTE
.delete(isLoggedIn,
    isOwner,
    wrapAsync(listingController.deleteListing)
)
// SHOW ROUTE
.get( wrapAsync(listingController.showListing));

module.exports = router;