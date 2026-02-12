"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, Star, Wifi, Coffee } from "lucide-react";
import Link from "next/link";
import { fetchFromAPI } from "@/lib/api";
import withAuth from "@/components/withAuth";
import BookingModal from "@/components/BookingModal";
import { useCurrency } from "@/context/CurrencyContext";

function HotelsPage() {
    const { formatPrice } = useCurrency();
    const [hotels, setHotels] = useState([]);
    const [filteredHotels, setFilteredHotels] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        async function loadHotels() {
            try {
                const data = await fetchFromAPI('hotels');
                if (data) {
                    setHotels(data);
                    setFilteredHotels(data);
                }
            } catch (error) {
                console.error("Failed to load hotels:", error);
            } finally {
                setLoading(false);
            }
        }
        loadHotels();
    }, []);

    useEffect(() => {
        const query = searchQuery.toLowerCase();
        const filtered = hotels.filter(h =>
            h.name.toLowerCase().includes(query) ||
            h.location.toLowerCase().includes(query) ||
            (h.type && h.type.toLowerCase().includes(query))
        );
        setFilteredHotels(filtered);
    }, [searchQuery, hotels]);

    if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

    return (
        <div className="min-h-screen bg-gray-50 pb-10">
            {/* Hero Section */}
            <div className="bg-blue-600 py-16 text-white text-center">
                <h1 className="text-4xl font-bold mb-4">Stay in Comfort</h1>
                <p className="text-xl opacity-90">Best hotels, resorts, and homestays in Sri Lanka</p>

                <div className="max-w-2xl mx-auto mt-8 relative">
                    <input
                        type="text"
                        placeholder="Find your perfect stay..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full py-3 px-5 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-lg"
                    />
                    <button className="absolute right-2 top-1.5 bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition">
                        <Search size={20} />
                    </button>
                </div>
            </div>

            {/* Hotel List */}
            <div className="max-w-7xl mx-auto px-6 mt-10">
                {filteredHotels.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredHotels.map((hotel) => (
                            <div key={hotel.id || hotel._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group flex flex-col">
                                <div className="h-48 overflow-hidden relative">
                                    <img
                                        src={
                                            hotel.images && hotel.images[0]
                                                ? (hotel.images[0].startsWith('http') ? hotel.images[0] : `http://localhost:5001${hotel.images[0]}`)
                                                : "https://images.unsplash.com/photo-1571896349842-6e53ce41ad03?w=500&q=80"
                                        }
                                        alt={hotel.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 px-2 py-1 rounded-md text-sm font-bold text-gray-800 shadow">
                                        {formatPrice(hotel.pricePerNight || 100)}/night
                                    </div>
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <div className="mb-3">
                                        <h3 className="font-bold text-lg text-gray-800 truncate">{hotel.name}</h3>
                                        <div className="flex items-center text-xs text-gray-500 gap-1">
                                            <MapPin size={12} /> {hotel.location}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
                                        <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><Wifi size={12} className="text-blue-500" /> Free Wifi</span>
                                        <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><Coffee size={12} className="text-blue-500" /> Breakfast</span>
                                    </div>

                                    {hotel.description && (
                                        <p className="text-sm text-gray-600 line-clamp-2 mb-4 italic">
                                            &quot;{hotel.description}&quot;
                                        </p>
                                    )}

                                    <div className="flex items-center justify-between mt-auto border-t pt-4">
                                        <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm">
                                            <Star size={14} fill="currentColor" /> {hotel.rating || "New"}
                                        </div>
                                        <button
                                            onClick={() => setSelectedItem(hotel)}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm"
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm border space-y-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                            <Search size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">No properties found</h3>
                        <p className="text-gray-500">Try adjusting your search terms or filters.</p>
                    </div>
                )}
            </div>

            {selectedItem && (
                <BookingModal
                    isOpen={!!selectedItem}
                    onClose={() => setSelectedItem(null)}
                    itemId={selectedItem._id || selectedItem.id}
                    itemName={selectedItem.name}
                    itemType="Hotel"
                    price={selectedItem.pricePerNight}
                    image={
                        selectedItem.images?.[0]
                            ? (selectedItem.images[0].startsWith('http') ? selectedItem.images[0] : `http://localhost:5001${selectedItem.images[0]}`)
                            : ""
                    }
                />
            )}
        </div>
    );
}

export default withAuth(HotelsPage);
