
require("dotenv").config();

const aiRoutes = require("./routes/aiRoutes");

const taskRoutes = require("./routes/taskRoutes");

const protect = require("./middleware/authMiddleware");

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);

// Task routes
app.use("/api/tasks", taskRoutes);

// AI routes
app.use("/api/ai", aiRoutes);


// Test route
app.get("/", (req, res) => {
    res.send("TaskFlow Backend is Running!");
});

app.get("/api/auth/profile", protect, (req, res) => {
    res.status(200).json({
        message: "You are authorized!",
        userId: req.userId
    });
});

const PORT = process.env.PORT || 5000;

// Connect database, then start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
