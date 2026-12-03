import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { logger } from "./src/utils/logger.js";

// Load routes
import authRoutes from "./src/routes/auth.js";
import userRoutes from "./src/routes/user.js";
import weatherRoutes from "./src/routes/weather.js";
import locationRoutes from "./src/routes/locations.js";
import alertRoutes from "./src/routes/alerts.js";
import exportRoutes from "./src/routes/export.js";

// Load models for seeding
import User from "./src/models/User.js";
import SavedLocation from "./src/models/SavedLocation.js";
import Alert from "./src/models/Alert.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || process.env.VITE_PORT || 3000;

// Resolve paths for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(logger.middleware());

// Serve static frontend files
app.use(express.static(path.join(__dirname, "public")));

// Register API routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/export", exportRoutes);

// Fallback HTML router for SPA (serves index.html on frontend page navigation)
app.get("*", (req, res, next) => {
  // If requesting api, let it pass (it will 404 naturally if unregistered)
  if (req.url.startsWith("/api")) {
    return next();
  }
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Database Seeder
async function seedDatabase() {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      logger.info("database", "Database is empty. Seeding default demo data...");

      // Create Alex Morgan
      const seededUser = await User.create({
        fullName: "Alex Morgan",
        username: "amorgan_wx",
        email: "alex.morgan@enterprise.com",
        password: "password123", // Will hash automatically in pre-save hook
        plan: "Professional Plan",
        settings: {
          units: "metric",
          theme: "light",
        },
      });

      logger.info("database", `Seeded User: ${seededUser.fullName} (Password: password123)`);

      // Seed locations
      const defaultLocations = [
        { name: "London", country: "GB", lat: 51.5074, lon: -0.1278, userId: seededUser._id },
        { name: "San Francisco", country: "US", lat: 37.7749, lon: -122.4194, userId: seededUser._id },
        { name: "Tokyo", country: "JP", lat: 35.6762, lon: 139.6503, userId: seededUser._id },
        { name: "Chennai", country: "IN", lat: 13.0827, lon: 80.2707, userId: seededUser._id },
      ];

      await SavedLocation.insertMany(defaultLocations);
      logger.info("database", "Seeded default saved locations.");

      // Seed default alert criteria
      await Alert.create({
        userId: seededUser._id,
        cityName: "Chennai",
        lat: 13.0827,
        lon: 80.2707,
        metric: "temp",
        condition: "greater_than",
        value: 30,
        isActive: true,
      });
      logger.info("database", "Seeded default alert criteria.");
    }
  } catch (err) {
    logger.error("database", "Database seeding failed:", err);
  }
}

app.listen(PORT, () => {
  logger.system("server", `Zorynth-Radar Server is running on http://localhost:${PORT}`);

  // Connect to MongoDB
  const MONGODB_URI = process.env.MONGODB_URI || process.env.VITE_MONGODB_URI || "mongodb://127.0.0.1:27017/weatherscope";
  const dbName = process.env.VITE_MONGODB_DATABSE_NAME || process.env.MONGODB_DATABSE_NAME || "weatherscope";
  logger.info("database", `Connecting to MongoDB database [${dbName}] at: ${MONGODB_URI}`);

  mongoose
    .connect(MONGODB_URI, { dbName })
    .then(async () => {
      logger.info("database", "Connected to MongoDB successfully.");
      await seedDatabase();
    })
    .catch((err) => {
      logger.error("database", "MongoDB connection failed:", err);
    });
});
