import React, { useState, useEffect } from 'react';
import UserBookings from './UserBookings';
import { getBookings, cancelBooking } from '../services/api';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchBookingsData = async () => {
        try {
            setLoading(true);
            const fetchedBookings = await getBookings();
            setBookings(fetchedBookings);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to load your bookings.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookingsData();
    }, []);

    const handleCancel = async (bookingId) => {
        if (window.confirm("Are you sure you want to cancel this booking?")) {
            try {
                await cancelBooking(bookingId);
                await fetchBookingsData();
            } catch (err) {
                alert(err.message || 'Failed to cancel');
            }
        }
    };

    return (
        <div className="animate-fade-in max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8 border-b border-gray-200 pb-6 text-center">
                <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">My Bookings</h1>
                <p className="mt-3 text-gray-600 text-lg">View and manage your upcoming workout sessions.</p>
            </div>

            {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 px-6 py-4 rounded-lg mb-8 shadow-sm">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center my-24">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
                </div>
            ) : (
                <UserBookings bookings={bookings} onCancel={handleCancel} />
            )}
        </div>
    );
};

export default MyBookings;
