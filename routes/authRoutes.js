import express from "express";
import {
  loginWithGoogle,
  sendOtp,
  verifyOtp,
} from "../controllers/authController.js";
const router = express.Router();

// Route to send an OTP to the user
router.post("/send-otp", sendOtp);

// Route to verify an OTP
router.post("/verify-otp", verifyOtp);

// Route to login with Google
router.post("/google", loginWithGoogle);

export default router;
