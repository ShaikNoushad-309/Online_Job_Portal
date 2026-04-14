const { body, param, query } = require("express-validator");

// ── Auth ─────────────────────────────────────────────────────────

const registerValidator = [
    body("name").trim().notEmpty().withMessage("Name is required")
        .isLength({ max: 50 }).withMessage("Name max 50 characters"),
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    body("role").optional().isIn(["jobseeker", "employer"]).withMessage("Invalid role"),
];

//  =========  built just to learn ===========
// const newValidator = [
//     body("password").isEmpty().withMessage("Password cannot be empty").trim().isEmail().withMessage("Valid email is required").normalizeEmail(),
// ]

const loginValidator = [
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("password").notEmpty().withMessage("Password is required"),
];

const passwordResetValidator = [
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];

// ── Jobs ─────────────────────────────────────────────────────────

const createJobValidator = [
    body("title").trim().notEmpty().withMessage("Job title is required"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("location").trim().notEmpty().withMessage("Location is required"),
    body("jobType")
        .optional()
        .isIn(["full-time", "part-time", "contract", "internship", "freelance"])
        .withMessage("Invalid job type"),
    body("salaryMin").optional().isNumeric().withMessage("Salary min must be a number"),
    body("salaryMax").optional().isNumeric().withMessage("Salary max must be a number"),
];

// ── Applications ─────────────────────────────────────────────────

const applyValidator = [
    body("coverLetter").optional().isLength({ max: 2000 }).withMessage("Cover letter max 2000 chars"),
];

const updateStatusValidator = [
    body("status")
        .isIn(["pending", "reviewed", "shortlisted", "rejected", "hired"])
        .withMessage("Invalid status"),
];

// ── Pagination ───────────────────────────────────────────────────

const paginationValidator = [
    query("page").optional().isInt({ min: 1 }).withMessage("Page must be a positive integer"),
    query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("Limit must be 1–100"),
];

// ── ObjectId ─────────────────────────────────────────────────────

const mongoIdValidator = (field = "id") =>
    param(field).isMongoId().withMessage(`Invalid ${field}`);

module.exports = {
    registerValidator,
    loginValidator,
    passwordResetValidator,
    createJobValidator,
    applyValidator,
    updateStatusValidator,
    paginationValidator,
    mongoIdValidator,
};