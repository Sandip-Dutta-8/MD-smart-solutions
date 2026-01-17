import React from 'react';
import { Phone, MapPin, Facebook, Instagram, MessageCircle, Mail, Clock } from 'lucide-react';

export default function ContactUs() {
    const contactInfo = [
        {
            icon: <Phone size={28} />,
            title: "Call Us",
            content: "7501520056",
            link: "tel:7501520056",
            color: "from-blue-500 to-blue-600",
            hoverColor: "group-hover:from-blue-600 group-hover:to-blue-700"
        },
        {
            icon: <MessageCircle size={28} />,
            title: "WhatsApp",
            content: "7501520056",
            link: "https://wa.me/917501520056",
            color: "from-green-500 to-green-600",
            hoverColor: "group-hover:from-green-600 group-hover:to-green-700"
        },
        {
            icon: <MapPin size={28} />,
            title: "Location",
            content: "Kolkata, West Bengal",
            link: "https://maps.google.com/?q=Kolkata,West+Bengal",
            color: "from-red-500 to-red-600",
            hoverColor: "group-hover:from-red-600 group-hover:to-red-700"
        }
    ];

    const socialMedia = [
        {
            icon: <Facebook size={32} />,
            name: "Facebook",
            link: "https://www.facebook.com/profile.php?id=61580594543758",
            color: "bg-blue-600 hover:bg-blue-700"
        },
        {
            icon: <Instagram size={32} />,
            name: "Instagram",
            link: "https://www.instagram.com/mdsmart.solutions/",
            color: "bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
        }
    ];

    return (
        <section id="contact" className="py-20 bg-linear-to-br from-slate-100 via-blue-50 to-slate-100 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-300 rounded-full opacity-20 blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
                        Get In <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-green-500">Touch</span>
                    </h2>
                    <p className="text-xl text-slate-700 max-w-2xl mx-auto">
                        We're here to help! Reach out to us through any of the channels below
                    </p>
                </div>

                {/* Main Contact Section */}
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    {/* Left Side - Quick Info */}
                    <div className="bg-linear-to-br from-slate-800 to-blue-900/90 rounded-2xl p-8 sm:p-12 shadow-2xl border border-slate-700">
                        <h3 className="text-3xl font-bold text-white mb-6">Quick Contact</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-blue-600/20 p-3 rounded-lg border border-blue-500/30">
                                    <Phone className="text-blue-400" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Phone Number</h4>
                                    <a href="tel:7501520056" className="text-slate-300 hover:text-white text-lg transition-colors">
                                        7501520056
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-green-600/20 p-3 rounded-lg border border-green-500/30">
                                    <Clock className="text-green-400" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Working Hours</h4>
                                    <p className="text-slate-300">24/7 - Always Available</p>
                                    <p className="text-slate-400 text-sm">Emergency Services Available</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-red-600/20 p-3 rounded-lg border border-red-500/30">
                                    <MapPin className="text-red-400" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Service Area</h4>
                                    <p className="text-slate-300">Kolkata, West Bengal</p>
                                    <p className="text-slate-400 text-sm">Home Service Available</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-slate-700">
                            <p className="text-white font-semibold mb-4">Follow Us on Social Media</p>
                            <div className="flex gap-4">
                                {socialMedia.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`${social.color} p-4 rounded-full text-white transition-all duration-300 transform hover:scale-110 hover:shadow-xl`}
                                        aria-label={social.name}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side - CTA Card */}
                    <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-2xl flex flex-col justify-center">
                        <div className="text-center">
                            <div className="inline-block bg-linear-to-br from-blue-100 to-green-100 p-6 rounded-full mb-6">
                                <Phone size={48} className="text-blue-600" />
                            </div>

                            <h3 className="text-3xl font-bold text-slate-900 mb-4">
                                Need Immediate Assistance?
                            </h3>

                            <p className="text-slate-600 text-lg mb-8">
                                Our expert technicians are ready to help you. Call us now for fast, reliable service!
                            </p>

                            <div className="space-y-4">
                                <a
                                    href="tel:7501520056"
                                    className="block w-full bg-linear-to-r from-blue-600 to-green-500 text-white px-8 py-5 rounded-full font-bold text-xl hover:shadow-2xl transition-all transform hover:scale-105"
                                >
                                    Call Us 
                                </a>

                                <a
                                    href="https://wa.me/917501520056"
                                    className="w-full bg-green-600 text-white px-8 py-5 rounded-full font-bold text-xl hover:bg-green-700 hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-3"
                                >
                                    <MessageCircle size={24} />
                                    WhatsApp Us
                                </a>
                            </div>

                            <p className="text-slate-500 text-sm mt-6">
                                ✓ 30 Minutes Response • ✓ Licensed Professionals • ✓ Satisfaction Guaranteed
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}