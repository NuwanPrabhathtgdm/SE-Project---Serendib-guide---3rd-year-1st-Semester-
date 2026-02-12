"use client";

import { useState, useEffect } from "react";
import { Search, MapPin, Star, User, Loader2 } from "lucide-react";
import Link from "next/link";
import { fetchFromAPI } from "@/lib/api";
import withAuth from "@/components/withAuth";
import BookingModal from "@/components/BookingModal";
import { useCurrency } from "@/context/CurrencyContext";

function GuidesPage() {
    const { formatPrice } = useCurrency();
    const [guides, setGuides] = useState([]);
    const [filteredGuides, setFilteredGuides] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const q = params.get("search");
        if (q) setSearchQuery(q);
    }, []);

    useEffect(() => {
        async function loadGuides() {
            try {
                const data = await fetchFromAPI('guides');
                if (data) {
                    setGuides(data);
                    setFilteredGuides(data);
                }
            } catch (error) {
                console.error("Failed to load guides:", error);
            } finally {
                setLoading(false);
            }
        }
        loadGuides();
    }, []);

    useEffect(() => {
        const query = searchQuery.toLowerCase();
        const filtered = guides.filter(g =>
            g.name.toLowerCase().includes(query) ||
            g.location.toLowerCase().includes(query) ||
            (g.languages && g.languages.some(l => l.toLowerCase().includes(query)))
        );
        setFilteredGuides(filtered);
    }, [searchQuery, guides]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="animate-spin text-orange-500 h-10 w-10" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-10">
            {/* Hero Section */}
            <div className="bg-orange-500 py-16 text-white text-center">
                <h1 className="text-4xl font-bold mb-4">Expert Local Guides</h1>
                <p className="text-xl opacity-90">Discover the hidden gems of Sri Lanka with a pro</p>

                <div className="max-w-2xl mx-auto mt-8 relative">
                    <input
                        type="text"
                        placeholder="Search guides by location or language..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full py-3 px-5 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-lg"
                    />
                    <button className="absolute right-2 top-1.5 bg-yellow-400 text-orange-900 p-2 rounded-full hover:bg-yellow-300 transition">
                        <Search size={20} />
                    </button>
                </div>
            </div>

            {/* Guide List */}
            <div className="max-w-7xl mx-auto px-6 mt-10">
                {filteredGuides.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredGuides.map((guide) => (
                            <div key={guide.id || guide._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group flex flex-col">
                                <div className="flex p-5 gap-4">
                                    <img
                                        src={
                                            guide.image
                                                ? (guide.image.startsWith('http') ? guide.image : `http://localhost:5001${guide.image}`)
                                                : `https://ui-avatars.com/api/?name=${guide.name}&background=random`
                                        }
                                        alt={guide.name}
                                        className="w-24 h-24 rounded-full object-cover border-2 border-orange-200"
                                    />
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">{guide.name}</h3>
                                        <div className="flex items-center text-xs text-gray-500 gap-1 mb-2">
                                            <MapPin size={12} /> {guide.location}
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                            {guide.languages && guide.languages.map(lang => (
                                                <span key={lang} className="text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full">{lang}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="px-5 pb-5 pt-0 flex-1 flex flex-col">
                                    {guide.description && (
                                        <p className="text-sm text-gray-600 line-clamp-3 mb-4 italic mt-2 border-t pt-3">
                                            &quot;{guide.description}&quot;
                                        </p>
                                    )}
                                    <div className="mt-auto">
                                        <div className="flex items-center justify-between border-t pt-4">
                                            <div className="flex items-center gap-1 text-yellow-500 font-bold text-sm">
                                                <Star size={14} fill="currentColor" /> {guide.rating || "New"}
                                            </div>
                                            <div className="font-bold text-gray-900">{formatPrice(guide.pricePerDay || 0)}/day</div>
                                        </div>
                                        <button
                                            onClick={() => setSelectedItem(guide)}
                                            className="mt-4 block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 rounded-lg transition shadow-md"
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
                        <h3 className="text-xl font-bold text-gray-800">No guides found</h3>
                        <p className="text-gray-500">Try searching for a city or a language (e.g. English).</p>
                    </div>
                )}
            </div>

            {selectedItem && (
                <BookingModal
                    isOpen={!!selectedItem}
                    onClose={() => setSelectedItem(null)}
                    itemId={selectedItem._id || selectedItem.id}
                    itemName={selectedItem.name}
                    itemType="Guide"
                    price={selectedItem.pricePerDay}
                    image={
                        selectedItem.image
                            ? (selectedItem.image.startsWith('http') ? selectedItem.image : `http://localhost:5001${selectedItem.image}`)
                            : ""
                    }
                />
            )}
        </div>
    );
}

export default withAuth(GuidesPage);
