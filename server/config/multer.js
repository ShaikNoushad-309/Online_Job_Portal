const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary.js");

// Cloudinary storage for resumes
const cloudinaryStorage = new  CloudinaryStorage({
    cloudinary:cloudinary,
    params: {
        folder:         "job_portal/resumes",
        allowed_formats: ["pdf", "doc", "docx"],
        resource_type:  "raw",
    },
});

// Local disk storage (fallback / dev)
const diskStorage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename:    (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, `${req.user.id}-${uniqueSuffix}-${file.originalname}`);
    },
});

const fileFilter = (req, file, cb) => {
    const allowed = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only PDF and Word documents are allowed"), false);
    }
};

const uploadToCloudinary = multer({
    storage: cloudinaryStorage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

const uploadToDisk = multer({
    storage: diskStorage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
});

module.exports = { uploadToCloudinary, uploadToDisk };