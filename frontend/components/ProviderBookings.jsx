"use client";

import { useEffect, useState } from 'react';
import { fetchFromAPI } from '@/lib/api';
import { Calendar, User, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';

export default function ProviderBookings() {
    const { formatPrice } = useCurrency();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadBookings() {
            try {
                const data = await fetchFromAPI('bookings/provider');
                setBookings(data || []);
            } catch (err) {
                console.error("Failed to load bookings:", err);
            } finally {
                setLoading(false);
            }
        }
        loadBookings();
    }, []);

    if (loading) return <div className="text-center py-4 text-gray-500">Loading bookings...</div>;

    if (bookings.length === 0) {
        return (
            <div className="text-center py-8 bg-white rounded-xl shadow-sm border mt-8">
                <p className="text-gray-500">No bookings yet.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border mt-8 overflow-hidden">
            <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-bold text-gray-800">Recent Bookings</h2>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-xs uppercase font-medium text-gray-500">
                        <tr>
                            <th className="px-6 py-3">Guest</th>
                            <th className="px-6 py-3">Service</th>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Price</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {bookings.map((booking) => (
                            <tr key={booking._id} className="hover:bg-gray-50 transition">
                                <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-2">
                                    <User size={16} className="text-gray-400" />
                                    <div>
                                        <div className="font-semibold">{booking.user?.name || 'Unknown User'}</div>
                                        <div className="text-xs text-gray-400">{booking.user?.email}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{booking.item}</td>
                                <td className="px-6 py-4 flex items-center gap-2">
                                    <Calendar size={14} className="text-gray-400" />
                                    {new Date(booking.date).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                                            booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'}`}>
                                        {booking.status === 'Confirmed' && <CheckCircle size={12} />}
                                        {booking.status === 'Pending' && <Clock size={12} />}
                                        {booking.status === 'Cancelled' && <XCircle size={12} />}
                                        {booking.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-semibold text-gray-900">
                                    {formatPrice(booking.price)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
