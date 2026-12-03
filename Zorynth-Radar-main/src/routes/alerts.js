import express from "express";
import { protect } from "../middleware/auth.js";
import Alert from "../models/Alert.js";

const router = express.Router();

// @desc    Get user's configured alerts
// @route   GET /api/alerts
router.get("/", protect, async (req, res) => {
  try {
    const alerts = await Alert.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: alerts });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @desc    Configure a new alert threshold
// @route   POST /api/alerts
router.post("/", protect, async (req, res) => {
  const { cityName, lat, lon, metric, condition, value } = req.body;

  if (!cityName || lat === undefined || lon === undefined || !metric || !condition || value === undefined) {
    return res.status(400).json({ success: false, error: "Please provide all required alert parameters" });
  }

  try {
    const newAlert = await Alert.create({
      userId: req.user._id,
      cityName,
      lat,
      lon,
      metric,
      condition,
      value,
    });

    res.status(201).json({ success: true, data: newAlert });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// @desc    Delete/Remove an alert threshold
// @route   DELETE /api/alerts/:id
router.delete("/:id", protect, async (req, res) => {
  try {
    const alert = await Alert.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!alert) {
      return res.status(404).json({ success: false, error: "Alert threshold configuration not found" });
    }

    res.json({ success: true, message: "Alert configuration deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
