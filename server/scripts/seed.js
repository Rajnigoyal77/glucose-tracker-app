import dotenv from "dotenv";
import bcrypt from "bcrypt";
import pool, { connectDB } from "../config/db.js";

dotenv.config();
await connectDB();

const email = "demo@sweety.test";
const passwordHash = await bcrypt.hash("Demo@123", 10);

const userResult = await pool.query(
  `INSERT INTO users (name, email, password_hash)
   VALUES ($1, $2, $3)
   ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
   RETURNING id`,
  ["Demo User", email, passwordHash]
);

const userId = userResult.rows[0].id;
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

const samples = [
  ["Morning (fasting)", 105],
  ["After breakfast", 142],
  ["After lunch", 136],
  ["After dinner", 128]
];

for (const [slot, value] of samples) {
  await pool.query(
    `INSERT INTO readings (user_id, reading_date, slot, value)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (user_id, reading_date, slot)
     DO UPDATE SET value = EXCLUDED.value`,
    [userId, today, slot, value]
  );
}

console.log("Demo data ready: demo@sweety.test / Demo@123");
await pool.end();
