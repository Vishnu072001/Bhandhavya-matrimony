const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Profile = require('../models/Profile');

// Ensure upload folder exists
const uploadPath = path.join(__dirname, '..', 'uploads', 'profiles');
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname.replace(/\s+/g, '_');
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

// ✅ Create new profile with multiple photos
router.post('/', upload.fields([{ name: 'photos', maxCount: 10 }, { name: 'bioData', maxCount: 1 }]), async (req, res) => {
  try {
    const data = req.body;
    const photos = req.files?.photos?.map(file => file.filename) || [];
    const bioData = req.files?.bioData?.[0]?.filename || null;

    const profile = new Profile({ ...data, photos, bioData });
    await profile.save();

    res.status(201).json({ message: 'Profile created successfully', profile });
  } catch (err) {
    console.error('Profile save error:', err);
    res.status(500).json({ message: 'Error saving profile', error: err.message });
  }
});

// ✅ Get all profiles
router.get('/', async (req, res) => {
  try {
    const profiles = await Profile.find().sort({ createdAt: -1 });
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching profiles' });
  }
});

// ✅ Get single profile
router.get('/:id', async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching profile' });
  }
});

// ✅ Update profile (add new photos, replace biodata)
router.put('/:id', upload.fields([{ name: 'photos', maxCount: 10 }, { name: 'bioData', maxCount: 1 }]), async (req, res) => {
  try {
    const existing = await Profile.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: 'Profile not found' });

    const newPhotos = req.files?.photos?.map(file => file.filename) || [];
    const bioData = req.files?.bioData?.[0]?.filename || existing.bioData;

    const updatedProfile = await Profile.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        photos: [...existing.photos, ...newPhotos], // append new photos
        bioData,
        updatedAt: new Date()
      },
      { new: true }
    );

    res.json({ message: 'Profile updated successfully', updatedProfile });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ message: 'Error updating profile' });
  }
});

// ✅ Delete profile (with photo + biodata cleanup)
router.delete('/:id', async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    profile.photos.forEach(photo => {
      const photoPath = path.join(uploadPath, photo);
      if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
    });

    if (profile.bioData) {
      const bioPath = path.join(uploadPath, profile.bioData);
      if (fs.existsSync(bioPath)) fs.unlinkSync(bioPath);
    }

    await Profile.findByIdAndDelete(req.params.id);
    res.json({ message: 'Profile deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting profile' });
  }
});

module.exports = router;
