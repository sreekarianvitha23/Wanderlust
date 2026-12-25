
const mongoose = require("mongoose");
const passportLocalMongoose =
    require("passport-local-mongoose").default;

const Schema = mongoose.Schema;

const userSchema = new Schema({

    email: {
        type: String,
        required: true
    }, // IMPORTANT: comma here!

    wishlist: [
        {
            type: Schema.Types.ObjectId,
            ref: "Listing"
        }
    ]

});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
