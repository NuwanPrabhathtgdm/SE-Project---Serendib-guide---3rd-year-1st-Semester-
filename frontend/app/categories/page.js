"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchFromAPI } from "@/lib/api";
import withAuth from "@/components/withAuth";
import { Compass, Palmtree, Mountain, Camera, Coffee, Car, Ship, Map, CheckCircle, ArrowRight } from "lucide-react";

function CategoriesPage() {
    const router = useRouter();
    const [selected, setSelected] = useState([]);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);

    const categories = [
        { id: 'adventure', name: 'Adventure', icon: <Mountain size={24} />, description: 'Hiking, climbing, and thrills' },
        { id: 'beach', name: 'Beach & Sea', icon: <Palmtree size={24} />, description: 'Sun, sand, and surfing' },
        { id: 'culture', name: 'Culture', icon: <Compass size={24} />, description: 'Temples, history, and traditions' },
        { id: 'wildlife', name: 'Wildlife', icon: <Camera size={24} />, description: 'Safaris and nature' },
        { id: 'food', name: 'Food & Cuisine', icon: <Coffee size={24} />, description: 'Spices, tea, and local eats' },
        { id: 'roadtrips', name: 'Road Trips', icon: <Car size={24} />, description: 'Scenic drives and exploration' },
        { id: 'wellness', name: 'Wellness', icon: <Ship size={24} />, description: 'Yoga, ayurveda, and spas' },
        { id: 'urban', name: 'Urban Life', icon: <Map size={24} />, description: 'City tours and shopping' },
    ];

    useEffect(() => {
        async function loadUser() {
            try {
                const data = await fetchFromAPI('users/me');
                if (data && data.interests) {
                    setSelected(data.interests);
                }
            } catch (err) {
                console.error("Failed to load interests:", err);
            } finally {
                setLoading(false);
            }
        }
        loadUser();
    }, []);

    const toggleCategory = (id) => {
        if (selected.includes(id)) {
            setSelected(selected.filter(item => item !== id));
        } else {
            setSelected([...selected, id]);
        }
    };

    const handleSave = async () => {
        if (selected.length === 0) {
            alert("Please select at least one category!");
            return;
        }

        setSaving(true);
        try {
            const res = await fetchFromAPI('users/interests', {
                method: 'PUT',
                body: JSON.stringify({ interests: selected })
            });
            if (res) {
                router.push('/dashboard');
            }
        } catch (err) {
            console.error("Failed to save interests:", err);
            alert("Failed to save interests. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div></div>;

    return (
        <div className="min-h-screen bg-gray-50 py-20 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <header className="mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">What interests you?</h1>
                    <p className="text-xl text-gray-600">Select the categories you love to get personalized recommendations.</p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            onClick={() => toggleCategory(cat.id)}
                            className={`
                                cursor-pointer p-6 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center text-center group
                                ${selected.includes(cat.id)
                                    ? 'border-amber-500 bg-amber-50 shadow-md scale-[1.02]'
                                    : 'border-transparent bg-white hover:border-amber-200 hover:shadow-sm'}
                            `}
                        >
                            <div className={`
                                w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors
                                ${selected.includes(cat.id) ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-amber-100 group-hover:text-amber-600'}
                            `}>
                                {cat.icon}
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">{cat.name}</h3>
                            <p className="text-xs text-gray-500">{cat.description}</p>

                            {selected.includes(cat.id) && (
                                <div className="absolute top-2 right-2 text-amber-500">
                                    <CheckCircle size={20} fill="currentColor" className="text-amber-500 bg-white rounded-full" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <button
                        onClick={handleSave}
                        disabled={saving || selected.length === 0}
                        className={`
                            px-12 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition shadow-xl
                            ${selected.length > 0
                                ? 'bg-amber-500 text-white hover:bg-amber-600 hover:scale-105 active:scale-95'
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                        `}
                    >
                        {saving ? "Saving..." : "Continue to Dashboard"}
                        {!saving && <ArrowRight size={20} />}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default withAuth(CategoriesPage);
