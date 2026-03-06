const express = require("express");
const router = express.Router();
const { getData, addData } = require("../config/db");

// CREATE
router.post("/", (req, res) => {
    const product = addData("products", req.body);
    res.json(product);
});

// READ
router.get("/", (req, res) => {
    const products = getData("products");
    res.json(products);
});

// UPDATE
router.put("/:id", (req, res) => {
    const products = getData("products");
    const product = products.find(p => p._id === req.params.id);
    if (product) {
        Object.assign(product, req.body);
        res.json(product);
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

// DELETE
router.delete("/:id", (req, res) => {
    const products = getData("products");
    const index = products.findIndex(p => p._id === req.params.id);
    if (index !== -1) {
        products.splice(index, 1);
        res.json({ message: "Product deleted" });
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

module.exports = router;