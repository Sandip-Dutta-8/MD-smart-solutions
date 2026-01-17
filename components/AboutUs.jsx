"use client"

import React from 'react';
import { Clock, DollarSign, Headphones, Shield, Users, Home, CheckCircle } from 'lucide-react';

export default function AboutUs() {
    const features = [
        {
            icon: <Clock size={32} />,
            title: "Same Day AC Service",
            description: "Quick and efficient AC repair service delivered on the same day you call."
        },
        {
            icon: <DollarSign size={32} />,
            title: "Affordable Appliance Repair",
            description: "Quality repairs at competitive prices that won't break your budget."
        },
        {
            icon: <Headphones size={32} />,
            title: "24x7 Repair Service",
            description: "Round-the-clock availability for all your emergency repair needs."
        },
        {
            icon: <Shield size={32} />,
            title: "Genuine Parts & Warranty",
            description: "We use only authentic parts backed by comprehensive warranty coverage."
        },
        {
            icon: <Users size={32} />,
            title: "Professional Technicians",
            description: "Highly trained and certified technicians with years of experience."
        },
        {
            icon: <Home size={32} />,
            title: "Home Service Available",
            description: "Convenient at-home service - we come to you, no need to visit us."
        }
    ];

    return (
        <section id="about" className="py-20 bg-linear-to-br from-slate-100 via-blue-50 to-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
                        About <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-500">MD Smart Solutions</span>
                    </h2>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Your trusted partner for all home appliance and HVAC repair needs. We combine expertise, reliability, and customer care to deliver exceptional service every time.
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                    {/* Left Side - Company Info */}
                    <div>
                        <div className="bg-linear-to-br from-blue-600 to-green-500 rounded-2xl p-8 text-white shadow-xl">
                            <h3 className="text-3xl font-bold mb-4">Why Choose Us?</h3>
                            <p className="text-lg text-blue-50 mb-6 leading-relaxed">
                                At MD Smart Solutions, we understand that your home comfort is paramount. That's why we've built our reputation on delivering fast, reliable, and affordable repair services with a commitment to excellence.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <CheckCircle size={24} className="text-green-200 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Customer First Approach</h4>
                                        <p className="text-blue-50">Your satisfaction is our top priority in every service we provide.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle size={24} className="text-green-200 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Transparent Pricing</h4>
                                        <p className="text-blue-50">No hidden charges - you'll know the cost before we start work.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <CheckCircle size={24} className="text-green-200 shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-lg mb-1">Quality Guaranteed</h4>
                                        <p className="text-blue-50">We stand behind our work with solid warranties and guarantees.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Statistics */}
                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-white rounded-xl p-6 shadow-lg text-center border-t-4 border-blue-500">
                            <div className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-500 mb-2">30+</div>
                            <div className="text-slate-600 font-semibold">Minutes Response</div>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-lg text-center border-t-4 border-green-500">
                            <div className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-500 mb-2">24/7</div>
                            <div className="text-slate-600 font-semibold">Available Service</div>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-lg text-center border-t-4 border-green-500">
                            <div className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-500 mb-2">100%</div>
                            <div className="text-slate-600 font-semibold">Genuine Parts</div>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-lg text-center border-t-4 border-blue-500">
                            <div className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-500 mb-2">∞</div>
                            <div className="text-slate-600 font-semibold">Happy Customers</div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-blue-500 hover:border-green-500 group"
                        >
                            <div className="w-14 h-14 bg-linear-to-br from-blue-100 to-green-100 rounded-lg mb-4 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}