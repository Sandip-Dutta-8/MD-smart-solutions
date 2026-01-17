"use client"

import React from 'react';
import { Phone, MapPin, Clock, Mail, Facebook, Instagram, MessageCircle, Wind, Wrench, Home, Snowflake } from 'lucide-react';

export default function Footer() {
    const services = [
        "Appliance Repair Service",
        "HVAC Service",
        "Home Appliance Repair",
        "AC Repair",
        "Refrigerator Repair",
        "Chimney Repair & Cleaning"
    ];

    const quickLinks = [
        { name: "Home", href: "#home" },
        { name: "Services", href: "#services" },
        { name: "About Us", href: "#about" },
        { name: "Contact", href: "#contact" }
    ];

    return (
        <footer className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Main Footer Content */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Company Info */}
                    <div>
                        <div className="mb-6">
                            <h3 className="text-2xl font-bold mb-2">
                                MD <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-green-400">smart-solutions</span>
                            </h3>
                            <p className="text-slate-400 italic">Your Comfort, Our Commitment</p>
                        </div>
                        <p className="text-slate-300 mb-6 leading-relaxed">
                            Professional home appliance and HVAC repair services. Available 24/7 with 30-minute guaranteed response time.
                        </p>

                        {/* Social Media */}
                        <div className="flex gap-4">
                            <a
                                href="https://www.facebook.com/profile.php?id=61580594543758"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                                aria-label="Facebook"
                            >
                                <Facebook size={20} />
                            </a>
                            <a
                                href="https://www.instagram.com/mdsmart.solutions/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-linear-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                                aria-label="Instagram"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="https://wa.me/917501520056"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-600 hover:bg-green-700 p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                                aria-label="WhatsApp"
                            >
                                <MessageCircle size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a
                                        href={link.href}
                                        className="text-slate-300 hover:text-white hover:pl-2 transition-all duration-300 inline-block"
                                    >
                                        → {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Our Services */}
                    <div>
                        <h4 className="text-xl font-bold mb-6 text-white">Our Services</h4>
                        <ul className="space-y-3">
                            {services.map((service, index) => (
                                <li key={index} className="text-slate-300 text-sm hover:text-white transition-colors duration-300">
                                    • {service}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-xl font-bold mb-6 text-white">Contact Us</h4>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="bg-blue-600/20 p-2 rounded-lg mt-1">
                                    <Phone size={18} className="text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm mb-1">Phone</p>
                                    <a href="tel:7501520056" className="text-white hover:text-blue-400 transition-colors font-semibold">
                                        7501520056
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="bg-red-600/20 p-2 rounded-lg mt-1">
                                    <MapPin size={18} className="text-red-400" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm mb-1">Location</p>
                                    <p className="text-white">Kolkata, West Bengal</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="bg-green-600/20 p-2 rounded-lg mt-1">
                                    <Clock size={18} className="text-green-400" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm mb-1">Working Hours</p>
                                    <p className="text-white">24/7 Available</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trust Bar */}
                <div className="border-t border-slate-700 pt-8 mb-8">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 hover:border-blue-500 transition-colors duration-300">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-600/20 p-3 rounded-full">
                                    <Clock className="text-blue-400" size={24} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-white">30 Min Response</h5>
                                    <p className="text-slate-400 text-sm">Guaranteed Visit</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 hover:border-green-500 transition-colors duration-300">
                            <div className="flex items-center gap-3">
                                <div className="bg-green-600/20 p-3 rounded-full">
                                    <Wind className="text-green-400" size={24} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-white">Licensed & Insured</h5>
                                    <p className="text-slate-400 text-sm">Professional Service</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 hover:border-blue-500 transition-colors duration-300">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-600/20 p-3 rounded-full">
                                    <Wrench className="text-blue-400" size={24} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-white">100% Satisfaction</h5>
                                    <p className="text-slate-400 text-sm">Quality Guaranteed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-700 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-slate-400 text-sm text-center md:text-left">
                            © {new Date().getFullYear()} MD Smart Solutions. All rights reserved.
                        </p>
                        <div className="flex flex-wrap gap-6 text-sm">
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                Terms of Service
                            </a>
                            <a href="#" className="text-slate-400 hover:text-white transition-colors">
                                Cookie Policy
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}