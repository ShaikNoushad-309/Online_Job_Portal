const express = require("express");
const router  = express.Router();

const {
    getMyProfile,
    getProfileById,
    updateProfile,
    uploadResume,
    changeRole,
    updateMe,
    deactivateAccount,
} = require("../controllers/userController");
const { protect }   = require("../middleware/authMiddleware");
const { authorise } = require("../middleware/roleMiddleware");
const { uploadResume: multerResume, handleUploadError } = require("../middleware/uploadMiddleware");

router.get   ("/profile",         protect,                      getMyProfile);
router.get   ("/:id/profile",                                   getProfileById);
router.put   ("/profile",         protect,                      updateProfile);
router.post  ("/resume",          protect, authorise("jobseeker"), multerResume, uploadResume,handleUploadError);
router.patch ("/role",            protect,                      changeRole);
router.patch ("/me",              protect,                      updateMe);
router.delete("/me",              protect,                      deactivateAccount);

module.exports = router;