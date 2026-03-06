const { getData, addData } = require("./config/db");

// Test the in-memory database functions
console.log("Testing in-memory database...");

console.log("Products:", getData("products").length);
console.log("Users:", getData("users").length);
console.log("Carts:", getData("carts").length);
console.log("Orders:", getData("orders").length);

console.log("\nFirst product:", getData("products")[0]);
console.log("First user:", getData("users")[0]);