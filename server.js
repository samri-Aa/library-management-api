require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());

// Connect to MongoDB
connectDB();

// Import routes
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");

// Use routes
app.use("/api/books", bookRoutes);
app.use("/api/members", memberRoutes);

app.get("/", (req, res) => {
    res.send("Library Management API is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});