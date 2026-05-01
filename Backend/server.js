
const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

/* =========================
   MIDDLEWARE
========================= */

// JSON parser
app.use(express.json());

// CORS (better config for frontend/backend)
app.use(
  cors({
    origin: "*", // you can restrict later to frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// Static uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* =========================
   ROUTES
========================= */
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/category", require("./routes/categoryRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));

/* =========================
   HEALTH CHECK ROUTE
========================= */
app.get("/", (req, res) => {
  res.send("🚀 Backend is running successfully");
});

/* =========================
   GLOBAL ERROR HANDLER
========================= */
app.use((err, req, res, next) => {
  console.error("🔥 SERVER ERROR:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message,
  });
});

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});