import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';

export async function openDb() {
    return open({
        filename: path.join(process.cwd(), 'gym_slots.db'),
        driver: sqlite3.Database
    });
}

export async function initDb() {
    const db = await openDb();
    await db.exec(`
    CREATE TABLE IF NOT EXISTS slots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      time TEXT UNIQUE NOT NULL,
      capacity INTEGER DEFAULT 10
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slot_id INTEGER,
      user_name TEXT NOT NULL,
      FOREIGN KEY (slot_id) REFERENCES slots(id)
    );
  `);

    const countRes = await db.get(`SELECT COUNT(*) as count FROM slots`);
    if (countRes.count === 0) {
        const defaultSlots = ['06:00 AM', '08:00 AM', '10:00 AM', '05:00 PM', '07:00 PM'];
        for (const time of defaultSlots) {
            await db.run(`INSERT INTO slots (time, capacity) VALUES (?, 10)`, [time]);
        }
    }
}
