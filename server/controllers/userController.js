const User    = require("../models/User");
const Profile = require("../models/Profile");
const cloudinary = require("../config/cloudinary");

// @desc    Get user profile (own)
// @route   GET /api/users/profile
// @access  Private
const getMyProfile = async (req, res) => {
    const profile = await Profile.findOne({ user: req.user._id }).populate(
        "user",
        "name email role avatar"
    );
    if (!profile) { res.status(404); throw new Error("Profile not found"); }
    res.json(profile);
};

// @desc    Get public profile by userId
// @route   GET /api/users/:id/profile
// @access  Public
const getProfileById = async (req, res) => {
    const profile = await Profile.findOne({ user: req.params.id }).populate(
        "user",
        "name avatar role"
    );
    if (!profile) { res.status(404); throw new Error("Profile not found"); }
    res.json(profile);
};

// @desc    Update profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
    const profile = await Profile.findOneAndUpdate(
        { user: req.user._id },
        { ...req.body },
        { new: true, runValidators: true, upsert: true }
    );
    res.json(profile);
};

// @desc    Upload resume
// @route   POST /api/users/resume
// @access  Private/JobSeeker
const uploadResume = async (req, res) => {

    console.log("Got POST Req at uploadResume");

    if (!req.file) { res.status(400); throw new Error("No file uploaded"); }

    const profile = await Profile.findOne({ user: req.user._id });

    // Delete old resume from Cloudinary
    if (profile?.resume?.publicId) {
        await cloudinary.uploader.destroy(profile.resume.publicId, {
            resource_type: "raw",
        });
    }

    profile.resume = {
        url:       req.file.path || req.file.secure_url,
        publicId:  req.file.filename || req.file.public_id,
        updatedAt: Date.now(),
    };
    await profile.save();

    res.json({ message: "Resume uploaded", resume: profile.resume });
};

// @desc    Change user role
// @route   PATCH /api/users/role
// @access  Private
const changeRole = async (req, res) => {
    const { role } = req.body;
    if (!["jobseeker", "employer"].includes(role)) {
        res.status(400); throw new Error("Invalid role");
    }
    const user = await User.findByIdAndUpdate(
        req.user._id,
        { role },
        { new: true }
    );
    res.json({ message: `Role updated to ${user.role}`, role: user.role });
};

// @desc    Update user basic info (name, avatar)
// @route   PATCH /api/users/me
// @access  Private
const updateMe = async (req, res) => {
    const allowed  = ["name", "avatar"];
    const updates  = {};
    allowed.forEach((field) => {
        if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
        new: true, runValidators: true,
    });
    res.json(user);
};

// @desc    Deactivate own account
// @route   DELETE /api/users/me
// @access  Private
const deactivateAccount = async (req, res) => {
    await User.findByIdAndUpdate(req.user._id, { isActive: false });
    res.json({ message: "Account deactivated. Contact support to reactivate." });
};

module.exports = {
    getMyProfile,
    getProfileById,
    updateProfile,
    uploadResume,
    changeRole,
    updateMe,
    deactivateAccount,
};