import { openDb } from '../config/db.js';

export const getSlots = async (req, res) => {
    try {
        const db = await openDb();
        const query = `
      SELECT 
        s.id, 
        s.time, 
        s.capacity,
        COUNT(b.id) as booked_count
      FROM slots s
      LEFT JOIN bookings b ON s.id = b.slot_id
      GROUP BY s.id
    `;
        const slots = await db.all(query);
        res.json(slots);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to retrieve slots' });
    }
};