import express from 'express';
import { bookSlot, cancelBooking } from '../controllers/slotController.js';
import { getSlots } from '../controllers/viewSlotController.js';
import { getBookings } from '../controllers/getbookings.js';
const router = express.Router();

router.get('/slots', getSlots);
router.post('/book', bookSlot);
router.delete('/cancel/:id', cancelBooking);
router.get('/bookings', getBookings);

export default router;
