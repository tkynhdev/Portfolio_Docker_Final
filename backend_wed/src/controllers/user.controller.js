const User = require("../models/User");
const { sendSuccess, sendError } = require("../utils/response");

// GET /api/users/profile
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    return sendSuccess(res, "Profile fetched", user);
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/profile
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = [
      "fullName",
      "phone",
      "avatar",
      "bio",
      "title",
      "skills",
      "socialLinks",
    ];

    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    // Disallow email/password/role via this route
    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    return sendSuccess(res, "Profile updated", user);
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/change-password
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return sendError(res, "Current and new password are required");
    }
    if (newPassword.length < 6) {
      return sendError(res, "New password must be at least 6 characters");
    }

    const user = await User.findById(req.user._id);
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return sendError(res, "Current password is incorrect", 401);
    }

    user.password = newPassword;
    await user.save();

    return sendSuccess(res, "Password changed successfully");
  } catch (err) {
    next(err);
  }
};

// GET /api/users/public/:username  (public portfolio page)
const getPublicProfile = async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.params.username }).select(
      "-password -email -role -phone -__v"
    );
    if (!user) return sendError(res, "User not found", 404);
    return sendSuccess(res, "Public profile fetched", user);
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfile, updateProfile, changePassword, getPublicProfile };
