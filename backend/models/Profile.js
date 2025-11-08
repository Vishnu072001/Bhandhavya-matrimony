// backend/models/Profile.js
const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String },
  dob: { type: Date }, // ✅ FIXED — changed from String to Date
  time: String,
  place: String,
  height: String,
  maritalStatus: String,
  qualification: String,
  job: String,
  working: String,
  annualIncome: String,
  father: String,
  mother: String,
  brothers: String,
  sisters: String,
  familyType: String,
  rashi: String,
  nakshatra: String,
  contactNumber: String,
  alternativeNumber: String,
  address: String,

  // ✅ Multiple photos supported
  photos: [String],

  // ✅ Biodata file
  bioData: String
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
