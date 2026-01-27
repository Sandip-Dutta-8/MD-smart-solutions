'use client';

import { useState, useEffect } from 'react';
import {
    Search,
    Trash2,
    CheckCircle,
    XCircle,
    Clock,
    Phone,
    Mail,
    Calendar,
    Download,
    RefreshCw,
    Eye,
    Lock,
    User,
    LogOut
} from 'lucide-react';

export default function AdminDashboard() {
    // Authentication state
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [authLoading, setAuthLoading] = useState(false);
    const [authError, setAuthError] = useState('');
    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    });

    // Booking state
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        confirmed: 0,
        completed: 0,
        cancelled: 0
    });

    useEffect(() => {
        if (isAuthenticated) {
            fetchBookings();
        }
    }, [filterStatus, isAuthenticated]);

    // Authentication handlers
    const handleLogin = async (e) => {
        e.preventDefault();
        setAuthLoading(true);
        setAuthError('');

        try {
            const response = await fetch('/api/admin/auth', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(credentials),
            });

            const data = await response.json();

            if (data.success) {
                setIsAuthenticated(true);
                setCredentials({ username: '', password: '' });
            } else {
                setAuthError(data.error || 'Invalid credentials');
            }
        } catch (error) {
            setAuthError('Authentication failed. Please try again.');
        } finally {
            setAuthLoading(false);
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setBookings([]);
        setStats({
            total: 0,
            pending: 0,
            confirmed: 0,
            completed: 0,
            cancelled: 0
        });
    };

    const handleCredentialChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
    };

    // Booking handlers
    const fetchBookings = async () => {
        setLoading(true);
        try {
            const url = filterStatus === 'all'
                ? '/api/bookings'
                : `/api/bookings?status=${filterStatus}`;

            const response = await fetch(url);
            const data = await response.json();

            if (data.success) {
                setBookings(data.data);
                calculateStats(data.data);
            }
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const calculateStats = (bookingsData) => {
        const stats = {
            total: bookingsData.length,
            pending: bookingsData.filter(b => b.status === 'pending').length,
            confirmed: bookingsData.filter(b => b.status === 'confirmed').length,
            completed: bookingsData.filter(b => b.status === 'completed').length,
            cancelled: bookingsData.filter(b => b.status === 'cancelled').length
        };
        setStats(stats);
    };

    const updateBookingStatus = async (id, newStatus) => {
        try {
            const response = await fetch(`/api/bookings/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus }),
            });

            const data = await response.json();

            if (data.success) {
                fetchBookings();
                setSelectedBooking(null);
            }
        } catch (error) {
            console.error('Error updating booking:', error);
        }
    };

    const deleteBooking = async (id) => {
        if (!confirm('Are you sure you want to delete this booking?')) return;

        try {
            const response = await fetch(`/api/bookings/${id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (data.success) {
                fetchBookings();
                setSelectedBooking(null);
            }
        } catch (error) {
            console.error('Error deleting booking:', error);
        }
    };

    const exportToCSV = () => {
        const headers = ['Full Name', 'Phone', 'Email', 'Service', 'Status', 'Created At'];
        const rows = filteredBookings.map(b => [
            b.fullName,
            b.phoneNumber,
            b.email || 'N/A',
            b.service,
            b.status,
            new Date(b.createdAt).toLocaleString()
        ]);

        const csv = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
        ].join('\n');

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
    };

    const filteredBookings = bookings.filter(booking =>
        booking.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.phoneNumber.includes(searchTerm) ||
        booking.service.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
            case 'confirmed': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'completed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
            case 'cancelled': return 'bg-red-500/10 text-red-400 border-red-500/20';
            default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending': return <Clock size={16} />;
            case 'confirmed': return <CheckCircle size={16} />;
            case 'completed': return <CheckCircle size={16} />;
            case 'cancelled': return <XCircle size={16} />;
            default: return null;
        }
    };

    // Login Screen
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
                {/* Background effects */}
                <div className="absolute inset-0 bg-linear-to-br from-orange-950/20 via-zinc-950 to-zinc-950"></div>
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>

                <div className="relative z-10 w-full max-w-md">
                    {/* Logo/Title */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-600 rounded-xl mb-4">
                            <Lock size={32} className="text-white" />
                        </div>
                        <h1 className="text-4xl font-bold text-white mb-2">Admin Portal</h1>
                        <p className="text-zinc-400">Sign in to manage bookings</p>
                    </div>

                    {/* Login Form */}
                    <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-8">
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div>
                                <label className="block text-zinc-300 text-sm font-medium mb-2 uppercase tracking-wider">
                                    Username
                                </label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
                                    <input
                                        type="text"
                                        name="username"
                                        value={credentials.username}
                                        onChange={handleCredentialChange}
                                        required
                                        className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                                        placeholder="Enter username"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-zinc-300 text-sm font-medium mb-2 uppercase tracking-wider">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
                                    <input
                                        type="password"
                                        name="password"
                                        value={credentials.password}
                                        onChange={handleCredentialChange}
                                        required
                                        className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                                        placeholder="Enter password"
                                    />
                                </div>
                            </div>

                            {authError && (
                                <div className="bg-red-950/50 border border-red-800 text-red-200 px-4 py-3 rounded-lg text-sm">
                                    {authError}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={authLoading}
                                className="w-full py-3 bg-linear-to-r from-orange-600 to-amber-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-orange-600/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                            >
                                {authLoading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        );
    }

    // Main Dashboard (after authentication)
    return (
        <div className="min-h-screen bg-zinc-950">
            {/* Header */}
            <div className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-40">
                <div className="container mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-white mb-1">
                                Service Bookings
                            </h1>
                            <p className="text-zinc-400">Manage and track all service requests</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={exportToCSV}
                                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <Download size={18} />
                                Export
                            </button>
                            <button
                                onClick={fetchBookings}
                                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <RefreshCw size={18} />
                                Refresh
                            </button>
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center gap-2 transition-colors"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
                        <div className="text-zinc-400 text-sm mb-2">Total</div>
                        <div className="text-3xl font-bold text-white">{stats.total}</div>
                    </div>
                    <div className="bg-zinc-900/50 border border-amber-500/20 rounded-xl p-6">
                        <div className="text-amber-400 text-sm mb-2">Pending</div>
                        <div className="text-3xl font-bold text-amber-400">{stats.pending}</div>
                    </div>
                    <div className="bg-zinc-900/50 border border-blue-500/20 rounded-xl p-6">
                        <div className="text-blue-400 text-sm mb-2">Confirmed</div>
                        <div className="text-3xl font-bold text-blue-400">{stats.confirmed}</div>
                    </div>
                    <div className="bg-zinc-900/50 border border-emerald-500/20 rounded-xl p-6">
                        <div className="text-emerald-400 text-sm mb-2">Completed</div>
                        <div className="text-3xl font-bold text-emerald-400">{stats.completed}</div>
                    </div>
                    <div className="bg-zinc-900/50 border border-red-500/20 rounded-xl p-6">
                        <div className="text-red-400 text-sm mb-2">Cancelled</div>
                        <div className="text-3xl font-bold text-red-400">{stats.cancelled}</div>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 mb-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Search */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
                            <input
                                type="text"
                                placeholder="Search by name, phone, or service..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-zinc-950 border border-zinc-700 text-white rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                            />
                        </div>

                        {/* Status Filter */}
                        <div className="flex gap-2">
                            {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setFilterStatus(status)}
                                    className={`px-4 py-3 rounded-lg font-medium capitalize transition-colors ${filterStatus === status
                                            ? 'bg-orange-600 text-white'
                                            : 'bg-zinc-950 text-zinc-400 hover:bg-zinc-800'
                                        }`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bookings Table */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden">
                    {loading ? (
                        <div className="p-12 text-center">
                            <RefreshCw className="animate-spin mx-auto mb-4 text-orange-500" size={32} />
                            <p className="text-zinc-400">Loading bookings...</p>
                        </div>
                    ) : filteredBookings.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-zinc-400">No bookings found</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-zinc-950 border-b border-zinc-800">
                                    <tr>
                                        <th className="text-left px-6 py-4 text-zinc-400 font-medium text-sm uppercase tracking-wider">Customer</th>
                                        <th className="text-left px-6 py-4 text-zinc-400 font-medium text-sm uppercase tracking-wider">Contact</th>
                                        <th className="text-left px-6 py-4 text-zinc-400 font-medium text-sm uppercase tracking-wider">Service</th>
                                        <th className="text-left px-6 py-4 text-zinc-400 font-medium text-sm uppercase tracking-wider">Status</th>
                                        <th className="text-left px-6 py-4 text-zinc-400 font-medium text-sm uppercase tracking-wider">Date</th>
                                        <th className="text-right px-6 py-4 text-zinc-400 font-medium text-sm uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-800">
                                    {filteredBookings.map((booking) => (
                                        <tr
                                            key={booking._id}
                                            className="hover:bg-zinc-800/30 transition-colors"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-white">{booking.fullName}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1 text-sm">
                                                    <div className="flex items-center gap-2 text-zinc-300">
                                                        <Phone size={14} />
                                                        {booking.phoneNumber}
                                                    </div>
                                                    {booking.email && (
                                                        <div className="flex items-center gap-2 text-zinc-400">
                                                            <Mail size={14} />
                                                            {booking.email}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-zinc-300 text-sm">{booking.service}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                                                    {getStatusIcon(booking.status)}
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                                                    <Calendar size={14} />
                                                    {new Date(booking.createdAt).toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => setSelectedBooking(booking)}
                                                        className="p-2 hover:bg-zinc-700 rounded-lg text-zinc-400 hover:text-white transition-colors"
                                                        title="View Details"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => deleteBooking(booking._id)}
                                                        className="p-2 hover:bg-red-950 rounded-lg text-zinc-400 hover:text-red-400 transition-colors"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Booking Details Modal */}
            {selectedBooking && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-white">Booking Details</h2>
                            <button
                                onClick={() => setSelectedBooking(null)}
                                className="text-zinc-400 hover:text-white transition-colors"
                            >
                                <XCircle size={24} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Customer Info */}
                            <div>
                                <h3 className="text-sm uppercase tracking-wider text-zinc-400 mb-3">Customer Information</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between py-2 border-b border-zinc-800">
                                        <span className="text-zinc-400">Name</span>
                                        <span className="text-white font-medium">{selectedBooking.fullName}</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-zinc-800">
                                        <span className="text-zinc-400">Phone</span>
                                        <span className="text-white font-medium">{selectedBooking.phoneNumber}</span>
                                    </div>
                                    {selectedBooking.email && (
                                        <div className="flex justify-between py-2 border-b border-zinc-800">
                                            <span className="text-zinc-400">Email</span>
                                            <span className="text-white font-medium">{selectedBooking.email}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Service Info */}
                            <div>
                                <h3 className="text-sm uppercase tracking-wider text-zinc-400 mb-3">Service Details</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between py-2 border-b border-zinc-800">
                                        <span className="text-zinc-400">Service</span>
                                        <span className="text-white font-medium">{selectedBooking.service}</span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-zinc-800">
                                        <span className="text-zinc-400">Status</span>
                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(selectedBooking.status)}`}>
                                            {getStatusIcon(selectedBooking.status)}
                                            {selectedBooking.status}
                                        </span>
                                    </div>
                                    <div className="flex justify-between py-2 border-b border-zinc-800">
                                        <span className="text-zinc-400">Booking Date</span>
                                        <span className="text-white font-medium">
                                            {new Date(selectedBooking.createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Update Status */}
                            <div>
                                <h3 className="text-sm uppercase tracking-wider text-zinc-400 mb-3">Update Status</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => updateBookingStatus(selectedBooking._id, 'confirmed')}
                                        className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                                    >
                                        Confirm
                                    </button>
                                    <button
                                        onClick={() => updateBookingStatus(selectedBooking._id, 'completed')}
                                        className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
                                    >
                                        Complete
                                    </button>
                                    <button
                                        onClick={() => updateBookingStatus(selectedBooking._id, 'pending')}
                                        className="px-4 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors"
                                    >
                                        Set Pending
                                    </button>
                                    <button
                                        onClick={() => updateBookingStatus(selectedBooking._id, 'cancelled')}
                                        className="px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}