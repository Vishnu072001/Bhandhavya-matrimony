const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { auth } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: 'uploads/profiles',
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${path.extname(file.originalname)}`);
    }
});

const upload = multer({ 
    storage,
    limits: { fileSize: 5000000 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);
        if (extname && mimetype) {
            return cb(null, true);
        }
        cb(new Error('Images only!'));
    }
});

// Register User
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, ...profileData } = req.body;

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            name,
            email,
            password: hashedPassword,
            profile: profileData
        });

        await user.save();

        const token = jwt.sign(
            { id: user._id, profileType: 'user' },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(201).json({ token, user: { id: user._id, name, email } });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Login User
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email, profileType: 'user' });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user._id, profileType: 'user' },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({ token, user: { id: user._id, name: user.name, email } });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get User Profile
router.get('/profile', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Update Profile
router.put('/profile', auth, async (req, res) => {
    try {
        const updates = req.body;
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: { profile: updates } },
            { new: true }
        ).select('-password');

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Upload Profile Photo
router.post('/profile/photo', auth, upload.single('photo'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a file' });
        }

        const user = await User.findById(req.user.id);
        // Ensure profile and photos array exist
        if (!user.profile) user.profile = {};
        if (!Array.isArray(user.profile.photos)) user.profile.photos = [];
        user.profile.photos.push(req.file.filename);
        await user.save();

        res.json({ fileName: req.file.filename });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Search Matches
router.get('/matches', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const { preferences } = user.profile;

        const query = {
            _id: { $ne: req.user.id },
            profileType: 'user',
            isVerified: true
        };

        if (preferences) {
            if (preferences.ageRange) {
                const minDate = new Date();
                const maxDate = new Date();
                minDate.setFullYear(minDate.getFullYear() - preferences.ageRange.max);
                maxDate.setFullYear(maxDate.getFullYear() - preferences.ageRange.min);
                query['profile.dateOfBirth'] = { $gte: minDate, $lte: maxDate };
            }

            if (preferences.religion) {
                query['profile.religion'] = preferences.religion;
            }

            if (preferences.caste) {
                query['profile.caste'] = preferences.caste;
            }

            if (preferences.maritalStatus && preferences.maritalStatus.length > 0) {
                query['profile.maritalStatus'] = { $in: preferences.maritalStatus };
            }
        }

        const matches = await User.find(query).select('-password');
        res.json(matches);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;