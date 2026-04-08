const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: { type: String, required: true },
    description: String,
    image: {
        type: String,
        default: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        set: (v) =>
            v === "" 
                ? "https://images.unsplash.com/photo-1566073771259-6a8506099945"
                : v,
    },
    price: Number,
    location: String,
    country: String,
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
