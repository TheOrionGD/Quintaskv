import mongoose from "mongoose";

const savedLocationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  country: {
    type: String,
    required: true,
    trim: true,
  },
  lat: {
    type: Number,
    required: true,
  },
  lon: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Avoid duplicate saves for the same user
savedLocationSchema.index({ userId: 1, lat: 1, lon: 1 }, { unique: true });

const SavedLocation = mongoose.model("SavedLocation", savedLocationSchema);
export default SavedLocation;
