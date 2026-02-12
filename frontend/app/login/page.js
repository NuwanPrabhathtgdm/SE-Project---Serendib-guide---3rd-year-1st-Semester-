"use client";

import Link from "next/link";
import { User, Car, Building, Map } from "lucide-react";

export default function LoginPage() {
    const categories = [
        { name: "Tourist", icon: User, href: "/login/tourist", color: "bg-blue-100 text-blue-600", desc: "Plan your trip" },
        { name: "Driver", icon: Car, href: "/login/driver", color: "bg-emerald-100 text-emerald-600", desc: "For transport providers" },
        { name: "Hotel", icon: Building, href: "/login/hotel", color: "bg-purple-100 text-purple-600", desc: "For detailed stays" },
        { name: "Guide", icon: Map, href: "/login/guide", color: "bg-orange-100 text-orange-600", desc: "For local experts" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-black text-gray-900 mb-4">Welcome to Serendib Guide</h1>
                    <p className="text-xl text-gray-500">Please select your account type to continue</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat) => (
                        <Link
                            key={cat.name}
                            href={cat.href}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-gray-200 transition group text-center flex flex-col items-center"
                        >
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 text-3xl ${cat.color} group-hover:scale-110 transition`}>
                                <cat.icon size={36} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.name}</h3>
                            <p className="text-sm text-gray-500">{cat.desc}</p>
                            <div className="mt-6 w-full py-2 rounded-lg bg-gray-50 text-gray-600 font-semibold text-sm group-hover:bg-gray-900 group-hover:text-white transition">
                                Login
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="text-gray-500">New to Serendib Guide? <Link href="/signup" className="text-emerald-600 font-bold hover:underline">Create an account</Link></p>
                </div>
            </div>
        </div>
    );
}
