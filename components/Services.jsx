"use client"

import React from 'react';
import { Wind, Wrench, Home, Snowflake, Fan, Flame, Package, Microwave, Clock, CheckCircle, ExternalLink, Droplets } from 'lucide-react';

export default function Services() {
    const services = [
        {
            icon: <Wrench size={32} />,
            title: "Appliance Repair Service",
            description: "Expert repair for all major home appliances with quick turnaround times."
        },
        {
            icon: <Wind size={32} />,
            title: "Heating, Ventilating & Air Conditioning (HVAC)",
            description: "Complete HVAC solutions for optimal indoor climate control year-round."
        },
        {
            icon: <Home size={32} />,
            title: "Home Appliance Repair",
            description: "Comprehensive repair services for all your household appliances."
        },
        {
            icon: <Snowflake size={32} />,
            title: "AC Repair",
            description: "Fast and reliable air conditioning repair to keep you cool and comfortable."
        },
        {
            icon: <Fan size={32} />,
            title: "Air Conditioner Service",
            description: "Professional AC maintenance and service for peak performance."
        },
        {
            icon: <Flame size={32} />,
            title: "Fridge Service",
            description: "Expert refrigerator repair and maintenance to keep your food fresh."
        },
        {
            icon: <Package size={32} />,
            title: "Refrigerator Repair",
            description: "Quick diagnosis and repair for all refrigerator issues and brands."
        },
        {
            icon: <Flame size={32} />,
            title: "Chimney Repair & Cleaning",
            description: "Professional chimney cleaning and repair for safe, efficient operation."
        },
        {
            icon: <Microwave size={32} />,
            title: "Microwave Oven Repair",
            description: "Specialized microwave repair service for all makes and models."
        },
        {
            icon: <Droplets size={32} />,
            title: "Water Geyser Repair",
            description: "Professional geyser repair and installation for reliable hot water supply."
        }
    ];

    return (
        <section id="services" className="py-20 bg-linear-to-b from-white to-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
                        Our <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-500">Local Services</span>
                    </h2>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Professional repair and maintenance services for all your home comfort needs
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 border-t-4 border-blue-500 hover:border-green-500 group cursor-pointer relative overflow-hidden"
                        >
                            {/* Gradient overlay on hover */}
                            <div className="absolute inset-0 bg-linear-to-br from-blue-50 to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-linear-to-br from-blue-100 to-green-100 rounded-lg mb-4 flex items-center justify-center text-blue-600 group-hover:bg-linear-to-br group-hover:from-blue-600 group-hover:to-green-500 group-hover:text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">{service.title}</h3>
                                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Book Service Section */}
                <div className="bg-linear-to-r from-blue-600 to-green-500 rounded-2xl p-8 sm:p-12 shadow-2xl">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                        {/* Left Content */}
                        <div className="text-white">
                            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                                Ready to Book a Service?
                            </h2>
                            <p className="text-lg mb-6 text-blue-50">
                                Get expert technicians at your doorstep within 30 minutes. Call us now or schedule an appointment at your convenience.
                            </p>

                            {/* Features */}
                            <div className="space-y-3 mb-6">
                                <div className="flex items-center gap-3">
                                    <CheckCircle size={24} className="text-green-200 shrink-0" />
                                    <span className="text-blue-50">30 Minutes Technician Visit Guaranteed</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle size={24} className="text-green-200 shrink-0" />
                                    <span className="text-blue-50">Licensed & Insured Professionals</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CheckCircle size={24} className="text-green-200 shrink-0" />
                                    <span className="text-blue-50">100% Satisfaction Guarantee</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Content - Contact Card */}
                        <div className="bg-white rounded-xl p-6 md:p-8 shadow-xl">
                            <div className="text-center mb-6">
                                <div className="inline-block bg-linear-to-br from-blue-100 to-green-100 p-4 rounded-full mb-4">
                                    <ExternalLink size={40} className="text-blue-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Book our sevice now</h3>
                                <p className="text-slate-600">Available 24/7 for Emergency Services</p>
                            </div>

                            <a
                                href="/booking"
                                className="block w-full bg-linear-to-r from-blue-600 to-green-500 text-white text-center px-6 py-3 md:px-8 md:py-5 rounded-full font-bold text-lg md:text-2xl hover:shadow-2xl transition-all transform hover:scale-105 mb-4"
                            >
                                Book Service
                            </a>

                            <div className="flex items-center justify-center gap-2 text-slate-600">
                                <Clock size={20} />
                                <span className="text-sm">Quick Response • Same Day Service</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}