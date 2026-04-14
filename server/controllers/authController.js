const crypto              = require("crypto");
const { validationResult } = require("express-validator");
const User                 = require("../models/User");
const Token                = require("../models/Token");
const Profile              = require("../models/Profile");
const { generateToken, clearToken } = require("../utils/generateToken");
const {
    sendWelcomeEmail,
    sendPasswordResetEmail,
} = require("../utils/emailService");
const { registerValidator } =  require("express-validator");

// ── Helper ────────────────────────────────────────────────────────
const validate = (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400);
        throw new Error(errors.array().map((e) => e.msg).join(", "));
    }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
    registerValidator();

    validate(req, res);
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        res.status(400);
        throw new Error("Email already registered");
    }

    const user = await User.create({ name, email, password, role });
    // Create blank profile
    await Profile.create({ user: user._id });

    const token = generateToken(res, user._id);

    try { await sendWelcomeEmail(user); } catch (_) { /* non-blocking */ }

    res.status(201).json({
        _id:   user._id,
        name:  user.name,
        email: user.email,
        role:  user.role,
        token,
    });
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
    validate(req, res);
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    // if (!user || !(await user.matchPassword(password))) {

    if (!user || password !== user.password) {
        res.status(401);
        throw new Error("Invalid email or password");
    }
    if (!user.isActive) {
        res.status(403);
        throw new Error("Account deactivated. Contact support.");
    }

    user.lastLogin = Date.now();
    await user.save({ validateBeforeSave: false });

    const token = generateToken(res, user._id);

    res.json({
        _id:   user._id,
        name:  user.name,
        email: user.email,
        role:  user.role,
        token,
    });
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
const logout = (req, res) => {
    clearToken(res);
    res.json({ message: "Logged out successfully" });
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    const user = await User.findById(req.user._id);
    res.json(user);
};

// @desc    Forgot password — send reset email
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        // Respond generically to prevent email enumeration
        return res.json({ message: "If that email exists, a reset link has been sent." });
    }

    await Token.deleteMany({ user: user._id, type: "passwordReset" });

    const rawToken  = Token.generateToken();
    const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");

    await Token.create({ user: user._id, token: hashedToken, type: "passwordReset" });

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${rawToken}`;
    await sendPasswordResetEmail(user, resetUrl);

    res.json({ message: "If that email exists, a reset link has been sent." });
};

// @desc    Reset password
// @route   PUT /api/auth/reset-password/:token
// @access  Public
const resetPassword = async (req, res) => {
    validate(req, res);
    const hashedToken = crypto
        .createHash("sha256")
        .update(req.params.token)
        .digest("hex");

    const tokenDoc = await Token.findOne({
        token:     hashedToken,
        type:      "passwordReset",
        expiresAt: { $gt: Date.now() },
    });

    if (!tokenDoc) {
        res.status(400);
        throw new Error("Token is invalid or has expired");
    }

    const user = await User.findById(tokenDoc.user);
    user.password = req.body.password;
    await user.save();
    await tokenDoc.deleteOne();

    const token = generateToken(res, user._id);
    res.json({ message: "Password reset successful", token });
};

// @desc    Change password (authenticated)
// @route   PUT /api/auth/change-password
// @access  Private
const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select("+password");

    if (!(await user.matchPassword(currentPassword))) {
        res.status(400);
        throw new Error("Current password is incorrect");
    }
    user.password = newPassword;
    await user.save();

    res.json({ message: "Password changed successfully" });
};

module.exports = {
    register,
    login,
    logout,
    getMe,
    forgotPassword,
    resetPassword,
    changePassword,
};