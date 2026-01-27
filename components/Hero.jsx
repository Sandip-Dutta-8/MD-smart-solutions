"use client"

import React from 'react';
import { Clock, Shield, Award, ExternalLink } from 'lucide-react';

export default function Hero() {
    return (
        <section id="home" className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-green-50 min-h-screen flex items-center">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
                <div className="absolute top-40 right-20 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-20 left-40 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-grid-slate-200 opacity-20"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <div className="inline-block mb-6 animate-fade-in-down">
                        <span className="bg-linear-to-r from-blue-600 to-green-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-shadow duration-300">
                            ⭐ Trusted by 100+ Happy Customers
                        </span>
                    </div>

                    {/* Main Headline with Animation */}
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight animate-fade-in">
                        <span className="inline-block hover:scale-105 transition-transform duration-300">
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-blue-500 to-green-500 animate-gradient">
                                MD Smart Solutions
                            </span>
                        </span>
                    </h1>

                    {/* Subheading */}
                    <p className="text-2xl sm:text-3xl lg:text-4xl text-slate-700 mb-8 font-light animate-fade-in animation-delay-200">
                        Your Comfort, Our Commitment
                    </p>

                    {/* Description */}
                    <p className="text-lg sm:text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in animation-delay-400">
                        Professional appliance and HVAC repair services delivered with expertise, reliability, and care. Your trusted partner for all home comfort needs.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in animation-delay-600">
                        <a
                            href="/booking"
                            className="group relative bg-linear-to-r from-blue-600 to-green-500 text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 overflow-hidden"
                        >
                            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                            <span className="relative flex items-center justify-center gap-3">
                                <ExternalLink size={24} className="group-hover:rotate-12 transition-transform duration-300" />
                                Book Service Now
                            </span>
                        </a>
                        <a
                            href="#services"
                            className="group bg-white text-blue-600 px-10 py-5 rounded-full font-bold text-lg border-2 border-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-md hover:shadow-xl transform hover:scale-105"
                        >
                            Show All Services
                        </a>
                    </div>

                    {/* Trust Message Bar with Enhanced Design */}
                    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8 border-2 border-slate-200 hover:border-blue-300 transition-colors duration-500 animate-fade-in animation-delay-800">
                        <div className="grid md:grid-cols-3 gap-6">
                            {/* Trust Point 1 */}
                            <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-linear-to-br hover:from-green-50 hover:to-blue-50 transition-all duration-300 cursor-pointer">
                                <div className="bg-linear-to-br from-green-100 to-green-200 p-3 rounded-full shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                                    <Clock className="text-green-600" size={28} />
                                </div>
                                <div className="text-left">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-green-600 font-bold text-xl group-hover:scale-125 transition-transform duration-300 inline-block">✓</span>
                                        <h3 className="font-bold text-slate-900 text-lg group-hover:text-green-600 transition-colors duration-300">30 Minutes Visit</h3>
                                    </div>
                                    <p className="text-slate-600 text-sm">Technician guaranteed to arrive within 30 minutes</p>
                                </div>
                            </div>

                            {/* Trust Point 2 */}
                            <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-linear-to-br hover:from-blue-50 hover:to-green-50 transition-all duration-300 cursor-pointer">
                                <div className="bg-linear-to-br from-blue-100 to-blue-200 p-3 rounded-full shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                                    <Shield className="text-blue-600" size={28} />
                                </div>
                                <div className="text-left">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-green-600 font-bold text-xl group-hover:scale-125 transition-transform duration-300 inline-block">✓</span>
                                        <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors duration-300">Licensed & Insured</h3>
                                    </div>
                                    <p className="text-slate-600 text-sm">All technicians are certified and fully insured</p>
                                </div>
                            </div>

                            {/* Trust Point 3 */}
                            <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-linear-to-br hover:from-green-50 hover:to-blue-50 transition-all duration-300 cursor-pointer">
                                <div className="bg-linear-to-br from-green-100 to-green-200 p-3 rounded-full shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md">
                                    <Award className="text-green-600" size={28} />
                                </div>
                                <div className="text-left">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-green-600 font-bold text-xl group-hover:scale-125 transition-transform duration-300 inline-block">✓</span>
                                        <h3 className="font-bold text-slate-900 text-lg group-hover:text-green-600 transition-colors duration-300">100% Satisfaction</h3>
                                    </div>
                                    <p className="text-slate-600 text-sm">Quality workmanship guaranteed or your money back</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }

        @keyframes fade-in-down {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-gradient {
          animation: gradient 3s ease infinite;
        }

        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .animation-delay-800 {
          animation-delay: 0.8s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .bg-grid-slate-200 {
          background-image: 
            linear-gradient(to right, rgb(226 232 240 / 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(226 232 240 / 0.3) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
        </section>
    );
}