const API_URL = 'http://localhost:5000/api';

export const getSlots = async () => {
    const response = await fetch(`${API_URL}/slots`);
    if (!response.ok) throw new Error('Failed to fetch slots');
    return response.json();
};

export const bookSlot = async (slot_id, user_name) => {
    const response = await fetch(`${API_URL}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slot_id, user_name }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to book slot');
    return data;
};

export const cancelBooking = async (booking_id) => {
    const response = await fetch(`${API_URL}/cancel/${booking_id}`, {
        method: 'DELETE',
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to cancel booking');
    return data;
};

export const getBookings = async () => {
    const response = await fetch(`${API_URL}/bookings`);
    if (!response.ok) throw new Error('Failed to fetch bookings');
    return response.json();
};
