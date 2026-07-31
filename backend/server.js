const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// Load Environment Variables
dotenv.config();

// Database Connection
const connectDB = require("./config/database");

// Connect MongoDB
connectDB();

const app = express();

// Import Routes
const authRoutes = require("./routes/authRoutes");
const { verifyToken } = require("./middleware/authMiddleware");

// ================= Middleware =================
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// ================= Routes =================
app.use("/api/auth", authRoutes);
app.get("/api/profile", verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Profile fetched successfully",
        user: req.user
    });
});

// Test Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "🚀 Welcome to CraveAdda Backend API"
    });
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Backend is Working Successfully!"
    });
});

// ================= Start Server =================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});