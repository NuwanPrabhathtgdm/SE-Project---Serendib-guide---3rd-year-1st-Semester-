"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchFromAPI } from "@/lib/api";
import { MapPin, Star, Building, Wifi, Coffee, ArrowLeft, Info } from "lucide-react";
import Link from "next/link";
import Reviews from "@/components/Reviews";
import BookingModal from "@/components/BookingModal";
import { useCurrency } from "@/context/CurrencyContext";

export default function HotelDetailPage() {
    const { formatPrice } = useCurrency();
    const { id } = useParams();
    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingOpen, setBookingOpen] = useState(false);

    useEffect(() => {
        if (!id) return;
        async function loadHotel() {
            try {
                const hotels = await fetchFromAPI('hotels');
                const found = hotels.find(h => h._id === id || h.id === id);
                setHotel(found);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        loadHotel();
    }, [id]);

    if (loading) return <div className="text-center py-20">Loading...</div>;
    if (!hotel) return <div className="text-center py-20">Hotel not found.</div>;

    const imageUrl = hotel.images && hotel.images[0]
        ? (hotel.images[0].startsWith('http') ? hotel.images[0] : `http://localhost:5001${hotel.images[0]}`)
        : "https://images.unsplash.com/photo-1571896349842-6e53ce41ad03?w=500&q=80";

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="h-64 md:h-96 w-full relative">
                <img src={imageUrl} alt={hotel.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                    <div className="max-w-7xl mx-auto w-full px-6 pb-8 text-white">
                        <Link href="/hotels" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition">
                            <ArrowLeft size={20} /> Back to Hotels
                        </Link>
                        <h1 className="text-4xl font-bold mb-2">{hotel.name}</h1>
                        <div className="flex items-center gap-4 text-sm font-medium">
                            <span className="flex items-center gap-1"><MapPin size={16} /> {hotel.location}</span>
                            <span className="flex items-center gap-1 text-yellow-400"><Star size={16} fill="currentColor" /> {hotel.rating || "New"}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border p-8">
                        <h2 className="text-2xl font-bold mb-4">About the Property</h2>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                            <span className="flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-lg font-medium"><Wifi size={16} className="text-blue-500" /> Free Wifi</span>
                            <span className="flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-lg font-medium"><Coffee size={16} className="text-blue-500" /> Breakfast Included</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{hotel.description || "No description provided."}</p>
                    </div>

                    <div id="reviews">
                        <Reviews itemId={hotel._id || hotel.id} itemModel="Hotel" />
                    </div>
                </div>

                <div className="relative">
                    <div className="sticky top-24 bg-white rounded-xl shadow-xl border p-6">
                        <div className="flex justify-between items-end mb-6 pb-6 border-b">
                            <div>
                                <p className="text-sm text-gray-500">Price per night</p>
                                <p className="text-3xl font-bold text-gray-900">{formatPrice(hotel.pricePerNight)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-yellow-600 font-bold flex items-center gap-1 justify-end">
                                    <Star size={12} fill="currentColor" /> {hotel.rating}
                                </p>
                                <p className="text-xs text-gray-400">Rating</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setBookingOpen(true)}
                            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg hover:shadow-blue-200 transform hover:-translate-y-1"
                        >
                            Book Stay
                        </button>

                        <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                            <Info size={12} /> Free cancellation up to 24h before
                        </p>
                    </div>
                </div>
            </div>

            <BookingModal
                isOpen={bookingOpen}
                onClose={() => setBookingOpen(false)}
                itemId={hotel._id || hotel.id}
                itemName={hotel.name}
                itemType="Hotel"
                price={hotel.pricePerNight}
                image={imageUrl}
            />
        </div>
    );
}
