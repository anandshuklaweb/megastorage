import express from "express";
import checkAuth from "../middlewares/authMiddleware.js";
import {
  getCurrentUser,
  login,
  logout,
  logoutAll,
  register,
} from "../controllers/userController.js";

const router = express.Router();

// Route to register a new user

router.post("/register", register);

// Route to login a user
router.post("/login", login);

// Route to get the current user
router.get("/", checkAuth, getCurrentUser);

// Route to logout a user
router.post("/logout", logout);

// Route to logout all sessions of a user
router.post("/logout-all", checkAuth, logoutAll);

export default router;
