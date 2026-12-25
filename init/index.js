
require("dotenv").config();

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN
});

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}

const initDB = async () => {
    try {
        await Listing.deleteMany({});

        const listingsWithDetails = await Promise.all(
            initData.data.map(async (obj) => {
                const response = await geocodingClient.forwardGeocode({
                    query: `${obj.location}, ${obj.country}`,
                    limit: 1
                }).send();

                if (!response.body.features.length) {
                    throw new Error(`Location not found: ${obj.location}`);
                }

                return {
                    ...obj,
                    owner: "6adc59d1249ceed218f000e3",
                    geometry: response.body.features[0].geometry
                };
            })
        );

        await Listing.insertMany(listingsWithDetails);

        console.log("Indian listings initialized successfully!");
    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.connection.close();
    }
};

main()
    .then(initDB)
    .catch((err) => {
        console.log(err);
        mongoose.connection.close();
    });
