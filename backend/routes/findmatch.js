const express = require("express");
const router = express.Router();
const Profile = require("../models/Profile");

// 🧠 Helper: calculate age
const calculateAge = (dob) => {
  if (!dob) return null;
  const date = new Date(dob);
  if (isNaN(date)) return null;
  const diff = Date.now() - date.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
};

// 🧠 Helper: normalize height (in cm)
const normalizeHeight = (value) => {
  if (!value) return null;
  const val = value.toString().trim().toLowerCase();
  if (val.includes("cm")) return parseFloat(val);
  if (val.includes("ft")) {
    const [ft, inch = 0] = val.split(/ft|in/).filter(Boolean).map(Number);
    return ft * 30.48 + inch * 2.54;
  }
  const numeric = parseFloat(val);
  return isNaN(numeric) ? null : numeric;
};

// ✅ POST /api/find-match
router.post("/", async (req, res) => {
  try {
    const { profileId, filters } = req.body;
    if (!profileId) return res.status(400).json({ message: "Profile ID is required" });

    const baseProfile = await Profile.findById(profileId);
    if (!baseProfile) return res.status(404).json({ message: "Profile not found" });

    const baseAge = calculateAge(baseProfile.dob);
    const baseHeight = normalizeHeight(baseProfile.height);

    // Get all other profiles
    let candidates = await Profile.find({ _id: { $ne: profileId } });

    console.log("🟢 Loaded profiles:", candidates.length);

    // ✅ Manual filtering in JS
    candidates = candidates.filter((p) => {
      if (!p) return false;

      const age = calculateAge(p.dob);
      const height = normalizeHeight(p.height);

      // Gender
      const matchesGender =
        !filters.gender ||
        p.gender?.toLowerCase() === filters.gender.toLowerCase();

      // Age Range
      const matchesAge =
        (!filters.minAge || age >= Number(filters.minAge)) &&
        (!filters.maxAge || age <= Number(filters.maxAge));

      // Height Range
      const matchesHeight =
        (!filters.minHeight || height >= Number(filters.minHeight)) &&
        (!filters.maxHeight || height <= Number(filters.maxHeight));

      // Qualification
      const matchesQualification =
        !filters.qualification ||
        (p.qualification &&
          p.qualification.toLowerCase().includes(filters.qualification.toLowerCase()));

      // Profession
      const matchesProfession =
        !filters.profession ||
        (p.job &&
          p.job.toLowerCase().includes(filters.profession.toLowerCase()));

      return (
        matchesGender &&
        matchesAge &&
        matchesHeight &&
        matchesQualification &&
        matchesProfession
      );
    });

    console.log("✅ Filtered matches:", candidates.length);

    // Scoring logic
    const scoredMatches = candidates.map((match) => {
      let score = 0;
      const matchAge = calculateAge(match.dob);
      const matchHeight = normalizeHeight(match.height);

      // Age difference
      if (baseAge && matchAge) {
        const diff = Math.abs(baseAge - matchAge);
        if (diff <= 2) score += 30;
        else if (diff <= 5) score += 20;
      }

      // Height difference
      if (baseHeight && matchHeight) {
        const diff = Math.abs(baseHeight - matchHeight);
        if (diff <= 5) score += 25;
        else if (diff <= 10) score += 15;
      }

      // Qualification
      if (
        baseProfile.qualification &&
        match.qualification &&
        baseProfile.qualification.toLowerCase() ===
          match.qualification.toLowerCase()
      ) {
        score += 20;
      }

      // Job
      if (
        baseProfile.job &&
        match.job &&
        baseProfile.job.toLowerCase() === match.job.toLowerCase()
      ) {
        score += 25;
      }

      return { ...match.toObject(), score };
    });

    scoredMatches.sort((a, b) => b.score - a.score);

    res.status(200).json({
      message: `${scoredMatches.length} matches found`,
      matches: scoredMatches,
    });
  } catch (err) {
    console.error("❌ Find Match Error:", err);
    res.status(500).json({ message: "Error finding matches", error: err.message });
  }
});

module.exports = router;
