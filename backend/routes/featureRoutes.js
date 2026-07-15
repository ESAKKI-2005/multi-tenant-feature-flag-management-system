const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");

const {
  createFeature,
  getFeatures,
  toggleFeature,
  deleteFeature,
  checkFeature,
} = require("../controllers/featureController");

// Get all features
router.get("/", auth, getFeatures);

// Get feature by ID
router.get("/:id", auth, getFeatures);

// Create feature (Super Admin only)
router.post("/", auth, role("super_admin"), createFeature);

// Toggle feature (Super Admin only)
router.put("/:id", auth, role("super_admin"), toggleFeature);

// Delete feature (Super Admin only)
router.delete("/:id", auth, role("super_admin"), deleteFeature);

// Check feature (Authenticated Organization)
router.post("/check", checkFeature);

module.exports = router;