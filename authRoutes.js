const express = require("express");
const router = express.Router();

router.post("/register", (req, res) => {
    res.json({ message: "REGISTER ROUTE WORKING" });
});

module.exports = router;