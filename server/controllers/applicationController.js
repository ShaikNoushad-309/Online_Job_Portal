const { validationResult } = require("express-validator");
const Application = require("../models/Application");
const Job         = require("../models/Job");
const {
    sendApplicationStatusEmail,
    sendNewApplicationEmail,
} = require("../utils/emailService");

const validate = (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400);
        throw new Error(errors.array().map((e) => e.msg).join(", "));
    }
};

// @desc    Apply for a job
// @route   POST /api/applications/:jobId
// @access  Private/JobSeeker
const applyForJob = async (req, res) => {
    validate(req, res);
    const job = await Job.findById(req.params.jobId).populate("employer");
    if (!job) { res.status(404); throw new Error("Job not found"); }
    if (job.status !== "open") { res.status(400); throw new Error("Job is no longer accepting applications"); }

    const existing = await Application.findOne({
        job: job._id, applicant: req.user._id,
    });
    if (existing) { res.status(400); throw new Error("Already applied to this job"); }

    const application = await Application.create({
        job:         job._id,
        applicant:   req.user._id,
        coverLetter: req.body.coverLetter,
        resumeUrl:   req.file?.path || req.body.resumeUrl,
        statusHistory: [{ status: "pending" }],
    });

    job.applicantsCount += 1;
    await job.save({ validateBeforeSave: false });

    try { await sendNewApplicationEmail(job.employer, job, req.user); } catch (_) {}

    res.status(201).json(application);
};

// @desc    Get job seeker's own applications
// @route   GET /api/applications/me
// @access  Private/JobSeeker
const getMyApplications = async (req, res) => {
    const { page = 1, limit = 10, status } = req.query;
    const filter = { applicant: req.user._id, isWithdrawn: false };
    if (status) filter.status = status;

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Application.countDocuments(filter);
    const apps  = await Application.find(filter)
        .populate("job", "title location jobType employer status")
        .sort("-appliedAt")
        .skip(skip)
        .limit(Number(limit));

    res.json({ applications: apps, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
};

// @desc    Get all applicants for a job (employer view)
// @route   GET /api/applications/job/:jobId
// @access  Private/Employer
const getJobApplications = async (req, res) => {
    const job = await Job.findById(req.params.jobId);
    if (!job) { res.status(404); throw new Error("Job not found"); }
    if (job.employer.toString() !== req.user._id.toString()) {
        res.status(403); throw new Error("Not authorised");
    }

    const { page = 1, limit = 10, status } = req.query;
    const filter = { job: job._id };
    if (status) filter.status = status;

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Application.countDocuments(filter);
    const apps  = await Application.find(filter)
        .populate("applicant", "name email avatar")
        .sort("-appliedAt")
        .skip(skip)
        .limit(Number(limit));

    res.json({ applications: apps, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
};

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private
const getApplicationById = async (req, res) => {
    const app = await Application.findById(req.params.id)
        .populate("job")
        .populate("applicant", "name email avatar");

    if (!app) { res.status(404); throw new Error("Application not found"); }

    const isApplicant = app.applicant._id.toString() === req.user._id.toString();
    const isOwner     = app.job.employer?.toString() === req.user._id.toString();

    if (!isApplicant && !isOwner && req.user.role !== "admin") {
        res.status(403); throw new Error("Not authorised");
    }

    res.json(app);
};

// @desc    Update application status (employer)
// @route   PATCH /api/applications/:id/status
// @access  Private/Employer
const updateApplicationStatus = async (req, res) => {
    validate(req, res);
    const app = await Application.findById(req.params.id).populate("job").populate("applicant");

    if (!app) { res.status(404); throw new Error("Application not found"); }
    if (app.job.employer.toString() !== req.user._id.toString()) {
        res.status(403); throw new Error("Not authorised");
    }

    app.status = req.body.status;
    app.statusHistory.push({ status: req.body.status, note: req.body.note });
    await app.save();

    try { await sendApplicationStatusEmail(app.applicant, app.job, req.body.status); } catch (_) {}

    res.json(app);
};

// @desc    Withdraw application (job seeker)
// @route   DELETE /api/applications/:id
// @access  Private/JobSeeker
const withdrawApplication = async (req, res) => {
    const app = await Application.findById(req.params.id);
    if (!app) { res.status(404); throw new Error("Application not found"); }
    if (app.applicant.toString() !== req.user._id.toString()) {
        res.status(403); throw new Error("Not authorised");
    }
    if (["hired", "rejected"].includes(app.status)) {
        res.status(400); throw new Error("Cannot withdraw a finalised application");
    }

    app.isWithdrawn = true;
    await app.save();

    await Job.findByIdAndUpdate(app.job, { $inc: { applicantsCount: -1 } });

    res.json({ message: "Application withdrawn" });
};

module.exports = {
    applyForJob,
    getMyApplications,
    getJobApplications,
    getApplicationById,
    updateApplicationStatus,
    withdrawApplication,
};