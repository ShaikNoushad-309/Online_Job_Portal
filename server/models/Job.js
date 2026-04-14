const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        employer: {
            type:     mongoose.Schema.Types.ObjectId,
            ref:      "User",
            required: true,
        },
        title: {
            type:     String,
            required: [true, "Job title is required"],
            trim:     true,
        },
        description: {
            type:     String,
            required: [true, "Job description is required"],
        },
        requirements: [{ type: String }],
        responsibilities: [{ type: String }],
        skills:      [{ type: String }],
        location: {
            type:     String,
            required: [true, "Job location is required"],
        },
        isRemote: {
            type:    Boolean,
            default: false,
        },
        jobType: {
            type: String,
            enum: ["full-time", "part-time", "contract", "internship", "freelance"],
            default: "full-time",
        },
        experienceLevel: {
            type: String,
            enum: ["entry", "mid", "senior", "lead", "manager"],
            default: "entry",
        },
        salaryMin: { type: Number },
        salaryMax: { type: Number },
        salaryCurrency: { type: String, default: "INR" },
        category:  { type: String },
        deadline:  { type: Date },
        status: {
            type:    String,
            enum:    ["open", "closed", "draft"],
            default: "open",
        },
        applicantsCount: { type: Number, default: 0 },
        views:           { type: Number, default: 0 },
    },
    { timestamps: true }
);

// Text search index
jobSchema.index({ title: "text", description: "text", skills: "text" });

module.exports = mongoose.model("Job", jobSchema);