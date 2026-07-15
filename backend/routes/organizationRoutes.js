const express = require("express");
const router = express.Router();

const {
  createOrganization,
  organizationLogin,
  getOrganizations,
  deleteOrganization,
} = require("../controllers/organizationController");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

// Create Organization (Super Admin)
router.post("/", createOrganization);

// Organization Login
router.post("/login", organizationLogin);

// Get All Organizations (Super Admin only)
router.get(
  "/",
  auth,
  role("super_admin"),
  getOrganizations
);
router.delete("/:id", deleteOrganization);

module.exports = router;