import React, { useState, useEffect } from 'react';
import SlotCard from './SlotCard';
import BookingModal from './BookingModal';
import { getSlots, bookSlot } from '../services/api';

const Home = () => {
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchSlots = async () => {
        try {
            setLoading(true);
            const fetchedSlots = await getSlots();
            setSlots(fetchedSlots);
            setError(null);
        } catch (err) {
            console.error(err);
            setError("Failed to load gym slots. Is the backend running?");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSlots();
    }, []);

    const handleBook = async (slotId, userName) => {
        await bookSlot(slotId, userName);
        await fetchSlots();
        setSelectedSlot(null);
    };

    return (
        <div className="animate-fade-in pb-16">
            {/* Hero Section */}
            <div className="relative bg-indigo-900 text-white shadow-xl overflow-hidden mb-12">
                <div className="absolute inset-0 opacity-40">
                    <img
                        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop"
                        alt="Gym Background"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
                        Book Your Workout Slot
                    </h1>
                    <p className="mt-4 text-xl text-indigo-100 max-w-3xl drop-shadow-md">
                        Secure your spot in our state-of-the-art facility. Only 10 slots available per session to ensure your comfort and safety.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {error && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 px-6 py-4 rounded-lg mb-8 shadow-sm">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
                    <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Available Sessions</h2>
                </div>

                {loading && slots.length === 0 ? (
                    <div className="flex justify-center my-24">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {slots.map(slot => (
                            <SlotCard
                                key={slot.id}
                                slot={slot}
                                onBook={setSelectedSlot}
                            />
                        ))}
                    </div>
                )}
            </div>

            {selectedSlot && (
                <BookingModal
                    slot={selectedSlot}
                    onClose={() => setSelectedSlot(null)}
                    onConfirm={handleBook}
                />
            )}
        </div>
    );
};

export default Home;
