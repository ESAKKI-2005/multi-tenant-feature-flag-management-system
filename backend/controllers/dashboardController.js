const Organization = require("../models/Organization");
const FeatureFlag = require("../models/FeatureFlag");

exports.getStatistics = async (req, res) => {
  try {
    const totalOrganizations = await Organization.countDocuments();

    const totalFeatures = await FeatureFlag.countDocuments();

    const enabledFeatures = await FeatureFlag.countDocuments({
      enabled: true,
    });

    const disabledFeatures = await FeatureFlag.countDocuments({
      enabled: false,
    });

    res.json({
      totalOrganizations,
      totalFeatures,
      enabledFeatures,
      disabledFeatures,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
