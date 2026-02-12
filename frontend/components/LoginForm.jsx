"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchFromAPI } from '@/lib/api';
import { useUser } from '@/context/UserContext';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function LoginForm({ targetRole, title, subtitle }) {
    const router = useRouter();
    const { login } = useUser();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const res = await fetchFromAPI('auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
            });

            if (res && res.token) {
                // Enforce Role Check
                if (targetRole && res.role !== targetRole && res.role !== 'admin') {
                    // Admin can bypass, but regular users cannot
                    // We map internal roles to display names for the error
                    const roleMap = {
                        'tourist': 'Tourist',
                        'driver': 'Driver',
                        'hotel_owner': 'Hotel Owner',
                        'guide': 'Guide'
                    };
                    setError(`This account is registered as a ${roleMap[res.role] || res.role}. Please log in via the ${roleMap[res.role] || res.role} portal.`);
                    setIsLoading(false);
                    return;
                }

                localStorage.setItem('token', res.token);

                // Fetch full user data to update context
                // Fetch full user data to update context using the context action
                // This ensures loading state is managed correctly across the app
                const userData = await login();
                if (userData && userData.profilePicture) {
                    localStorage.setItem('profilePicture', userData.profilePicture);
                }

                // Redirect based on role (or strict target if set)
                // Redirect based on role (or strict target if set)
                setTimeout(() => {
                    if (res.role === 'driver') router.push('/dashboard/driver');
                    else if (res.role === 'hotel_owner') router.push('/dashboard/hotel');
                    else if (res.role === 'guide') router.push('/dashboard/guide');
                    else if (res.role === 'admin') router.push('/dashboard/admin');
                    else router.push('/dashboard/tourist');
                }, 100);
            } else {
                setError(res?.message || 'Invalid email or password');
            }
        } catch (err) {
            setError('Something went wrong. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
            <div className="w-full max-w-sm">
                <Link href="/login" className="flex items-center text-sm text-gray-500 hover:text-gray-800 mb-6 transition">
                    <ArrowLeft size={16} className="mr-1" /> Back to Selection
                </Link>

                <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                    <div className="mb-8 text-center">
                        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                        <p className="text-sm text-gray-500 mt-2">{subtitle}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white"
                                required
                                placeholder="name@example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition bg-gray-50 focus:bg-white"
                                required
                                placeholder="••••••••"
                            />
                        </div>

                        {error && (
                            <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm font-medium border border-red-100">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gray-900 text-white py-3.5 rounded-xl font-bold hover:bg-black transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center justify-center"
                        >
                            {isLoading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Don't have an account? <Link href="/signup" className="font-semibold text-emerald-600 hover:text-emerald-700">Sign Up</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
