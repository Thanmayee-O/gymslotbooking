import { openDb } from '../config/db.js';

export const getBookings = async (req, res) => {
    try {
        const db = await openDb();
        const bookings = await db.all(`
      SELECT b.id, b.user_name, s.time, b.slot_id
      FROM bookings b
      JOIN slots s ON b.slot_id = s.id
    `);
        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to retrieve bookings' });
    }
};
