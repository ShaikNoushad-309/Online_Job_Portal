const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        job: {
            type:     mongoose.Schema.Types.ObjectId,
            ref:      "Job",
            required: true,
        },
        applicant: {
            type:     mongoose.Schema.Types.ObjectId,
            ref:      "User",
            required: true,
        },
        coverLetter: {
            type:      String,
            maxlength: 2000,
        },
        resumeUrl: {
            type: String, // snapshot URL at time of apply
        },
        status: {
            type:    String,
            enum:    ["pending", "reviewed", "shortlisted", "rejected", "hired"],
            default: "pending",
        },
        statusHistory: [
            {
                status:    { type: String },
                changedAt: { type: Date, default: Date.now },
                note:      { type: String },
            },
        ],
        appliedAt: {
            type:    Date,
            default: Date.now,
        },
        isWithdrawn: {
            type:    Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

// One application per job per user
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);