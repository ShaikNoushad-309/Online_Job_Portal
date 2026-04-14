const express = require("express");
const router  = express.Router();

const {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    getMyJobs,
    toggleJobStatus,
} = require("../controllers/jobController");
const { protect }    = require("../middleware/authMiddleware");
const { authorise }  = require("../middleware/roleMiddleware");
const { createJobValidator, paginationValidator } = require("../utils/validators");

router.get  ("/",                protect,                          paginationValidator, getJobs);
router.get  ("/employer/me",     protect, authorise("employer"),   getMyJobs);
router.get  ("/:id",                                               getJobById);
router.post ("/",                protect, authorise("employer"),   createJobValidator, createJob);
router.put  ("/:id",             protect, authorise("employer"),   updateJob);
router.delete("/:id",            protect, authorise("employer", "admin"), deleteJob);
router.patch ("/:id/status",     protect, authorise("employer"),   toggleJobStatus);

module.exports = router;