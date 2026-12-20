import express from "express";

import { protect, restrictTo } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  restrictTo("customer","admin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome to the customer dashboard",
      user: {
        id: req.user._id,
        name: req.user.name,
        role: req.user.role
      }
    });
  }
);

export default router;