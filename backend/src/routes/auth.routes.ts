import express from "express";
import { forgotPassword, login, logout, refreshAccessToken, resetPassword, signup } from "../../src/controllers/auth.controller.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/refresh-token", refreshAccessToken);
router.post("/logout", logout);

export default router;