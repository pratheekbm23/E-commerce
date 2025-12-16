import express from "express";
import { sendMessage } from "../controllers/chatController.js";

const router = express.Router();

// Public route - no authentication needed for chatbot
router.post("/send", sendMessage);

export default router;
