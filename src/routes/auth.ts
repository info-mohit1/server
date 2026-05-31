import { Router } from "express";
import { protect, type AuthRequest } from "../middleware/authMiddleware.js";

const router = Router();

// With Clerk auth, user management is handled by Clerk.
// These routes remain for compatibility but Clerk handles identity.

router.get("/me", protect, async (req: AuthRequest, res) => {
  res.json({ userId: req.userId });
});

export default router;
