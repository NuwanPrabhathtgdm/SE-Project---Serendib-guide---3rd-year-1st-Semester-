"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchFromAPI } from "@/lib/api";
import { MapPin, Star, User, Languages, ArrowLeft, Info } from "lucide-react";
import Link from "next/link";
import Reviews from "@/components/Reviews";
import BookingModal from "@/components/BookingModal";
import { useCurrency } from "@/context/CurrencyContext";

export default function GuideDetailPage() {
    const { formatPrice } = useCurrency();
    const { id } = useParams();
    const [guide, setGuide] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingOpen, setBookingOpen] = useState(false);

    useEffect(() => {
        if (!id) return;
        async function loadGuide() {
            try {
                const guides = await fetchFromAPI('guides');
                const found = guides.find(g => g._id === id || g.id === id);
                setGuide(found);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        loadGuide();
    }, [id]);

    if (loading) return <div className="text-center py-20">Loading...</div>;
    if (!guide) return <div className="text-center py-20">Guide not found.</div>;

    const imageUrl = guide.image
        ? (guide.image.startsWith('http') ? guide.image : `http://localhost:5001${guide.image}`)
        : `https://ui-avatars.com/api/?name=${guide.name}&background=random`;

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="h-64 md:h-96 w-full relative">
                <div className="w-full h-full bg-orange-600 relative overflow-hidden">
                    <img src={imageUrl} alt={guide.name} className="w-full h-full object-cover opacity-50 mix-blend-overlay" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                    <div className="max-w-7xl mx-auto w-full px-6 pb-8 text-white">
                        <Link href="/guides" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition">
                            <ArrowLeft size={20} /> Back to Guides
                        </Link>
                        <div className="flex items-center gap-6">
                            <img src={imageUrl} className="w-24 h-24 rounded-full border-4 border-white shadow-lg object-cover" />
                            <div>
                                <h1 className="text-4xl font-bold mb-1">{guide.name}</h1>
                                <div className="flex items-center gap-4 text-sm font-medium">
                                    <span className="flex items-center gap-1"><MapPin size={16} /> {guide.location}</span>
                                    <span className="flex items-center gap-1 text-yellow-400"><Star size={16} fill="currentColor" /> {guide.rating || "New"}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border p-8">
                        <h2 className="text-2xl font-bold mb-4">About the Guide</h2>
                        {guide.languages && (
                            <div className="flex items-center gap-2 mb-6">
                                <Languages size={20} className="text-orange-500" />
                                <div className="flex flex-wrap gap-2">
                                    {guide.languages.map(lang => (
                                        <span key={lang} className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium border border-orange-100">{lang}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{guide.description || "No description provided."}</p>
                    </div>

                    <div id="reviews">
                        <Reviews itemId={guide._id || guide.id} itemModel="Guide" />
                    </div>
                </div>

                <div className="relative">
                    <div className="sticky top-24 bg-white rounded-xl shadow-xl border p-6">
                        <div className="flex justify-between items-end mb-6 pb-6 border-b">
                            <div>
                                <p className="text-sm text-gray-500">Price per day</p>
                                <p className="text-3xl font-bold text-gray-900">{formatPrice(guide.pricePerDay)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-yellow-600 font-bold flex items-center gap-1 justify-end">
                                    <Star size={12} fill="currentColor" /> {guide.rating}
                                </p>
                                <p className="text-xs text-gray-400">Rating</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setBookingOpen(true)}
                            className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-700 transition shadow-lg hover:shadow-orange-200 transform hover:-translate-y-1"
                        >
                            Book Guide
                        </button>

                        <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                            <Info size={12} /> Expert verified
                        </p>
                    </div>
                </div>
            </div>

            <BookingModal
                isOpen={bookingOpen}
                onClose={() => setBookingOpen(false)}
                itemId={guide._id || guide.id}
                itemName={guide.name}
                itemType="Guide"
                price={guide.pricePerDay}
                image={imageUrl}
            />
        </div>
    );
}
