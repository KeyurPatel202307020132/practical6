const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
    userId: String,
    products: [
        {
            productId: String,
            quantity: Number
        }
    ],
    totalAmount: Number,
    status: String
});

module.exports = mongoose.model("Order", OrderSchema);