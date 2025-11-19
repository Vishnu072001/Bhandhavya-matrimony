const mongoose = require("mongoose");

const SharedMatchSchema = new mongoose.Schema({
  baseProfileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Profile",
    required: true,
  },
  sharedProfiles: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
    },
  ],
  sharedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("SharedMatch", SharedMatchSchema);
