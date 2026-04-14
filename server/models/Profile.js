const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema({
    institution: { type: String, required: true },
    degree:      { type: String, required: true },
    fieldOfStudy:{ type: String },
    from:        { type: Date,   required: true },
    to:          { type: Date },
    current:     { type: Boolean, default: false },
    description: { type: String },
});

const experienceSchema = new mongoose.Schema({
    title:       { type: String, required: true },
    company:     { type: String, required: true },
    location:    { type: String },
    from:        { type: Date,   required: true },
    to:          { type: Date },
    current:     { type: Boolean, default: false },
    description: { type: String },
});

const profileSchema = new mongoose.Schema(
    {
        user: {
            type:     mongoose.Schema.Types.ObjectId,
            ref:      "User",
            required: true,
            unique:   true,
        },
        // ─── Job Seeker fields ───────────────────────────────────
        bio:         { type: String, maxlength: 500 },
        skills:      [{ type: String, trim: true }],
        education:   [educationSchema],
        experience:  [experienceSchema],
        resume: {
            url:       { type: String },
            publicId:  { type: String }, // Cloudinary public_id
            updatedAt: { type: Date },
        },
        desiredJobTitle: { type: String },
        expectedSalary:  { type: Number },
        // ─── Employer fields ─────────────────────────────────────
        companyName:     { type: String },
        companyLogo:     { type: String },
        companyWebsite:  { type: String },
        companyLocation: { type: String },
        companySize:     {
            type: String,
            enum: ["1-10", "11-50", "51-200", "201-500", "500+", ""],
        },
        industry:        { type: String },
        companyBio:      { type: String, maxlength: 1000 },
        // ─── Common ──────────────────────────────────────────────
        phone:           { type: String },
        location:        { type: String },
        linkedIn:        { type: String },
        github:          { type: String },
        portfolio:       { type: String },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);