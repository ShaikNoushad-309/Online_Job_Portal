const express = require("express");
const router  = express.Router();

const {
    getDashboardStats,
    getAllUsers,
    toggleUserStatus,
    deleteUser,
    getAllJobs,
    removeJob,
} = require("../controllers/adminController");
const { protect }   = require("../middleware/authMiddleware");
const { authorise } = require("../middleware/roleMiddleware");

// All admin routes require authentication and admin role
router.use(protect, authorise("admin"));

router.get   ("/stats",              getDashboardStats);
router.get   ("/users",              getAllUsers);
router.patch ("/users/:id/toggle",   toggleUserStatus);
router.delete("/users/:id",          deleteUser);
router.get   ("/jobs",               getAllJobs);
router.delete("/jobs/:id",           removeJob);

module.exports = router;