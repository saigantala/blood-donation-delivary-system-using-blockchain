const mongoose = require("mongoose");

const deliverySchema = new mongoose.Schema({
    requestId: Number,
    latitude: Number,
    longitude: Number,
    status: String,
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Delivery", deliverySchema);
