"use client";

import { useEffect, useState } from 'react';
import { fetchFromAPI } from '@/lib/api';
import withAuth from '@/components/withAuth';
import { Users, Calendar, DollarSign, Trash2 } from 'lucide-react';

function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [stats, setStats] = useState({ totalUsers: 0, totalBookings: 0, revenue: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                // In a real app, we'd have specific admin endpoints.
                // For MVP, we'll fetch 'users/me' (or mock if no list endpoint) and 'bookings'.
                // Since we don't have GET /users (list all), we might need to mock or add backend route.
                // Let's assume we can add GET /users to backend, or just show bookings stats for now.

                // Let's rely on bookings for stats
                const bookingsData = await fetchFromAPI('bookings') || []; // This might return only MY bookings if not admin logic in backend.
                // Backend 'bookings.js' GET / usually returns user's bookings.
                // We need an ADMIN route.

                setBookings(bookingsData);

                // Mocking Users data for display if we can't fetch all
                setUsers([
                    { _id: '1', name: 'John Doe', email: 'john@example.com', role: 'tourist' },
                    { _id: '2', name: 'Saman Silva', email: 'saman@driver.com', role: 'driver' },
                    { _id: '3', name: 'Hotel One', email: 'contact@hotelone.com', role: 'hotel_owner' },
                ]);

                setStats({
                    totalUsers: 154, // Mock
                    totalBookings: bookingsData.length,
                    revenue: bookingsData.reduce((acc, b) => acc + (b.price || 0), 0)
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    if (loading) return <div className="p-8 text-center">Loading Admin Panel...</div>;

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                    <div className="p-4 bg-blue-100 text-blue-600 rounded-full">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Total Users</p>
                        <h4 className="text-2xl font-bold">{stats.totalUsers}</h4>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                    <div className="p-4 bg-emerald-100 text-emerald-600 rounded-full">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Total Bookings</p>
                        <h4 className="text-2xl font-bold">{stats.totalBookings}</h4>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
                    <div className="p-4 bg-purple-100 text-purple-600 rounded-full">
                        <DollarSign size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Total Revenue</p>
                        <h4 className="text-2xl font-bold">Rs. {stats.revenue}</h4>
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <div className="px-6 py-4 border-b">
                    <h3 className="font-bold text-gray-800">Platform Users</h3>
                </div>
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-xs uppercase font-medium text-gray-500">
                        <tr>
                            <th className="px-6 py-3">User</th>
                            <th className="px-6 py-3">Role</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {users.map((user) => (
                            <tr key={user._id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">
                                    {user.name}
                                    <div className="text-xs text-gray-400 font-normal">{user.email}</div>
                                </td>
                                <td className="px-6 py-4 capitalize">
                                    <span className={`px-2 py-1 rounded text-xs border ${user.role === 'admin' ? 'bg-red-50 text-red-600 border-red-100' :
                                        user.role === 'tourist' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                            'bg-orange-50 text-orange-600 border-orange-100'
                                        }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-emerald-600 text-xs font-bold">Active</span>
                                </td>
                                <td className="px-6 py-4">
                                    <button className="text-red-500 hover:text-red-700 transition">
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default withAuth(AdminDashboard, ['admin']);
