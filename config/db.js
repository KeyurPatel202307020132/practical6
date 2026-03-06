require("dotenv").config();
const mongoose = require("mongoose");

// Import models
const User = require("../models/User");
const Product = require("../models/Product");
const Cart = require("../models/Cart");
const Order = require("../models/Order");

// In-memory data for development - initialize immediately
let inMemoryData = {
    users: [
        { _id: "1", name: "John Doe", email: "john@example.com", password: "password123" },
        { _id: "2", name: "Jane Smith", email: "jane@example.com", password: "password123" },
        { _id: "3", name: "Bob Johnson", email: "bob@example.com", password: "password123" }
    ],
    products: [
        { _id: "1", name: "iPhone 15 Pro", price: 999, category: "Electronics", stock: 50 },
        { _id: "2", name: "MacBook Air M3", price: 1299, category: "Electronics", stock: 30 },
        { _id: "3", name: "Nike Air Max", price: 150, category: "Footwear", stock: 100 },
        { _id: "4", name: "Samsung 4K TV", price: 799, category: "Electronics", stock: 25 },
        { _id: "5", name: "Levi's Jeans", price: 89, category: "Clothing", stock: 75 },
        { _id: "6", name: "Coffee Maker", price: 199, category: "Appliances", stock: 40 }
    ],
    carts: [
        { _id: "1", userId: "1", products: [{ productId: "1", quantity: 1 }, { productId: "3", quantity: 2 }] },
        { _id: "2", userId: "2", products: [{ productId: "2", quantity: 1 }, { productId: "5", quantity: 1 }] }
    ],
    orders: [
        { _id: "1", userId: "1", products: [{ productId: "1", quantity: 1 }, { productId: "3", quantity: 1 }], totalAmount: 1149, status: "completed" },
        { _id: "2", userId: "2", products: [{ productId: "4", quantity: 1 }], totalAmount: 799, status: "pending" },
        { _id: "3", userId: "3", products: [{ productId: "5", quantity: 3 }, { productId: "6", quantity: 1 }], totalAmount: 467, status: "shipped" }
    ]
};

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ecommerceDB";

        // Try to connect to MongoDB
        await mongoose.connect(mongoURI);
        console.log("✅ MongoDB Connected Successfully!");

        // Load data from database if available
        try {
            const dbUsers = await User.find();
            const dbProducts = await Product.find();
            const dbCarts = await Cart.find();
            const dbOrders = await Order.find();

            if (dbUsers.length > 0) inMemoryData.users = dbUsers;
            if (dbProducts.length > 0) inMemoryData.products = dbProducts;
            if (dbCarts.length > 0) inMemoryData.carts = dbCarts;
            if (dbOrders.length > 0) inMemoryData.orders = dbOrders;

            console.log(`📊 Loaded ${inMemoryData.products.length} products, ${inMemoryData.users.length} users from database`);
        } catch (dbError) {
            console.log("📊 Using in-memory sample data (database query failed)");
        }

    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message);
        console.log("🧠 Using in-memory database for development...");
        console.log(`📊 Available: ${inMemoryData.products.length} products, ${inMemoryData.users.length} users`);
    }
};

const getData = (collection) => inMemoryData[collection] || [];
const addData = (collection, item) => {
    item._id = Date.now().toString();
    inMemoryData[collection].push(item);
    return item;
};

module.exports = { connectDB, getData, addData };