import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// @desc    Update user profile & settings
// @route   PUT /api/user/profile
router.put("/profile", protect, async (req, res) => {
  const { fullName, email, password, settings } = req.body;

  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    if (fullName) user.fullName = fullName;
    if (email) {
      // Check if email already taken
      const emailTaken = await User.findOne({ email, _id: { $ne: user._id } });
      if (emailTaken) {
        return res.status(400).json({ success: false, error: "Email is already in use" });
      }
      user.email = email;
    }

    if (password) {
      user.password = password; // pre-save hook will hash it
    }

    if (settings) {
      if (settings.units) user.settings.units = settings.units;
      if (settings.theme) user.settings.theme = settings.theme;
    }

    await user.save();

    res.json({
      success: true,
      data: {
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        plan: user.plan,
        settings: user.settings,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
