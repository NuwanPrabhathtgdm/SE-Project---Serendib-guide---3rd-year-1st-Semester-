"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchFromAPI } from "@/lib/api";
import { MapPin, Star, Car, Info, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Reviews from "@/components/Reviews";
import BookingModal from "@/components/BookingModal";

import { useCurrency } from "@/context/CurrencyContext";

export default function DriverDetailPage() {
    const { formatPrice } = useCurrency();
    const { id } = useParams();
    const router = useRouter();
    const [driver, setDriver] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingOpen, setBookingOpen] = useState(false);

    useEffect(() => {
        if (!id) return;
        async function loadDriver() {
            try {
                // If we don't have a single-item endpoint, we can filter from list or add one.
                // Assuming we can add GET /drivers/:id easily or filter front-side. 
                // For efficiency, let's fetch all and find (since list is small) OR implement backend route.
                // Re-using fetch('drivers') for simplicity in this MVP unless route exists.
                // Checks backend/routes/drivers.js -> No single ID route.
                // Let's implement single ID route or just fetch all. Fetching all is fine for MVP.
                const drivers = await fetchFromAPI('drivers');
                const found = drivers.find(d => d._id === id || d.id === id);
                setDriver(found);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        loadDriver();
    }, [id]);

    if (loading) return <div className="text-center py-20">Loading...</div>;
    if (!driver) return <div className="text-center py-20">Driver not found.</div>;

    const imageUrl = driver.images && driver.images[0]
        ? (driver.images[0].startsWith('http') ? driver.images[0] : `http://localhost:5001${driver.images[0]}`)
        : "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80";

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header Image */}
            <div className="h-64 md:h-96 w-full relative">
                <img src={imageUrl} alt={driver.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                    <div className="max-w-7xl mx-auto w-full px-6 pb-8 text-white">
                        <Link href="/drivers" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition">
                            <ArrowLeft size={20} /> Back to Drivers
                        </Link>
                        <h1 className="text-4xl font-bold mb-2">{driver.name}</h1>
                        <div className="flex items-center gap-4 text-sm font-medium">
                            <span className="flex items-center gap-1"><MapPin size={16} /> {driver.location}</span>
                            <span className="flex items-center gap-1 text-yellow-400"><Star size={16} fill="currentColor" /> {driver.rating || "New"}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Content */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border p-8">
                        <h2 className="text-2xl font-bold mb-4">About the Driver</h2>
                        <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-xl border">
                            <div className="p-3 bg-white rounded-full shadow-sm">
                                <Car size={24} className="text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Vehicle</p>
                                <p className="font-semibold text-gray-900">{driver.vehicleModel} ({driver.vehicleType})</p>
                            </div>
                        </div>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{driver.description || "No description provided."}</p>
                    </div>

                    {/* Reviews Section */}
                    <div id="reviews">
                        <Reviews itemId={driver._id || driver.id} itemModel="Driver" />
                    </div>
                </div>

                {/* Sidebar Booking */}
                <div className="relative">
                    <div className="sticky top-24 bg-white rounded-xl shadow-xl border p-6">
                        <div className="flex justify-between items-end mb-6 pb-6 border-b">
                            <div>
                                <p className="text-sm text-gray-500">Price per day</p>
                                <p className="text-3xl font-bold text-gray-900">{formatPrice(driver.pricePerDay)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-yellow-600 font-bold flex items-center gap-1 justify-end">
                                    <Star size={12} fill="currentColor" /> {driver.rating}
                                </p>
                                <p className="text-xs text-gray-400">Rating</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setBookingOpen(true)}
                            className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition shadow-lg hover:shadow-emerald-200 transform hover:-translate-y-1"
                        >
                            Book Driver
                        </button>

                        <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                            <Info size={12} /> You won&apos;t be charged yet
                        </p>
                    </div>
                </div>
            </div>

            <BookingModal
                isOpen={bookingOpen}
                onClose={() => setBookingOpen(false)}
                itemId={driver._id || driver.id}
                itemName={driver.name}
                itemType="Driver"
                price={driver.pricePerDay}
                image={imageUrl}
            />
        </div>
    );
}
