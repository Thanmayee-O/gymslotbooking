import React from 'react';

const UserBookings = ({ bookings, onCancel }) => {
    if (bookings.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center mt-6">
                <div className="text-gray-300 mb-4">
                    <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No Bookings Found</h3>
                <p className="text-lg text-gray-500 max-w-md mx-auto">You haven't reserved any workout slots yet. Head over to the home page to secure your spot!</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden mt-6">
            <ul className="divide-y divide-gray-100">
                {bookings.map(booking => (
                    <li key={booking.id} className="p-6 hover:bg-indigo-50/30 flex flex-col sm:flex-row items-center justify-between transition duration-300">
                        <div className="flex items-center gap-6 mb-4 sm:mb-0 w-full">
                            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-700 h-16 w-16 rounded-full flex items-center justify-center font-bold shadow-sm border border-indigo-200 shrink-0 text-lg">
                                Gym
                            </div>
                            <div>
                                <p className="text-2xl font-extrabold text-gray-800 mb-1">{booking.time}</p>
                                <p className="text-sm text-gray-500 font-medium">
                                    Reserved for: <span className="text-indigo-600 font-bold">{booking.user_name}</span>
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => onCancel(booking.id)}
                            className="text-red-600 hover:text-white bg-white hover:bg-red-500 px-6 py-2.5 rounded-xl border-2 border-red-200 hover:border-red-500 font-bold transition-all shadow-sm w-full sm:w-auto"
                        >
                            Cancel Session
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserBookings;
