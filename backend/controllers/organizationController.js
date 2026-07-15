const Organization = require("../models/Organization");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Create Organization
exports.createOrganization = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if organization already exists
    const existingOrganization = await Organization.findOne({ email });

    if (existingOrganization) {
      return res.status(400).json({
        message: "Organization already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save organization
    const organization = await Organization.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Organization Created",
      organization,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Organization Login
exports.organizationLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const organization = await Organization.findOne({ email });

    if (!organization) {
      return res.status(404).json({
        message: "Organization not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, organization.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      {
        id: organization._id,
        organization: organization.id,
        role: "super_admin",
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      message: "Organization logged in successfully",
      organization,
      token,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get All Organizations
exports.getOrganizations = async (req, res) => {
  try {
    const organizations = await Organization.find();

    res.status(200).json(organizations);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.getOrganization = async (req, res) => {
  try {
    const organizations = await Organization.find().select("-password");
    res.json(organizations);
    res.status(200).json(organizations);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.deleteOrganization = async (req, res) => {
  try {
    await Organization.findByIdAndDelete(req.params.id);

    res.json({
      message: "Organization Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};