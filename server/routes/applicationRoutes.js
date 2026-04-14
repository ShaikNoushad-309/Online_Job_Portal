const express = require("express");
const router  = express.Router();

const {
    applyForJob,
    getMyApplications,
    getJobApplications,
    getApplicationById,
    updateApplicationStatus,
    withdrawApplication,
} = require("../controllers/applicationController");
const { protect }   = require("../middleware/authMiddleware");
const { authorise } = require("../middleware/roleMiddleware");
const { uploadResume, handleUploadError } = require("../middleware/uploadMiddleware");
const { applyValidator, updateStatusValidator } = require("../utils/validators");

router.post("/:jobId",
    protect, authorise("jobseeker"),
    uploadResume, handleUploadError,
    applyValidator,
    applyForJob
);

router.get ("/me",            protect, authorise("jobseeker"),  getMyApplications);
router.get ("/job/:jobId",    protect, authorise("employer"),   getJobApplications);
router.get ("/:id",           protect,                          getApplicationById);
router.patch("/:id/status",   protect, authorise("employer"),   updateStatusValidator, updateApplicationStatus);
router.delete("/:id",         protect, authorise("jobseeker"),  withdrawApplication);

module.exports = router;