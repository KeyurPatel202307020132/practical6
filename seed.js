require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");

// Import models
const User = require("./models/User");
const Product = require("./models/Product");
const Cart = require("./models/Cart");
const Order = require("./models/Order");

const seedDatabase = async () => {
    try {
        await connectDB();
        console.log("🌱 Seeding database...");

        // Clear existing data
        await User.deleteMany({});
        await Product.deleteMany({});
        await Cart.deleteMany({});
        await Order.deleteMany({});
        console.log("🧹 Cleared existing data");

        // Sample Users
        const users = await User.insertMany([
            {
                name: "John Doe",
                email: "john@example.com",
                password: "password123"
            },
            {
                name: "Jane Smith",
                email: "jane@example.com",
                password: "password123"
            },
            {
                name: "Bob Johnson",
                email: "bob@example.com",
                password: "password123"
            }
        ]);
        console.log("👥 Created users:", users.length);

        // Sample Products
        const products = await Product.insertMany([
            {
                name: "iPhone 15 Pro",
                price: 999,
                category: "Electronics",
                stock: 50
            },
            {
                name: "MacBook Air M3",
                price: 1299,
                category: "Electronics",
                stock: 30
            },
            {
                name: "Nike Air Max",
                price: 150,
                category: "Footwear",
                stock: 100
            },
            {
                name: "Samsung 4K TV",
                price: 799,
                category: "Electronics",
                stock: 25
            },
            {
                name: "Levi's Jeans",
                price: 89,
                category: "Clothing",
                stock: 75
            },
            {
                name: "Coffee Maker",
                price: 199,
                category: "Appliances",
                stock: 40
            }
        ]);
        console.log("📦 Created products:", products.length);

        // Sample Carts
        const carts = await Cart.insertMany([
            {
                userId: users[0]._id.toString(),
                products: [
                    { productId: products[0]._id.toString(), quantity: 1 },
                    { productId: products[2]._id.toString(), quantity: 2 }
                ]
            },
            {
                userId: users[1]._id.toString(),
                products: [
                    { productId: products[1]._id.toString(), quantity: 1 },
                    { productId: products[4]._id.toString(), quantity: 1 }
                ]
            }
        ]);
        console.log("🛒 Created carts:", carts.length);

        // Sample Orders
        const orders = await Order.insertMany([
            {
                userId: users[0]._id.toString(),
                products: [
                    { productId: products[0]._id.toString(), quantity: 1 },
                    { productId: products[2]._id.toString(), quantity: 1 }
                ],
                totalAmount: 1149,
                status: "completed"
            },
            {
                userId: users[1]._id.toString(),
                products: [
                    { productId: products[3]._id.toString(), quantity: 1 }
                ],
                totalAmount: 799,
                status: "pending"
            },
            {
                userId: users[2]._id.toString(),
                products: [
                    { productId: products[4]._id.toString(), quantity: 3 },
                    { productId: products[5]._id.toString(), quantity: 1 }
                ],
                totalAmount: 467,
                status: "shipped"
            }
        ]);
        console.log("📋 Created orders:", orders.length);

        console.log("\n🎉 Database seeded successfully!");
        console.log("\n📊 Summary:");
        console.log(`   Users: ${users.length}`);
        console.log(`   Products: ${products.length}`);
        console.log(`   Carts: ${carts.length}`);
        console.log(`   Orders: ${orders.length}`);

        process.exit(0);
    } catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }
};

seedDatabase();