import { openDb } from '../config/db.js';

export const bookSlot = async (req, res) => {
    const { slot_id, user_name } = req.body;
    if (!slot_id || !user_name) {
        return res.status(400).json({ error: 'slot_id and user_name are required' });
    }

    try {
        const db = await openDb();

        // Check current capacity
        const currentSlot = await db.get(`
      SELECT 
        s.id, 
        s.capacity,
        COUNT(b.id) as booked_count
      FROM slots s
      LEFT JOIN bookings b ON s.id = b.slot_id
      WHERE s.id = ?
      GROUP BY s.id
    `, [slot_id]);

        if (!currentSlot) {
            return res.status(404).json({ error: 'Slot not found' });
        }

        if (currentSlot.booked_count >= currentSlot.capacity) {
            return res.status(400).json({ error: 'Slot is full. Cannot book.' });
        }

        const result = await db.run(`INSERT INTO bookings (slot_id, user_name) VALUES (?, ?)`, [slot_id, user_name]);
        res.status(201).json({ message: 'Booking successful', booking_id: result.lastID });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to book slot' });
    }
};

export const cancelBooking = async (req, res) => {
    const { id } = req.params;
    try {
        const db = await openDb();
        const result = await db.run(`DELETE FROM bookings WHERE id = ?`, [id]);
        if (result.changes === 0) {
            return res.status(404).json({ error: 'Booking not found' });
        }
        res.json({ message: 'Booking cancelled successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to cancel booking' });
    }
};

