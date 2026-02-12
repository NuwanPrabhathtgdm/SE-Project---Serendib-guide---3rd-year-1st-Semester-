"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import withAuth from "@/components/withAuth";
import { User, Car, Building, Compass, Sparkles, ArrowRight, MapPin } from "lucide-react";
import { fetchFromAPI } from "@/lib/api";
import { useUser } from '@/context/UserContext';

function DashboardHub() {
    const { user, setUser } = useUser();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            try {
                const data = await fetchFromAPI('users/me');
                if (data) setUser(data);
            } catch (err) {
                console.error("Failed to load user:", err);
            } finally {
                setLoading(false);
            }
        }
        loadUser();
    }, [setUser]);

    useEffect(() => {
        async function refreshProfilePicture() {
            try {
                const data = await fetchFromAPI('users/me');
                if (data && data.profilePicture) {
                    setUser((prev) => ({ ...prev, profilePicture: data.profilePicture }));
                }
            } catch (err) {
                console.error("Failed to refresh profile picture:", err);
            }
        }

        const interval = setInterval(refreshProfilePicture, 60000); // Refresh every 60 seconds
        return () => clearInterval(interval);
    }, [setUser]);

    const profilePicture = user?.profilePicture || localStorage.getItem('profilePicture');

    const choices = [
        {
            id: 'tourist',
            title: 'Traveler Dashboard',
            description: 'manage your bookings, trip plans and travel feed.',
            icon: <Compass size={40} className="text-purple-600" />,
            color: 'from-purple-500 to-indigo-600',
            bg: 'bg-purple-50',
            border: 'border-purple-100',
            link: '/dashboard/tourist'
        },
        {
            id: 'driver',
            title: 'Driver Panel',
            description: 'Register your vehicle and manage your trip bookings.',
            icon: <Car size={40} className="text-emerald-600" />,
            color: 'from-emerald-500 to-teal-600',
            bg: 'bg-emerald-50',
            border: 'border-emerald-100',
            link: '/dashboard/driver'
        },
        {
            id: 'hotel',
            title: 'Hotel Manager',
            description: 'List your property and manage room availability.',
            icon: <Building size={40} className="text-blue-600" />,
            color: 'from-blue-500 to-cyan-600',
            bg: 'bg-blue-50',
            border: 'border-blue-100',
            link: '/dashboard/hotel'
        },
        {
            id: 'guide',
            title: 'Guide Panel',
            description: 'Create your expert profile and connect with tourists.',
            icon: <Sparkles size={40} className="text-orange-600" />,
            color: 'from-orange-500 to-amber-600',
            bg: 'bg-orange-50',
            border: 'border-orange-100',
            link: '/dashboard/guide'
        }
    ];

    if (loading) return <div className="flex items-center justify-center min-h-screen bg-white"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div></div>;
    if (!user) {
        console.error('User context is undefined. Ensure UserProvider is wrapping the component tree.');
        return <div className="flex items-center justify-center min-h-screen bg-white">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-white py-12 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm font-bold mb-6">
                        <MapPin size={16} /> Welcome to Sri Lanka
                    </div>
                    <h1 className="text-5xl font-black text-gray-900 mb-4">
                        Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">{user?.name || 'Traveler'}!</span>
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Which dashboard would you like to access today? Choose your role to get started.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {choices.map((choice) => (
                        <Link href={choice.link} key={choice.id} className="group">
                            <div className={`h-full p-8 rounded-[32px] border-2 ${choice.border} ${choice.bg} hover:border-transparent hover:shadow-2xl transition-all duration-500 relative flex flex-col items-center text-center overflow-hidden`}>
                                {/* Abstract BG Shape */}
                                <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${choice.color} opacity-10 group-hover:scale-150 transition-transform duration-700`}></div>

                                <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {choice.icon}
                                </div>
                                <h3 className="text-2xl font-black text-gray-900 mb-3">{choice.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-1">
                                    {choice.description}
                                </p>
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-white text-gray-900 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300 shadow-md`}>
                                    <ArrowRight size={20} />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-20 p-8 rounded-[40px] bg-gray-900 text-white flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                            <Sparkles className="text-amber-400" size={32} />
                        </div>
                        <div>
                            <h4 className="text-2xl font-bold">Personalize your journey</h4>
                            <p className="opacity-70">Update your travel interests for better recommendations.</p>
                        </div>
                    </div>
                    <Link href="/categories" className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-full font-black transition-transform hover:scale-105 active:scale-95 shadow-[0_10px_30px_-10px_rgba(245,158,11,0.5)]">
                        Update Interests
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default withAuth(DashboardHub);
