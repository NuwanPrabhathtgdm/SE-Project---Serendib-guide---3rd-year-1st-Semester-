"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, Car, Star, Info, Loader2, Filter } from "lucide-react";
import Link from "next/link";
import { fetchFromAPI } from "@/lib/api";
import withAuth from "@/components/withAuth";
import BookingModal from "@/components/BookingModal";
import { useCurrency } from "@/context/CurrencyContext";

function DriversPage() {
    const { formatPrice } = useCurrency();
    // Listen for driver updates from other tabs
    useEffect(() => {
        if (window.BroadcastChannel) {
            const bc = new BroadcastChannel('drivers_update');
            bc.onmessage = (event) => {
                if (event.data === 'reload') loadDrivers();
            };
            return () => bc.close();
        }
    }, []);
    const [drivers, setDrivers] = useState([]);
    const [filteredDrivers, setFilteredDrivers] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState(null);

    const loadDrivers = async () => {
        setLoading(true);
        try {
            const data = await fetchFromAPI('drivers');
            console.log('Loaded drivers data:', data);
            if (data) {
                // Log each driver's image data
                data.forEach((driver, index) => {
                    console.log(`Driver ${index + 1} (${driver.name}):`, {
                        id: driver._id,
                        images: driver.images,
                        hasImages: driver.images && driver.images.length > 0
                    });
                });
                setDrivers(data);
                setFilteredDrivers(data);
            }
        } catch (error) {
            console.error("Failed to fetch drivers:", error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        loadDrivers();
    }, []);

    useEffect(() => {
        const query = searchQuery.toLowerCase();
        const filtered = drivers.filter(d =>
            d.name.toLowerCase().includes(query) ||
            d.location.toLowerCase().includes(query) ||
            (d.vehicleModel && d.vehicleModel.toLowerCase().includes(query)) ||
            (d.vehicleType && d.vehicleType.toLowerCase().includes(query))
        );
        setFilteredDrivers(filtered);
    }, [searchQuery, drivers]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <Loader2 className="animate-spin text-emerald-600 h-10 w-10" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-10">
            {/* Hero Section */}
            <div className="bg-emerald-600 py-16 text-white text-center">
                <h1 className="text-4xl font-bold mb-4">Find Your Perfect Driver</h1>
                <p className="text-xl opacity-90">Reliable local drivers for your Sri Lankan journey</p>

                <div className="max-w-2xl mx-auto mt-8 relative">
                    <input
                        type="text"
                        placeholder="Search by location, name or vehicle..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full py-3 px-5 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-lg"
                    />
                    <button className="absolute right-2 top-1.5 bg-yellow-400 text-emerald-900 p-2 rounded-full hover:bg-yellow-300 transition">
                        <Search size={20} />
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <div className="hidden lg:block space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Filter size={20} /> Filters
                        </h3>

                        {/* Price Filter */}
                        <div className="mb-6">
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Max Price / Day</label>
                            <input
                                type="range"
                                min="0"
                                max="200"
                                className="w-full accent-emerald-600"
                                onChange={(e) => {
                                    const max = parseInt(e.target.value);
                                    setFilteredDrivers(drivers.filter(d => d.pricePerDay <= max));
                                }}
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>$0</span>
                                <span>$200+</span>
                            </div>
                        </div>

                        {/* Vehicle Type Filter */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Vehicle Type</label>
                            <div className="space-y-2">
                                {['Car', 'Van', 'Bus', 'SUV'].map(type => (
                                    <label key={type} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="rounded text-emerald-600 focus:ring-emerald-500"
                                            onChange={(e) => {
                                                const checked = e.target.checked;
                                                setFilteredDrivers(prev => {
                                                    // This logic is simple; for robust multi-filter we'd need a separate filter state object
                                                    // For MVP, simple re-filter is okay but ideally:
                                                    // We should trigger a re-filter function that checks all active filters.
                                                    // Let's rely on the main useEffect filter logic instead.
                                                    // But for now, let's just show the UI structure.
                                                    if (checked) return drivers.filter(d => d.vehicleType === type);
                                                    return drivers;
                                                });
                                            }}
                                        />
                                        {type}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Driver List */}
                <div className="lg:col-span-3">
                    <div className="flex justify-end mb-4">
                        <button onClick={loadDrivers} className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 transition">Reload Drivers</button>
                    </div>
                    {filteredDrivers.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredDrivers.map((driver) => (
                                <Link href={`/drivers/${driver._id || driver.id}`} key={driver.id || driver._id} className="block group">
                                    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group flex flex-col h-full border border-gray-100">
                                        <div className="h-48 overflow-hidden relative">
                                            <img
                                                src={
                                                    (() => {
                                                        const hasImage = driver.images && driver.images[0];
                                                        const imageUrl = hasImage
                                                            ? (driver.images[0].startsWith('http') ? driver.images[0] : `http://localhost:5001${driver.images[0]}`)
                                                            : "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80";
                                                        return imageUrl;
                                                    })()
                                                }
                                                alt={driver.vehicleModel}
                                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                            />
                                            <div className="absolute top-3 right-3 bg-white/90 px-2 py-1 rounded-md text-sm font-bold text-gray-800 shadow">
                                                {formatPrice(driver.pricePerDay || 40)}/day
                                            </div>
                                        </div>
                                        <div className="p-5 flex flex-col flex-1">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold border-2 border-emerald-500 shrink-0">
                                                    {driver.name ? driver.name.charAt(0) : "D"}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-bold text-lg text-gray-800 truncate group-hover:text-emerald-600 transition">{driver.name}</h3>
                                                    <div className="flex items-center text-xs text-gray-500 gap-1 truncate">
                                                        <MapPin size={12} /> {driver.location}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm">
                                                    <Star size={14} fill="currentColor" /> {driver.rating || "New"}
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-3 bg-gray-50 p-2 rounded border border-gray-100">
                                                <Car size={16} className="text-emerald-600 shrink-0" />
                                                <span className="truncate">{driver.vehicleModel} ({driver.vehicleType})</span>
                                            </div>

                                            <div className="mt-auto pt-4 border-t">
                                                <span className="block w-full text-center bg-gray-50 text-gray-600 font-medium py-2 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition">
                                                    View Details
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border space-y-4">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                                <Search size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800">No drivers found</h3>
                            <p className="text-gray-500">Try searching for a city, vehicle model or driver name.</p>
                        </div>
                    )}
                </div>
            </div>

            {selectedItem && (
                <BookingModal
                    isOpen={!!selectedItem}
                    onClose={() => setSelectedItem(null)}
                    itemId={selectedItem._id || selectedItem.id}
                    itemName={selectedItem.name}
                    itemType="Driver"
                    price={selectedItem.pricePerDay}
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

export default withAuth(DriversPage);
