import pool from "../config/db.js";

export async function getReadingsByUser(userId) {
  const result = await pool.query(
    `SELECT id, reading_date AS date, slot, value
     FROM readings WHERE user_id = $1
     ORDER BY reading_date DESC, id DESC`,
    [userId]
  );
  return result.rows;
}

export async function countReadingsForDate(userId, date, exceptId = null) {
  const result = await pool.query(
    `SELECT COUNT(*)::int AS count FROM readings
     WHERE user_id = $1 AND reading_date = $2
     AND ($3::int IS NULL OR id <> $3)`,
    [userId, date, exceptId]
  );
  return result.rows[0].count;
}

export async function findDuplicateSlot(userId, date, slot, exceptId = null) {
  const result = await pool.query(
    `SELECT id FROM readings
     WHERE user_id = $1 AND reading_date = $2 AND slot = $3
     AND ($4::int IS NULL OR id <> $4)`,
    [userId, date, slot, exceptId]
  );
  return result.rows[0];
}

export async function createReading(userId, date, slot, value) {
  const result = await pool.query(
    `INSERT INTO readings (user_id, reading_date, slot, value)
     VALUES ($1, $2, $3, $4)
     RETURNING id, reading_date AS date, slot, value`,
    [userId, date, slot, value]
  );
  return result.rows[0];
}

export async function findReadingById(userId, id) {
  const result = await pool.query(
    "SELECT id FROM readings WHERE id = $1 AND user_id = $2",
    [id, userId]
  );
  return result.rows[0];
}

export async function updateReading(userId, id, date, slot, value) {
  const result = await pool.query(
    `UPDATE readings SET reading_date = $1, slot = $2, value = $3
     WHERE id = $4 AND user_id = $5
     RETURNING id, reading_date AS date, slot, value`,
    [date, slot, value, id, userId]
  );
  return result.rows[0];
}

export async function deleteReading(userId, id) {
  const result = await pool.query(
    "DELETE FROM readings WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, userId]
  );
  return result.rowCount > 0;
}

export async function getSummary(userId, startDate, endDate) {
  const result = await pool.query(
    `SELECT MAX(value)::int AS highest, MIN(value)::int AS lowest,
      ROUND(AVG(value)::numeric, 1)::float AS average, COUNT(*)::int AS count
     FROM readings
     WHERE user_id = $1 AND reading_date BETWEEN $2 AND $3`,
    [userId, startDate, endDate]
  );
  const row = result.rows[0];
  return {
    highest: row.highest,
    lowest: row.lowest,
    average: row.average === null ? null : Number(row.average),
    count: row.count
  };
}

export async function getReadingsForDate(userId, date) {
  const result = await pool.query(
    `SELECT id, reading_date AS date, slot, value FROM readings
     WHERE user_id = $1 AND reading_date = $2
     ORDER BY CASE slot
       WHEN 'Morning (fasting)' THEN 1
       WHEN 'After breakfast' THEN 2
       WHEN 'After lunch' THEN 3
       ELSE 4 END`,
    [userId, date]
  );
  return result.rows;
}
