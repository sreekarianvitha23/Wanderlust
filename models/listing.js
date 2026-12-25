const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        url: String,
        filename: String,
    },
    price: Number,
    

    maxGuests: {
        type: Number,
        required: true,
        min: 1
    },
    location: String,
    country: String,
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review"
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    category: {
        type: String,
        enum: ["Homes", "Experiences", "Services"],
        required: true
    },
    geometry: {
        type: {
            type: String,
            enum: ["Point"],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        },

    }

})
listingSchema.post("findOneAndDelete", async (listing) => {
    await Review.deleteMany({ reviews: { $in: listing.reviews } });

})
const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
