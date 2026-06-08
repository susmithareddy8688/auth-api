require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// ROUTES MUST BE HERE
const authRoutes = require("./routes/authRoutes");
app.use("/api/v1/auth", authRoutes);

// TEST ROUTE (VERY IMPORTANT)
app.get("/", (req, res) => {
    res.json({ message: "Server is working" });
});

// DB
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});