const { uploadToCloudinary, uploadToDisk } = require("../config/multer");

// import {uploadToCloudinary,uploadToDisk} from "../config/multer";

// Use Cloudinary in production, disk storage in development


const uploadResume =
    process.env.NODE_ENV === "production"
        ? uploadToCloudinary.single("resume")
        : uploadToDisk.single("resume");

const handleUploadError = (err, req, res, next) => {
    if (err) {
        console.log("Got error while uploading resume: ", err.message, " (", err.code, "");
        return res.status(400).json({ message: err.message });
    }
    next();
};

module.exports = { uploadResume, handleUploadError };