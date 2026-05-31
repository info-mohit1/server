import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import facilitiesRouter from "./facilities.js";
import bookingsRouter from "./bookings.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/facilities", facilitiesRouter);
router.use("/bookings", bookingsRouter);

export default router;
