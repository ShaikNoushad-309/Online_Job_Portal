const { validationResult } = require("express-validator");
const Job         = require("../models/Job");
const Application = require("../models/Application");

const validate = (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400);
        throw new Error(errors.array().map((e) => e.msg).join(", "));
    }
};

// @desc    Get all open jobs (with search & filters)
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
    const {
        keyword, location, jobType, experienceLevel,
        category, isRemote, salaryMin, salaryMax,
        page = 1, limit = 10, sort = "-createdAt",
    } = req.query;

    const filter = { status: "open" };

    if (keyword) filter.$text = { $search: keyword };
    if (location)        filter.location        = { $regex: location, $options: "i" };
    if (jobType)         filter.jobType         = jobType;
    if (experienceLevel) filter.experienceLevel = experienceLevel;
    if (category)        filter.category        = { $regex: category, $options: "i" };
    if (isRemote)        filter.isRemote        = isRemote === "true";
    if (salaryMin)       filter.salaryMin       = { $gte: Number(salaryMin) };
    if (salaryMax)       filter.salaryMax       = { $lte: Number(salaryMax) };

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Job.countDocuments(filter);
    const jobs  = await Job.find(filter)
        .populate("employer", "name avatar")
        .sort(sort)
        .skip(skip)
        .limit(Number(limit));

    res.json({
        jobs,
        pagination: {
            total,
            page:       Number(page),
            limit:      Number(limit),
            totalPages: Math.ceil(total / Number(limit)),
        },
    });
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {
    const job = await Job.findById(req.params.id).populate(
        "employer",
        "name email avatar"
    );
    if (!job) { res.status(404); throw new Error("Job not found"); }

    job.views += 1;
    await job.save({ validateBeforeSave: false });

    res.json(job);
};

// @desc    Create job
// @route   POST /api/jobs
// @access  Private/Employer
const createJob = async (req, res) => {
    validate(req, res);
    const job = await Job.create({ ...req.body, employer: req.user._id });
    res.status(201).json(job);
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private/Employer (own job)
const updateJob = async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (!job) { res.status(404); throw new Error("Job not found"); }

    if (job.employer.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("Not authorised to update this job");
    }

    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, {
        new: true, runValidators: true,
    });
    res.json(updated);
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private/Employer (own job) or Admin
const deleteJob = async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (!job) { res.status(404); throw new Error("Job not found"); }

    if (
        job.employer.toString() !== req.user._id.toString() &&
        req.user.role !== "admin"
    ) {
        res.status(403);
        throw new Error("Not authorised to delete this job");
    }

    await Application.deleteMany({ job: job._id });
    await job.deleteOne();

    res.json({ message: "Job deleted successfully" });
};

// @desc    Get employer's own jobs
// @route   GET /api/jobs/employer/me
// @access  Private/Employer
const getMyJobs = async (req, res) => {
    const { page = 1, limit = 10, status } = req.query;
    const filter = { employer: req.user._id };
    if (status) filter.status = status;

    const skip  = (Number(page) - 1) * Number(limit);
    const total = await Job.countDocuments(filter);
    const jobs  = await Job.find(filter)
        .sort("-createdAt")
        .skip(skip)
        .limit(Number(limit));

    res.json({ jobs, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
};

// @desc    Toggle job status open/closed
// @route   PATCH /api/jobs/:id/status
// @access  Private/Employer
const toggleJobStatus = async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (!job) { res.status(404); throw new Error("Job not found"); }

    if (job.employer.toString() !== req.user._id.toString()) {
        res.status(403);
        throw new Error("Not authorised");
    }

    job.status = job.status === "open" ? "closed" : "open";
    await job.save();
    res.json({ message: `Job is now ${job.status}`, job });
};

module.exports = {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    getMyJobs,
    toggleJobStatus,
};