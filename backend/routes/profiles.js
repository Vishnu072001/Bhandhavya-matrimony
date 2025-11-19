const express = require("express");
const router = express.Router();
const multer = require("multer");
const { storage } = require("../config/cloudinary");
const Profile = require("../models/Profile");

const upload = multer({ storage });

/* -------------------------------------------------------------------------- */
/* ✅ CREATE PROFILE (photos + bioData upload) */
/* -------------------------------------------------------------------------- */
router.post(
  "/",
  upload.fields([
    { name: "photos", maxCount: 10 },
    { name: "bioData", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      console.log("📥 Received new profile POST");
      console.log("Files received:", req.files);

      const photos = req.files?.photos?.map((f) => f.path) || [];
      const bioData = req.files?.bioData?.[0]?.path || null;

      console.log("✅ Uploaded URLs:", { photos, bioData });

      const profile = new Profile({
        ...req.body,
        photos,
        bioData,
      });

      await profile.save();
      console.log("✅ Profile saved:", profile._id);

      res.status(201).json({
        message: "Profile created successfully",
        profile,
      });
    } catch (err) {
      console.error("❌ Error saving profile:", err);
      res.status(500).json({
        message: "Error saving profile",
        error: err.message,
      });
    }
  }
);

/* ✅ GET ALL PROFILES OR SEARCH */
router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { qualification: { $regex: search, $options: "i" } },
            { job: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const profiles = await Profile.find(filter).sort({ createdAt: -1 });
    res.status(200).json(profiles);
  } catch (error) {
    console.error("❌ Error fetching profiles:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

/* ✅ GET ONE PROFILE */
router.get("/:id", async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile)
      return res.status(404).json({ message: "Profile not found" });
    res.status(200).json(profile);
  } catch (err) {
    console.error("❌ Error fetching profile:", err.message);
    res.status(500).json({ message: "Error fetching profile" });
  }
});

/* ✅ UPDATE PROFILE */
router.put(
  "/:id",
  upload.fields([
    { name: "photos", maxCount: 10 },
    { name: "bioData", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const existingProfile = await Profile.findById(req.params.id);
      if (!existingProfile)
        return res.status(404).json({ message: "Profile not found" });

      if (req.body.dob === "null" || req.body.dob === "" || !req.body.dob)
        req.body.dob = null;

      const newPhotos = req.files?.photos?.map((f) => f.path) || [];
      const newBioData =
        req.files?.bioData?.[0]?.path || existingProfile.bioData;

      const updatedProfile = await Profile.findByIdAndUpdate(
        req.params.id,
        {
          ...req.body,
          photos: [...(existingProfile.photos || []), ...newPhotos],
          bioData: newBioData,
          updatedAt: new Date(),
        },
        { new: true }
      );

      console.log("✅ Updated profile:", req.params.id);
      res.status(200).json({
        message: "Profile updated successfully",
        updatedProfile,
      });
    } catch (err) {
      console.error("❌ Error updating profile:", err.message);
      res.status(500).json({
        message: "Error updating profile",
        error: err.message,
      });
    }
  }
);

/* ✅ DELETE PROFILE */
router.delete("/:id", async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile)
      return res.status(404).json({ message: "Profile not found" });

    await Profile.findByIdAndDelete(req.params.id);
    console.log("🗑️ Profile deleted:", req.params.id);
    res.status(200).json({ message: "Profile deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting profile:", err.message);
    res.status(500).json({ message: "Error deleting profile" });
  }
});

module.exports = router;
