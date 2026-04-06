require("dotenv").config();
const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");
const errorHandler = require("./src/middlewares/errorHandler");

const authRoutes = require("./src/routes/auth.routes");
const userRoutes = require("./src/routes/user.routes");
const projectRoutes = require("./src/routes/project.routes");
const messageRoutes = require("./src/routes/message.routes");

const app = express();

let jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || String(jwtSecret).length < 16) {
  if (process.env.NODE_ENV === "production") {
    console.error("[auth] JWT_SECRET must be set (min 16 characters) in production.");
    process.exit(1);
  }
  jwtSecret = "portfolio-dev-jwt-secret-change-me";
  process.env.JWT_SECRET = jwtSecret;
  console.warn("[auth] Using default JWT_SECRET for development. Copy .env.example → .env and set a strong secret.");
}

// Connect to MongoDB
connectDB();

const clientUrl = process.env.CLIENT_URL || "http://localhost:5000";
app.use(cors({ origin: clientUrl, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/messages", messageRoutes);

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Server is running", data: null });
});

// Frontend tĩnh — ưu tiên FRONTEND_ROOT từ env, fallback về default path
const frontendRoot = process.env.FRONTEND_ROOT
  ? path.resolve(process.env.FRONTEND_ROOT)
  : path.join(__dirname, "..", "..", "FE_Webportfolio");

let frontendServed = false;
if (fs.existsSync(frontendRoot)) {
  app.use(express.static(frontendRoot, { index: ["index.html"] }));
  frontendServed = true;
} else {
  console.warn(
    `[static] Frontend folder not found: ${frontendRoot}\n` +
    "  Set FRONTEND_ROOT in .env to your FE_Webportfolio path, or restore the default folder layout."
  );
}

// API không khớp route
app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "Route not found", data: null });
});

app.use(errorHandler);

const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} [${process.env.NODE_ENV || "development"}]`);
  if (frontendServed) {
    console.log(`Frontend + API: serving static from ${frontendRoot}`);
  } else {
    console.log("API only (no static frontend mounted).");
  }
});