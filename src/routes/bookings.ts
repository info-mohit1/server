import { Router } from "express";
import pool from "../lib/db.js";
import { protect, type AuthRequest } from "../middleware/authMiddleware.js";

const router = Router();

function toBooking(row: any) {
  return {
    _id: row.id,
    facility_id: row.facility_id,
    facility_name: row.facility_name,
    facility_image: row.facility_image,
    user_email: row.user_email,
    booking_date: row.booking_date,
    time_slot: row.time_slot,
    hours: parseFloat(row.hours),
    total_price: parseFloat(row.total_price),
    status: row.status,
  };
}

router.get("/mine", protect, async (req: AuthRequest, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM bookings WHERE user_email = $1 ORDER BY created_at DESC",
      [req.userId]
    );
    res.json(rows.map(toBooking));
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, async (req: AuthRequest, res) => {
  const { facility_id, booking_date, time_slot, hours } = req.body;
  try {
    const facResult = await pool.query(
      "SELECT * FROM facilities WHERE id = $1",
      [facility_id]
    );
    if (facResult.rows.length === 0) {
      res.status(404).json({ message: "Facility not found" });
      return;
    }
    const facility = facResult.rows[0];
    const total_price = parseFloat(facility.price_per_hour) * Number(hours);

    const { rows } = await pool.query(
      `INSERT INTO bookings (facility_id, facility_name, facility_image, user_email, booking_date, time_slot, hours, total_price)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [facility_id, facility.name, facility.image, req.userId, booking_date, time_slot, Number(hours), total_price]
    );
    await pool.query(
      "UPDATE facilities SET booking_count = booking_count + 1 WHERE id = $1",
      [facility_id]
    );
    res.status(201).json(toBooking(rows[0]));
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/:id/cancel", protect, async (req: AuthRequest, res) => {
  try {
    const check = await pool.query(
      "SELECT user_email FROM bookings WHERE id = $1",
      [req.params.id]
    );
    if (check.rows.length === 0) {
      res.status(404).json({ message: "Booking not found" });
      return;
    }
    if (check.rows[0].user_email !== req.userId) {
      res.status(403).json({ message: "Access denied" });
      return;
    }
    const { rows } = await pool.query(
      "UPDATE bookings SET status='cancelled' WHERE id=$1 RETURNING *",
      [req.params.id]
    );
    res.json(toBooking(rows[0]));
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
