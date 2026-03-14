const express = require("express");
const { getUsers } = require("../../controllers/userController");
const { protect, restrictTo } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.use(protect, restrictTo("admin"));
router.get("/", getUsers);

module.exports = router;
