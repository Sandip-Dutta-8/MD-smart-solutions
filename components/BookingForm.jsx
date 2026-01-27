'use client';

import { useState } from 'react';
import { Wrench, Wind, Home, Snowflake, Fan, Flame, Package, Microwave, Droplets, CheckCircle2, Loader2 } from 'lucide-react';

const services = [
    { icon: Wrench, title: "Appliance Repair Service" },
    { icon: Wind, title: "Heating, Ventilating & Air Conditioning (HVAC)" },
    { icon: Home, title: "Home Appliance Repair" },
    { icon: Snowflake, title: "AC Repair" },
    { icon: Fan, title: "Air Conditioner Service" },
    { icon: Flame, title: "Fridge Service" },
    { icon: Package, title: "Refrigerator Repair" },
    { icon: Flame, title: "Chimney Repair & Cleaning" },
    { icon: Microwave, title: "Microwave Oven Repair" },
    { icon: Droplets, title: "Water Geyser Repair" }
];

export default function BookingForm() {
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        email: '',
        service: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);

        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                setSuccess(true);
                setFormData({
                    fullName: '',
                    phoneNumber: '',
                    email: '',
                    service: ''
                });
                setTimeout(() => setSuccess(false), 5000);
            } else {
                setError(data.error || 'Something went wrong');
            }
        } catch (err) {
            setError('Failed to submit booking. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="min-h-screen bg-zinc-950 relative overflow-hidden">
            {/* Atmospheric background */}
            <div className="absolute inset-0 bg-linear-to-br from-orange-950/20 via-zinc-950 to-zinc-950"></div>
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>

            <div className="relative z-10 container mx-auto px-4 py-16">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="mb-16 text-center">
                        <div className="inline-block mb-4">
                            <div className="w-16 h-1 bg-linear-to-r from-orange-500 to-amber-500 mb-6"></div>
                        </div>
                        <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 tracking-tight">
                            Book Your Service
                        </h1>
                        <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
                            Professional appliance repair at your doorstep. Select your service and we'll get back to you within 24 hours.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Contact Information */}
                        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 rounded-lg">
                            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                                <span className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                                Contact Information
                            </h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-zinc-300 text-sm font-medium mb-2 uppercase tracking-wider">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-zinc-950 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-zinc-300 text-sm font-medium mb-2 uppercase tracking-wider">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phoneNumber"
                                        value={formData.phoneNumber}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-zinc-950 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                                        placeholder="+91 00000-00000"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-zinc-300 text-sm font-medium mb-2 uppercase tracking-wider">
                                        Email (Optional)
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-zinc-950 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Service Selection */}
                        <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 rounded-lg">
                            <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                                <span className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                                Select Service
                            </h2>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {services.map((service) => {
                                    const Icon = service.icon;
                                    return (
                                        <label
                                            key={service.title}
                                            className={`relative cursor-pointer group ${formData.service === service.title
                                                    ? 'bg-orange-600 border-orange-500'
                                                    : 'bg-zinc-950 border-zinc-700 hover:border-orange-500/50'
                                                } border rounded-lg p-4 transition-all duration-300`}
                                        >
                                            <input
                                                type="radio"
                                                name="service"
                                                value={service.title}
                                                checked={formData.service === service.title}
                                                onChange={handleChange}
                                                className="sr-only"
                                            />
                                            <div className="flex flex-col items-center text-center gap-3">
                                                <Icon
                                                    size={32}
                                                    className={`${formData.service === service.title
                                                            ? 'text-white'
                                                            : 'text-orange-500 group-hover:text-orange-400'
                                                        } transition-colors`}
                                                />
                                                <span className={`text-sm font-medium ${formData.service === service.title
                                                        ? 'text-white'
                                                        : 'text-zinc-300'
                                                    }`}>
                                                    {service.title}
                                                </span>
                                            </div>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="bg-red-950/50 border border-red-800 text-red-200 px-6 py-4 rounded-lg">
                                {error}
                            </div>
                        )}

                        {/* Success Message */}
                        {success && (
                            <div className="bg-green-950/50 border border-green-800 text-green-200 px-6 py-4 rounded-lg flex items-center gap-3">
                                <CheckCircle2 size={24} />
                                <span>Booking submitted successfully! We'll contact you soon.</span>
                            </div>
                        )}

                        {/* Submit Button */}
                        <div className="flex justify-center pt-4">
                            <button
                                type="submit"
                                disabled={loading || !formData.service}
                                className="cursor-pointer group relative px-12 py-4 bg-linear-to-r from-orange-600 to-amber-600 text-white font-semibold text-lg rounded-lg overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-2xl hover:shadow-orange-600/50"
                            >
                                <span className="relative z-10 flex items-center gap-3">
                                    {loading ? (
                                        <>
                                            <Loader2 size={24} className="animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        'Book Now'
                                    )}
                                </span>
                                <div className="absolute inset-0 bg-linear-to-r from-amber-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}