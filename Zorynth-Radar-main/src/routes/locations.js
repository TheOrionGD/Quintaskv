import express from "express";
import { protect } from "../middleware/auth.js";
import SavedLocation from "../models/SavedLocation.js";

const router = express.Router();

// @desc    Get user's saved locations
// @route   GET /api/locations
router.get("/", protect, async (req, res) => {
  try {
    const locations = await SavedLocation.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: locations });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @desc    Save a new location
// @route   POST /api/locations
router.post("/", protect, async (req, res) => {
  const { name, country, lat, lon } = req.body;

  if (!name || !country || lat === undefined || lon === undefined) {
    return res.status(400).json({ success: false, error: "Please provide name, country, lat, and lon" });
  }

  try {
    // Check if already saved
    const exists = await SavedLocation.findOne({ userId: req.user._id, lat, lon });
    if (exists) {
      return res.status(400).json({ success: false, error: "Location already saved" });
    }

    const newLocation = await SavedLocation.create({
      userId: req.user._id,
      name,
      country,
      lat,
      lon,
    });

    res.status(201).json({ success: true, data: newLocation });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @desc    Remove a saved location
// @route   DELETE /api/locations/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    const location = await SavedLocation.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!location) {
      return res.status(404).json({ success: false, error: "Saved location not found" });
    }

    res.json({ success: true, message: "Location removed successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
