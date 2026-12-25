
const express = require("express");
const router = express.Router();

const { isLoggedIn } = require("../middleware.js");
const bookingsController = require("../controllers/booking.js");

// My Bookings
router.get(
    "/bookings",
    isLoggedIn,
    bookingsController.myBookings
);

// Create booking
router.post(
    "/listings/:id/bookings",
    isLoggedIn,
    bookingsController.createBooking
);
// Cancel Booking
router.post(
    "/bookings/:id/cancel",
    isLoggedIn,
    bookingsController.cancelBooking
);
// Delete Booking
router.post(
    "/bookings/:id/delete",
    isLoggedIn,
    bookingsController.deleteBooking
);

module.exports = router;
