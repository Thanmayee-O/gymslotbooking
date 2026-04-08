import React from 'react';

const SlotCard = ({ slot, onBook }) => {
    const slotsRemaining = slot.capacity - (slot.booked_count || 0);
    const isFull = slotsRemaining <= 0;

    return (
        <div className={`p-6 rounded-xl shadow-lg transition duration-300 flex flex-col items-center
      ${isFull ? 'bg-red-50 text-red-900 border border-red-200' : 'bg-white text-gray-800 border border-gray-100 hover:shadow-xl hover:-translate-y-1'}`}>
            <div className="text-2xl font-bold mb-2 text-indigo-900">{slot.time}</div>
            <div className="text-lg mb-4 font-medium">
                {slotsRemaining} {slotsRemaining === 1 ? 'slot' : 'slots'} remaining
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4 overflow-hidden">
                <div className={`h-2.5 rounded-full ${isFull ? 'bg-red-500' : 'bg-indigo-500'}`}
                    style={{ width: `${((slot.booked_count || 0) / slot.capacity) * 100}%` }}></div>
            </div>

            <button
                onClick={() => onBook(slot)}
                disabled={isFull}
                className={`w-full py-2 px-4 rounded-lg font-semibold transition
          ${isFull
                        ? 'bg-red-200 text-red-600 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'}`}
            >
                {isFull ? 'Slot Full' : 'Book Now'}
            </button>
        </div>
    );
};

export default SlotCard;
