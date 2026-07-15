const FeatureFlag = require("../models/FeatureFlag");

exports.createFeature = async (req, res) => {
  try {
    const { featureKey, organization } = req.body;

    const feature = await FeatureFlag.create({
      featureKey:req.body.featureKey,
      enabled: req.body.enabled,
      organization: req.user.organization,
    });

    res.status(201).json({
      message: "Feature Created",
      feature
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.getFeatures = async (req, res) => {
  try {
    const features = await FeatureFlag.find().populate("organization");

    res.json(features);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.toggleFeature = async (req, res) => {
  try {
    const feature = await FeatureFlag.findById(req.params.id);

    if (!feature) {
      return res.status(404).json({
        message: "Feature not found"
      });
    }

    feature.enabled = !feature.enabled;
    await feature.save();

    res.json({
      message: "Feature Updated",
      feature
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.getFeature = async (req, res) => {
  try {
    const feature = await FeatureFlag.findById(req.params.id)
      .populate("organization");

    if (!feature) {
      return res.status(404).json({
        message: "Feature not found"
      });
    }

    res.json(feature);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.deleteFeature = async (req, res) => {
  try {
    await FeatureFlag.findByIdAndDelete(req.params.id);

    res.json({
      message: "Feature Deleted Successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.checkFeature = async (req, res) => {
  try {
    const { featureKey, organization } = req.body;

    const feature = await FeatureFlag.findOne({
      featureKey,
      organization
    });

    if (!feature) {
      return res.status(404).json({
        message: "Feature not found"
      });
    }

    res.json({
      featureKey: feature.featureKey,
      enabled: feature.enabled
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.deleteFeature = async (req, res) => {
  try {
    await FeatureFlag.findByIdAndDelete(req.params.id);

    res.json({
      message: "Feature Deleted"
    });
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

exports.checkFeature = async (req, res) => {
  try {
    const { featureKey } = req.body;

    const feature = await FeatureFlag.findOne({ featureKey });

    if (!feature) {
      return res.status(404).json({
        message: "Feature not found",
      });
    }

    res.json({
      featureKey: feature.featureKey,
      enabled: feature.enabled,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};