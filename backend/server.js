const originalLog = console.log;
console.log = (...args) => {
  if (args.length === 1 && args[0] === "[object Object]") return;
  originalLog(...args);
};
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const connectDB = require("./config/db");

require("dotenv").config();

const app = express();
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ ROUTES
app.use("/api/admin", require("./routes/admin"));
app.use("/api/users", require("./routes/users"));
app.use("/api/profiles", require("./routes/profiles"));
app.use("/api/find-match", require("./routes/findmatch"));


// ✅ Shared Matches Route (your new one)
const sharedMatchesRoutes = require("./routes/sharedMatches.js");
app.use("/api/shared-matches", sharedMatchesRoutes);



// ✅ Ensure upload folder exists
const uploadsDir = path.join(__dirname, "uploads", "profiles");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
