
const Booking = require("../models/booking.js");
const Listing = require("../models/listing.js");

// Create a booking
module.exports.createBooking = async (req, res) => {
    const { id } = req.params;
    const { checkIn, checkOut, guests } = req.body;

    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    const guestCount = Number(guests);
    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    // Validate dates and guests
    if (
        !checkIn ||
        !checkOut ||
        isNaN(startDate.getTime()) ||
        isNaN(endDate.getTime()) ||
        endDate <= startDate ||
        startDate < new Date(new Date().setHours(0, 0, 0, 0)) ||
        !Number.isInteger(guestCount) ||
        guestCount < 1 ||
        guestCount > listing.maxGuests
    ) {
        req.flash("error", "Please enter valid booking details!");
        return res.redirect(`/listings/${id}`);
    }

    // Check existing bookings
    const existingBooking = await Booking.findOne({
        listing: id,
        status: "Confirmed",
        checkIn: { $lt: endDate },
        checkOut: { $gt: startDate }
    });

    if (existingBooking) {
        req.flash("error", "Sorry! These dates are already booked.");
        return res.redirect(`/listings/${id}`);
    }

    // Calculate total price
    const nights = Math.ceil(
        (endDate - startDate) / (1000 * 60 * 60 * 24)
    );

    const totalPrice = nights * listing.price;

    const booking = new Booking({
        listing: id,
        user: req.user._id,
        checkIn: startDate,
        checkOut: endDate,
        guests: guestCount,
        totalPrice
    });

    await booking.save();

    req.flash("success", "Your booking has been confirmed!");
    res.redirect(`/listings/${id}`);
};
// Show all bookings of the logged-in user
module.exports.myBookings = async (req, res) => {
    const bookings = await Booking.find({
        user: req.user._id
    })
    .populate("listing")
    .sort({ checkIn: -1 });

    res.render("bookings/index.ejs", { bookings });
};


// Cancel a booking
module.exports.cancelBooking = async (req, res) => {
    const { id } = req.params;

    const booking = await Booking.findOne({
        _id: id,
        user: req.user._id
    });

    if (!booking) {
        req.flash("error", "Booking not found!");
        return res.redirect("/bookings");
    }

    if (booking.status === "Cancelled") {
        req.flash("error", "This booking is already cancelled!");
        return res.redirect("/bookings");
    }

    booking.status = "Cancelled";

    await booking.save();

    req.flash("success", "Your booking has been cancelled!");

    res.redirect("/bookings");
};
// Delete a cancelled booking
module.exports.deleteBooking = async (req, res) => {
    const { id } = req.params;

    const booking = await Booking.findOne({
        _id: id,
        user: req.user._id
    });

    if (!booking) {
        req.flash("error", "Booking not found!");
        return res.redirect("/bookings");
    }

    if (booking.status !== "Cancelled") {
        req.flash("error", "Only cancelled bookings can be deleted!");
        return res.redirect("/bookings");
    }

    await Booking.findByIdAndDelete(id);

    req.flash("success", "Booking deleted successfully!");
    res.redirect("/bookings");
};