const express = require("express");
const router = express.Router();
const { getData, addData } = require("../config/db");

router.post("/", (req, res) => {
    const cart = addData("carts", req.body);
    res.json(cart);
});

router.get("/", (req, res) => {
    const carts = getData("carts");
    res.json(carts);
});

module.exports = router;