const express = require("express");
const { register, login, getMe, logout } = require("../../controllers/authController");
const { protect } = require("../../middlewares/authMiddleware");
const { validateRequired } = require("../../middlewares/validateBody");

const router = express.Router();

router.post("/register", validateRequired(["name", "email", "password"]), register);
router.post("/login", validateRequired(["email", "password"]), login);
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

module.exports = router;
