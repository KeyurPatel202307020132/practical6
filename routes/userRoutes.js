const express = require("express");
const router = express.Router();
const { getData, addData } = require("../config/db");

router.post("/", (req, res) => {
    const user = addData("users", req.body);
    res.json(user);
});

router.get("/", (req, res) => {
    const users = getData("users");
    res.json(users);
});

module.exports = router;