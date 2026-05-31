import pg from "pg";

const { Pool } = pg;

const connStr = process.env.NEON_DATABASE_URL;

const pool = new Pool({
  connectionString: connStr,
  ssl: connStr ? { rejectUnauthorized: false } : false,
  max: 10,
});

export default pool;

const SEED_FACILITIES = [
  { name: "Turf Arena", type: "Football", image: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=800&auto=format", location: "Mirpur, Dhaka", price: 1500, capacity: 22, slots: ["6:00 AM","7:00 AM","8:00 AM","5:00 PM","6:00 PM","8:00 PM"], desc: "Full-size synthetic turf with professional floodlights.", count: 54 },
  { name: "City Turf", type: "Football", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&auto=format", location: "Gulshan, Dhaka", price: 1800, capacity: 22, slots: ["7:00 AM","9:00 AM","4:00 PM","6:00 PM","7:00 PM"], desc: "Premium 5-a-side and 7-a-side turf in the heart of the city.", count: 38 },
  { name: "Premier Pitch", type: "Football", image: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?w=800&auto=format", location: "Uttara, Dhaka", price: 1200, capacity: 14, slots: ["6:00 AM","8:00 AM","10:00 AM","5:00 PM","7:00 PM"], desc: "Ideal for 7-a-side matches. Covered gallery for spectators.", count: 41 },
  { name: "Green Field Sports", type: "Football", image: "https://images.unsplash.com/photo-1508098682722-e99c643e7f0b?w=800&auto=format", location: "Dhanmondi, Dhaka", price: 1600, capacity: 22, slots: ["6:00 AM","7:00 AM","5:00 PM","6:00 PM","9:00 PM"], desc: "Natural grass field with sprinkler system.", count: 29 },
  { name: "Pro Kick Turf", type: "Football", image: "https://images.unsplash.com/photo-1551958219-acbc630e2914?w=800&auto=format", location: "Banani, Dhaka", price: 2000, capacity: 22, slots: ["5:00 AM","6:00 AM","4:00 PM","5:00 PM","8:00 PM"], desc: "UEFA-standard synthetic pitch used for practice by local clubs.", count: 62 },
  { name: "Smash Court", type: "Badminton", image: "https://images.unsplash.com/photo-1613918431703-aa50889e3be8?w=800&auto=format", location: "Motijheel, Dhaka", price: 600, capacity: 4, slots: ["6:00 AM","7:00 AM","8:00 AM","4:00 PM","5:00 PM","7:00 PM"], desc: "Wooden-floored badminton court with BWF-standard net.", count: 77 },
  { name: "Rally Hub", type: "Badminton", image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&auto=format", location: "Mohammadpur, Dhaka", price: 500, capacity: 4, slots: ["6:00 AM","8:00 AM","10:00 AM","3:00 PM","5:00 PM","8:00 PM"], desc: "Two adjoining courts for booking.", count: 45 },
  { name: "Shuttle Zone", type: "Badminton", image: "https://images.unsplash.com/photo-1593766788306-28561086694e?w=800&auto=format", location: "Mirpur, Dhaka", price: 450, capacity: 4, slots: ["7:00 AM","9:00 AM","11:00 AM","4:00 PM","6:00 PM"], desc: "Budget-friendly badminton with well-maintained courts.", count: 33 },
  { name: "Ace Badminton", type: "Badminton", image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800&auto=format", location: "Gulshan, Dhaka", price: 750, capacity: 4, slots: ["6:00 AM","7:00 AM","5:00 PM","6:00 PM","7:00 PM","9:00 PM"], desc: "Air-conditioned premium badminton.", count: 58 },
  { name: "Splash Lane", type: "Swimming", image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&auto=format", location: "Dhanmondi, Dhaka", price: 900, capacity: 30, slots: ["6:00 AM","7:00 AM","8:00 AM","5:00 PM","6:00 PM"], desc: "Olympic-size heated pool with 8 lanes.", count: 49 },
  { name: "Aqua Center", type: "Swimming", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format", location: "Uttara, Dhaka", price: 700, capacity: 20, slots: ["6:00 AM","8:00 AM","10:00 AM","4:00 PM","6:00 PM"], desc: "25m indoor pool ideal for serious lap swimming.", count: 36 },
  { name: "Blue Wave Pool", type: "Swimming", image: "https://images.unsplash.com/photo-1585272328624-88b3e932eab3?w=800&auto=format", location: "Banani, Dhaka", price: 1100, capacity: 25, slots: ["5:00 AM","7:00 AM","9:00 AM","5:00 PM","7:00 PM"], desc: "Rooftop pool with city views.", count: 27 },
  { name: "Olympic Swim Hub", type: "Swimming", image: "https://images.unsplash.com/photo-1621972660772-6a0427c5bf52?w=800&auto=format", location: "Bashundhara, Dhaka", price: 800, capacity: 35, slots: ["6:00 AM","7:00 AM","8:00 AM","9:00 AM","4:00 PM","5:00 PM"], desc: "Competitive training pool used by national athletes.", count: 61 },
  { name: "Serve Pro", type: "Tennis", image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&auto=format", location: "Gulshan, Dhaka", price: 1000, capacity: 4, slots: ["6:00 AM","7:00 AM","9:00 AM","5:00 PM","6:00 PM","8:00 PM"], desc: "Hard-court tennis with ball machine rental option.", count: 44 },
  { name: "Grand Slam Court", type: "Tennis", image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&auto=format", location: "Dhanmondi, Dhaka", price: 1300, capacity: 4, slots: ["6:00 AM","8:00 AM","4:00 PM","5:00 PM","7:00 PM"], desc: "Clay surface tournament court.", count: 52 },
  { name: "Clay King Arena", type: "Tennis", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format", location: "Mirpur, Dhaka", price: 800, capacity: 4, slots: ["7:00 AM","9:00 AM","11:00 AM","4:00 PM","6:00 PM"], desc: "Affordable clay court with good lighting.", count: 30 },
  { name: "Ace Tennis", type: "Tennis", image: "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=800&auto=format", location: "Uttara, Dhaka", price: 950, capacity: 4, slots: ["6:00 AM","7:00 AM","5:00 PM","6:00 PM","8:00 PM"], desc: "Indoor synthetic court shielded from rain.", count: 39 },
  { name: "Slam Dunk Arena", type: "Basketball", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&auto=format", location: "Motijheel, Dhaka", price: 700, capacity: 10, slots: ["6:00 AM","8:00 AM","4:00 PM","5:00 PM","7:00 PM","9:00 PM"], desc: "Full NBA-length hardwood court.", count: 43 },
  { name: "Hoops Central", type: "Basketball", image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=800&auto=format", location: "Mohammadpur, Dhaka", price: 550, capacity: 10, slots: ["7:00 AM","9:00 AM","3:00 PM","5:00 PM","8:00 PM"], desc: "Two full courts under one roof.", count: 35 },
  { name: "Net Blazers", type: "Basketball", image: "https://images.unsplash.com/photo-1505666287802-931dc83948e9?w=800&auto=format", location: "Bashundhara, Dhaka", price: 650, capacity: 10, slots: ["6:00 AM","7:00 AM","5:00 PM","6:00 PM","7:00 PM"], desc: "Outdoor 3-on-3 and full court.", count: 28 },
];
export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      phone VARCHAR(50),
      date_of_birth VARCHAR(20),
      gender VARCHAR(20),
      address TEXT,
      photo TEXT DEFAULT '',
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS facilities (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      facility_type VARCHAR(50) NOT NULL,
      image TEXT NOT NULL,
      location VARCHAR(255) NOT NULL,
      price_per_hour NUMERIC(10,2) NOT NULL,
      capacity INTEGER NOT NULL,
      available_slots TEXT[] NOT NULL DEFAULT '{}',
      description TEXT,
      owner_email VARCHAR(255) NOT NULL DEFAULT 'admin@sportnest.com',
      booking_count INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      facility_id UUID NOT NULL,
      facility_name VARCHAR(255) NOT NULL,
      facility_image TEXT,
      user_email VARCHAR(255) NOT NULL,
      booking_date VARCHAR(50) NOT NULL,
      time_slot VARCHAR(50) NOT NULL,
      hours NUMERIC(5,2) NOT NULL,
      total_price NUMERIC(10,2) NOT NULL,
      status VARCHAR(20) DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token VARCHAR(255) PRIMARY KEY,
      user_email VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  const { rows } = await pool.query("SELECT COUNT(*) FROM facilities");
  if (parseInt(rows[0].count) === 0) {
    for (const f of SEED_FACILITIES) {
      await pool.query(
        `INSERT INTO facilities (name, facility_type, image, location, price_per_hour, capacity, available_slots, description, booking_count)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [f.name, f.type, f.image, f.location, f.price, f.capacity, f.slots, f.desc, f.count]
      );
    }
  }
}
