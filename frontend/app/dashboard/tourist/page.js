"use client";

import { useState, useEffect } from "react";
import { Camera, Image as ImageIcon, MapPin, Calendar, Star, Heart, User, Car, Building, Compass } from "lucide-react";
import { fetchFromAPI } from "@/lib/api";
import withAuth from "@/components/withAuth";
import Link from "next/link";

function TouristDashboard() {
    const [caption, setCaption] = useState("");
    const [location, setLocation] = useState("");
    const [photoFile, setPhotoFile] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [recommended, setRecommended] = useState({ drivers: [], hotels: [], guides: [] });
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadDashboardData() {
            try {
                // Parallel fetch
                const [bookingsData, driversData, hotelsData, guidesData, userData] = await Promise.all([
                    fetchFromAPI('bookings'),
                    fetchFromAPI('drivers'),
                    fetchFromAPI('hotels'),
                    fetchFromAPI('guides'),
                    fetchFromAPI('users/me')
                ]);

                if (bookingsData) setBookings(bookingsData);
                if (userData) setUser(userData);
                setRecommended({
                    drivers: (driversData || []).slice(0, 2),
                    hotels: (hotelsData || []).slice(0, 2),
                    guides: (guidesData || []).slice(0, 2)
                });
            } catch (err) {
                console.error("Failed to load dashboard data:", err);
            } finally {
                setLoading(false);
            }
        }
        loadDashboardData();
    }, []);

    const handlePost = async () => {
        if (!caption || !location) {
            alert("Please provide a caption and location!");
            return;
        }

        try {
            const formData = new FormData();
            formData.append('caption', caption);
            formData.append('location', location);
            if (photoFile) {
                formData.append('image', photoFile);
            }
            // Add user info just in case backend logic needs it, though auth token is primary
            formData.append('user', user?.name || "Traveler");
            formData.append('username', user?.name || "Tourist");

            const token = localStorage.getItem('token');
            // Use hardcoded URL to ensure port 5001 if env var is missing or incorrect
            const res = await fetch('http://localhost:5001/api/posts', {
                method: 'POST',
                headers: {
                    ...(token ? { Authorization: `Bearer ${token}` } : {})
                },
                body: formData
            });

            const response = await res.json();

            if (res.ok) {
                alert('Photo posted to travel feed successfully!');
                setCaption("");
                setLocation("");
                setPhotoFile(null);
            } else {
                alert(response.message || "Failed to create a new post.");
            }
        } catch (error) {
            console.error("Error creating post:", error);
            alert("An error occurred while creating the post.");
        }
    };

    const simulatePostPhoto = () => {
        alert("Please select a photo from your device using the input below.");
    };

    const getImageUrl = (path) => {
        if (!path) return "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500";
        if (path.startsWith("http")) return path;
        if (path.startsWith("/")) return `http://localhost:5001${path}`;
        return `http://localhost:5001/${path}`;
    };

    if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div></div>;

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6 pb-20">
            <div className="max-w-6xl mx-auto">
                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name || 'Traveler'}!</h1>
                    <p className="text-gray-500">Plan your next adventure and keep track of your journey.</p>
                </header>

                {/* Interest Prompt */}
                {user && (!user.interests || user.interests.length === 0) && (
                    <div className="mb-8 p-6 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="bg-white/20 p-3 rounded-full">
                                <Compass size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold">What are your travel interests?</h3>
                                <p className="opacity-90">Set your preferences to get personalized recommendations tailored just for you.</p>
                            </div>
                        </div>
                        <Link href="/categories" className="bg-white text-orange-600 px-8 py-3 rounded-full font-bold hover:bg-orange-50 transition shadow-lg whitespace-nowrap">
                            Select Interests
                        </Link>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left Column: Post and Feed */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Post Box */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-purple-100">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-purple-700">
                                <Camera size={20} />
                                Share a Moment
                            </h2>
                            <div className="flex gap-4">
                                <div className="flex-1 space-y-3">
                                    <textarea
                                        value={caption}
                                        onChange={(e) => setCaption(e.target.value)}
                                        placeholder="Capturing a sunset? Tell us about it..."
                                        className="w-full border-none bg-gray-50 rounded-xl p-4 focus:ring-2 focus:ring-purple-200 resize-none outline-none text-gray-900"
                                        rows={2}
                                    />
                                    <div className="flex flex-col md:flex-row items-center gap-3">
                                        <div className="relative flex-1 w-full">
                                            <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
                                            <input
                                                type="text"
                                                value={location}
                                                onChange={(e) => setLocation(e.target.value)}
                                                placeholder="Where are you?"
                                                className="w-full bg-gray-50 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-purple-200 outline-none text-gray-900"
                                            />
                                        </div>
                                        <div className="relative flex-1 w-full">
                                            <ImageIcon className="absolute left-3 top-2.5 text-gray-400" size={16} />
                                            <div className="w-full bg-gray-50 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-purple-200 outline-none text-gray-900 relative overflow-hidden">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => setPhotoFile(e.target.files[0])}
                                                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                                />
                                                <span className={`block truncate ${photoFile ? 'text-gray-900' : 'text-gray-400'}`}>
                                                    {photoFile ? photoFile.name : "Select Photo"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    {photoFile && (
                                        <div className="w-full h-32 bg-gray-100 rounded-lg overflow-hidden">
                                            <img src={URL.createObjectURL(photoFile)} alt="Preview" className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <div className="flex gap-2">
                                        <button
                                            onClick={handlePost}
                                            className="w-full bg-purple-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-purple-700 transition shadow-md"
                                        >
                                            Post to Feed
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Bookings */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                <Calendar className="text-blue-500" size={20} />
                                My Bookings
                            </h2>
                            {bookings.length > 0 ? (
                                <div className="space-y-4">
                                    {bookings.map(booking => (
                                        <div key={booking._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-3 rounded-lg ${booking.type === 'Hotel' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                                                    {booking.type === 'Hotel' ? <Building size={20} /> : <User size={20} />}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900">{booking.item}</h4>
                                                    <p className="text-xs text-gray-500">{booking.date}</p>
                                                </div>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-gray-400">
                                    <p>No active bookings found.</p>
                                    <Link href="/hotels" className="text-purple-600 font-bold hover:underline mt-2 inline-block">Explore Now</Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Recommendations */}
                    <div className="space-y-8">
                        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-6 rounded-2xl shadow-xl text-white">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Compass className="animate-pulse" size={20} />
                                Discover Nearby
                            </h2>
                            <p className="text-sm opacity-90 mb-6">Based on your interests, we think you&apos;ll love these places!</p>

                            <div className="space-y-4">
                                {/* Sample Guide */}
                                {recommended.guides.map(guide => (
                                    <Link href="/guides" key={guide._id} className="block group">
                                        <div className="flex items-center gap-3 bg-white/10 p-3 rounded-xl hover:bg-white/20 transition">
                                            <img src={getImageUrl(guide.image) || "https://ui-avatars.com/api/?name=Guide"} alt={guide.name} className="w-12 h-12 rounded-full object-cover border-2 border-white/20" />
                                            <div>
                                                <h5 className="font-bold text-sm">{guide.name}</h5>
                                                <div className="flex items-center gap-1 text-[10px] opacity-80">
                                                    <MapPin size={10} /> {guide.location}
                                                </div>
                                            </div>
                                            <Star size={14} className="ml-auto text-yellow-400 fill-yellow-400" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Featured Hotels */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border">
                            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <Building size={18} className="text-blue-500" />
                                Top Rated Hotels
                            </h2>
                            <div className="space-y-4">
                                {recommended.hotels.map(hotel => (
                                    <div key={hotel._id} className="group cursor-pointer">
                                        <div className="relative h-32 w-full rounded-xl overflow-hidden mb-2">
                                            <img src={getImageUrl(hotel.images?.[0])} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                                            <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded-md text-[10px] font-bold text-gray-800">
                                                Rs. 12000/nt
                                            </div>
                                        </div>
                                        <h5 className="font-bold text-sm text-gray-900 group-hover:text-blue-600 transition">{hotel.name}</h5>
                                        <p className="text-[10px] text-gray-500 flex items-center gap-1"><MapPin size={10} /> {hotel.location}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default withAuth(TouristDashboard, ['tourist', 'admin']);
