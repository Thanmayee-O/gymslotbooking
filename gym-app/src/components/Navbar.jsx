import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-white shadow-md sticky top-0 z-40 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex justify-between items-center h-16">

                    {/* Logo */}
                    <Link to="/" className="font-extrabold text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                        Gym Slot Booking
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className={`${isActive('/')
                                ? 'text-indigo-600 border-b-2 border-indigo-600'
                                : 'text-gray-500 hover:text-gray-800'
                                } pb-1 font-semibold`}
                        >
                            Home
                        </Link>

                        <Link
                            to="/mybookings"
                            className={`${isActive('/mybookings')
                                ? 'text-indigo-600 border-b-2 border-indigo-600'
                                : 'text-gray-500 hover:text-gray-800'
                                } pb-1 font-semibold`}
                        >
                            View Bookings
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-700"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        ☰
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="md:hidden flex flex-col space-y-4 mt-4 pb-4 animate-fade-in">
                        <Link
                            to="/"
                            onClick={() => setMenuOpen(false)}
                            className={`${isActive('/')
                                ? 'text-indigo-600 font-semibold'
                                : 'text-gray-600'
                                }`}
                        >
                            Home
                        </Link>

                        <Link
                            to="/mybookings"
                            onClick={() => setMenuOpen(false)}
                            className={`${isActive('/mybookings')
                                ? 'text-indigo-600 font-semibold'
                                : 'text-gray-600'
                                }`}
                        >
                            View Bookings
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;