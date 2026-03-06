const express = require("express");
const router = express.Router();
const { getData, addData } = require("../config/db");

router.post("/", (req, res) => {
    const order = addData("orders", req.body);
    res.json(order);
});

router.get("/", (req, res) => {
    const orders = getData("orders");
    res.json(orders);
});

module.exports = router;