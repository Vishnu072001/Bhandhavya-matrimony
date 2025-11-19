// backend/routes/sharedMatches.js
const express = require("express");
const router = express.Router();
const SharedMatch = require("../models/SharedMatch");
const { adminAuth } = require("../middleware/auth");

/**
 * 🟢 POST /api/shared-matches
 * Save shared profiles for a base profile + auto-update reverse link
 */
router.post("/", adminAuth, async (req, res) => {
  try {
    const { baseProfileId, sharedProfiles } = req.body;

    // --- Validation ---
    if (!baseProfileId || !Array.isArray(sharedProfiles)) {
      return res.status(400).json({ message: "Invalid request data" });
    }
    if (sharedProfiles.length === 0) {
      return res.status(400).json({ message: "No profiles to share" });
    }

    // --- Step 1: Upsert main base profile record ---
    let baseRecord = await SharedMatch.findOne({ baseProfileId });
    if (baseRecord) {
      baseRecord.sharedProfiles = [
        ...new Set([...baseRecord.sharedProfiles.map(String), ...sharedProfiles]),
      ];
      baseRecord.sharedAt = Date.now();
    } else {
      baseRecord = new SharedMatch({ baseProfileId, sharedProfiles });
    }
    await baseRecord.save();

    // --- Step 2: Prepare reverse link updates for each shared profile ---
    const reverseOps = sharedProfiles.map(async (sharedId) => {
      try {
        let reverseRecord = await SharedMatch.findOne({ baseProfileId: sharedId });
        if (reverseRecord) {
          reverseRecord.sharedProfiles = [
            ...new Set([...reverseRecord.sharedProfiles.map(String), baseProfileId]),
          ];
          reverseRecord.sharedAt = Date.now();
          await reverseRecord.save();
        } else {
          const newReverse = new SharedMatch({
            baseProfileId: sharedId,
            sharedProfiles: [baseProfileId],
          });
          await newReverse.save();
        }
      } catch (innerErr) {
        console.error(`Error updating reverse match for ${sharedId}:`, innerErr);
      }
    });

    // Run all reverse updates concurrently
    await Promise.all(reverseOps);

    // --- Done ---
    res.status(200).json({
      message: "✅ Shared matches updated successfully (both directions)",
      baseProfileId,
      sharedProfilesCount: sharedProfiles.length,
    });
  } catch (error) {
    console.error("❌ Error saving shared matches:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});


/**
 * 🟡 GET /api/shared-matches/:baseProfileId
 * Fetch list of profiles already shared for a base profile
 */
router.get("/:baseProfileId", adminAuth, async (req, res) => {
  try {
    const { baseProfileId } = req.params;
    const record = await SharedMatch.findOne({ baseProfileId });

    if (!record) {
      return res.status(200).json({ sharedProfiles: [] });
    }

    res.status(200).json(record);
  } catch (error) {
    console.error("Error fetching shared matches:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
