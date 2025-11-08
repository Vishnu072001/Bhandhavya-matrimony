const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { auth, adminAuth } = require('../middleware/auth');

// Temporary route to create initial admin user
router.post('/setup', async (req, res) => {
    try {
        // Protect setup endpoint: require a setup token header that matches ADMIN_SETUP_TOKEN env var
        const setupToken = req.header('x-admin-setup-token');
        if (!process.env.ADMIN_SETUP_TOKEN || !setupToken || setupToken !== process.env.ADMIN_SETUP_TOKEN) {
            return res.status(403).json({ message: 'Admin setup forbidden. Set ADMIN_SETUP_TOKEN to enable.' });
        }

        const adminExists = await User.findOne({ profileType: 'admin' });
        if (adminExists) {
            return res.status(400).json({ message: 'Admin user already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        const admin = new User({
            name: 'Admin',
            email: 'admin@bhandhavya.com',
            password: hashedPassword,
            profileType: 'admin',
            isVerified: true
        });

        await admin.save();
        res.status(201).json({ message: 'Admin user created successfully' });
    } catch (error) {
        console.error('Error in /api/admin/setup:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Admin Login
// Admin Login (Updated)
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // 1️⃣ Validate input
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    // 2️⃣ Check for admin in DB
    const admin = await User.findOne({ email: username, profileType: 'admin' });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 3️⃣ Verify password hash
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 4️⃣ Sign JWT with "isAdmin" flag
    const token = jwt.sign(
      { id: admin._id, profileType: 'admin', isAdmin: true },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        name: admin.name,
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});


// Get Dashboard Stats
router.get('/dashboard', adminAuth, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ profileType: 'user' });
        const pendingVerifications = await User.countDocuments({ 
            profileType: 'user',
            isVerified: false
        });
        const todayRegistrations = await User.countDocuments({
            profileType: 'user',
            createdAt: {
                $gte: new Date(new Date().setHours(0, 0, 0, 0))
            }
        });

        res.json({
            totalUsers,
            pendingVerifications,
            todayRegistrations
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get Pending Verifications
router.get('/pending-verifications', adminAuth, async (req, res) => {
    try {
        const users = await User.find({ 
            profileType: 'user',
            isVerified: false
        }).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Verify User
router.put('/verify-user/:id', adminAuth, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { isVerified: true },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete User
router.delete('/delete-user/:id', adminAuth, async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User deleted', user });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});
// Validate admin token (used by frontend to check auth)
router.get('/validate', async (req, res) => {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) return res.status(401).json({ valid: false, message: 'No token' });

    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.profileType !== 'admin') {
      return res.status(403).json({ valid: false, message: 'Not an admin' });
    }

    res.status(200).json({ valid: true, message: 'Token valid', admin: decoded });
  } catch (err) {
    res.status(401).json({ valid: false, message: 'Token invalid or expired' });
  }
});
// Update admin credentials
router.put("/update-credentials", adminAuth, async (req, res) => {
  try {
    const { currentPassword, newUsername, newPassword } = req.body;
    const admin = await User.findOne({ profileType: "admin" });
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid current password" });

    if (newUsername && newUsername.trim() !== "") {
      admin.email = newUsername;
    }

    if (newPassword && newPassword.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      admin.password = await bcrypt.hash(newPassword, salt);
    }

    await admin.save();
    return res.json({ message: "Credentials updated successfully" });
  } catch (error) {
    console.error("Error updating admin credentials:", error);
    res.status(500).json({ message: "Server error" });
  }
});





module.exports = router;
