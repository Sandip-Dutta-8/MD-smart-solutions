"use client"

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        const element = document.querySelector(targetId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            setIsMenuOpen(false); // Close mobile menu after click
        }
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center">
                        <img
                            src="images/logo.png"
                            alt="MD Smart Solutions Logo"
                            className="w-26 h-16 sm:w-40 sm:h-20 object-contain"
                        />
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <a
                            href="#home"
                            onClick={(e) => handleSmoothScroll(e, '#home')}
                            className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
                        >
                            Home
                        </a>
                        <a
                            href="#services"
                            onClick={(e) => handleSmoothScroll(e, '#services')}
                            className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
                        >
                            Services
                        </a>
                        <a
                            href="#about"
                            onClick={(e) => handleSmoothScroll(e, '#about')}
                            className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
                        >
                            About
                        </a>
                        <a
                            href="#contact"
                            onClick={(e) => handleSmoothScroll(e, '#contact')}
                            className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
                        >
                            Contact
                        </a>
                        <a
                            href="/booking"
                            className="bg-linear-to-r from-blue-600 to-green-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all font-semibold"
                        >
                            Book Now
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-slate-700 hover:text-blue-600 transition-colors"
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <nav className="md:hidden py-4 border-t border-slate-200">
                        <div className="flex flex-col space-y-4">
                            <a
                                href="#home"
                                onClick={(e) => handleSmoothScroll(e, '#home')}
                                className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
                            >
                                Home
                            </a>
                            <a
                                href="#services"
                                onClick={(e) => handleSmoothScroll(e, '#services')}
                                className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
                            >
                                Services
                            </a>
                            <a
                                href="#about"
                                onClick={(e) => handleSmoothScroll(e, '#about')}
                                className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
                            >
                                About
                            </a>
                            <a
                                href="#contact"
                                onClick={(e) => handleSmoothScroll(e, '#contact')}
                                className="text-slate-700 hover:text-blue-600 transition-colors font-medium"
                            >
                                Contact
                            </a>
                            <a
                                href="/booking"
                                className="bg-linear-to-r from-blue-600 to-green-500 text-white px-6 py-3 rounded-full text-center font-semibold"
                            >
                                Book Now
                            </a>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}