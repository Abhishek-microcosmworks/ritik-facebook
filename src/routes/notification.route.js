// routes/notification.route.js
import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import Notification from "../models/notification.model.js";

const router = express.Router();

// GET /api/notifications
router.get("/", authenticate, async (req, res, next) => {
  try {
    const notifications = await Notification.find({ user_id: req.user._id })
      .populate("sender_id", "name username profile_pic_url")
      .sort({ created_at: -1 });
    res.status(200).json(notifications);
  } catch (err) {
    next(err);
  }
});

export default router;
