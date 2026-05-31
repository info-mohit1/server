import { Router } from "express";
import pool from "../lib/db.js";
import { protect, type AuthRequest } from "../middleware/authMiddleware.js";

const router = Router();

function toFacility(row: any) {
  return {
    _id: row.id,
    name: row.name,
    facility_type: row.facility_type,
    image: row.image,
    location: row.location,
    price_per_hour: parseFloat(row.price_per_hour),
    capacity: row.capacity,
    available_slots: row.available_slots,
    description: row.description,
    owner_email: row.owner_email,
    booking_count: row.booking_count,
  };
}

// ✅ "/" আগে রাখো
router.get("/", async (req, res) => {
  const { search, type } = req.query as Record<string, string>;
  try {
    let query = "SELECT * FROM facilities WHERE 1=1";
    const params: any[] = [];
    if (search) {
      params.push(`%${search}%`);
      query += ` AND name ILIKE $${params.length}`;
    }
    if (type) {
      const types = type.split(",");
      params.push(types);
      query += ` AND facility_type = ANY($${params.length}::text[])`;
    }
    query += " ORDER BY booking_count DESC";
    const { rows } = await pool.query(query, params);
    res.json(rows.map(toFacility));
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/mine", protect, async (req: AuthRequest, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM facilities WHERE owner_email = $1 ORDER BY created_at DESC",
      [req.userId]
    );
    res.json(rows.map(toFacility));
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM facilities WHERE id = $1",
      [req.params.id]
    );
    if (rows.length === 0) {
      res.status(404).json({ message: "Not found" });
      return;
    }
    res.json(toFacility(rows[0]));
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, async (req: AuthRequest, res) => {
  const { name, facility_type, image, location, price_per_hour, capacity, available_slots, description } = req.body;
  try {
    const { rows } = await pool.query(
      `INSERT INTO facilities (name, facility_type, image, location, price_per_hour, capacity, available_slots, description, owner_email)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [name, facility_type, image, location, Number(price_per_hour), Number(capacity), available_slots || [], description, req.userId]
    );
    res.status(201).json(toFacility(rows[0]));
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", protect, async (req: AuthRequest, res) => {
  const { name, facility_type, image, location, price_per_hour, capacity, available_slots, description } = req.body;
  try {
    const check = await pool.query(
      "SELECT owner_email FROM facilities WHERE id = $1",
      [req.params.id]
    );
    if (check.rows.length === 0) {
      res.status(404).json({ message: "Not found" });
      return;
    }
    if (check.rows[0].owner_email !== req.userId) {
      res.status(403).json({ message: "Access denied" });
      return;
    }
    const { rows } = await pool.query(
      `UPDATE facilities SET name=$1, facility_type=$2, image=$3, location=$4,
       price_per_hour=$5, capacity=$6, available_slots=$7, description=$8
       WHERE id=$9 RETURNING *`,
      [name, facility_type, image, location, Number(price_per_hour), Number(capacity), available_slots || [], description, req.params.id]
    );
    res.json(toFacility(rows[0]));
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", protect, async (req: AuthRequest, res) => {
  try {
    const check = await pool.query(
      "SELECT owner_email FROM facilities WHERE id = $1",
      [req.params.id]
    );
    if (check.rows.length === 0) {
      res.status(404).json({ message: "Not found" });
      return;
    }
    if (check.rows[0].owner_email !== req.userId) {
      res.status(403).json({ message: "Access denied" });
      return;
    }
    await pool.query("DELETE FROM facilities WHERE id = $1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

export default router;