const User        = require("../models/User");
const Job         = require("../models/Job");
const Application = require("../models/Application");
const Profile     = require("../models/Profile");

// @desc    Dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
    const [
        totalUsers, jobSeekers, employers,
        totalJobs, openJobs,
        totalApplications,
    ] = await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: "jobseeker" }),
        User.countDocuments({ role: "employer" }),
        Job.countDocuments(),
        Job.countDocuments({ status: "open" }),
        Application.countDocuments(),
    ]);

    res.json({
        users:        { total: totalUsers, jobSeekers, employers },
        jobs:         { total: totalJobs, open: openJobs },
        applications: { total: totalApplications },
    });
};

// @desc    Get all users (paginated)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
    const { page = 1, limit = 20, role, search } = req.query;
    const filter = {};
    if (role)   filter.role  = role;
    if (search) filter.name  = { $regex: search, $options: "i" };

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await User.countDocuments(filter);
    const users = await User.find(filter)
        .sort("-createdAt")
        .skip(skip)
        .limit(Number(limit));

    res.json({ users, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
};

// @desc    Activate / Deactivate user
// @route   PATCH /api/admin/users/:id/toggle
// @access  Private/Admin
const toggleUserStatus = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) { res.status(404); throw new Error("User not found"); }

    user.isActive = !user.isActive;
    await user.save({ validateBeforeSave: false });

    res.json({ message: `User ${user.isActive ? "activated" : "deactivated"}`, isActive: user.isActive });
};

// @desc    Delete user and their data
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) { res.status(404); throw new Error("User not found"); }

    await Promise.all([
        Profile.deleteOne({ user: user._id }),
        Job.deleteMany({ employer: user._id }),
        Application.deleteMany({ applicant: user._id }),
        user.deleteOne(),
    ]);

    res.json({ message: "User and associated data deleted" });
};

// @desc    Get all jobs (admin)
// @route   GET /api/admin/jobs
// @access  Private/Admin
const getAllJobs = async (req, res) => {
    const { page = 1, limit = 20, status } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Job.countDocuments(filter);
    const jobs  = await Job.find(filter)
        .populate("employer", "name email")
        .sort("-createdAt")
        .skip(skip)
        .limit(Number(limit));

    res.json({ jobs, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
};

// @desc    Force close / remove a job
// @route   DELETE /api/admin/jobs/:id
// @access  Private/Admin
const removeJob = async (req, res) => {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) { res.status(404); throw new Error("Job not found"); }
    await Application.deleteMany({ job: job._id });
    res.json({ message: "Job removed" });
};

module.exports = {
    getDashboardStats,
    getAllUsers,
    toggleUserStatus,
    deleteUser,
    getAllJobs,
    removeJob,
};