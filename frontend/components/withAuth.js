"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from '@/context/UserContext';

export default function withAuth(Component, allowedRoles = []) {
    return function ProtectedRoute(props) {
        const router = useRouter();
        const { user, loading } = useUser();
        const [isVerified, setIsVerified] = useState(false);

        useEffect(() => {
            const token = localStorage.getItem('token');

            if (!token) {
                router.push('/login');
                return;
            }

            // If allowedRoles is provided, we must check the user's role
            // We rely on the 'user' object from context being populated.
            // If user is null but token exists, we might be in 'loading' state of context.
            // However, for this simple HOC, let's assume if user is loaded we check.

            if (loading) return; // Wait for user context to load

            if (user) {
                if (allowedRoles.length > 0 && !allowedRoles.includes(user.role) && user.role !== 'admin') {
                    // Redirect to their appropriate dashboard if they are in the wrong place
                    if (user.role === 'driver') router.push('/dashboard/driver');
                    else if (user.role === 'hotel_owner') router.push('/dashboard/hotel');
                    else if (user.role === 'guide') router.push('/dashboard/guide');
                    else if (user.role === 'admin') router.push('/dashboard/admin');
                    else router.push('/dashboard/tourist');
                } else {
                    setIsVerified(true);
                }
            } else {
                // If not loading and no user, but token exists, verify anyway (or handle strictly)
                setIsVerified(true);
            }

        }, [router, user, loading]);

        if (loading) {
            return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div></div>;
        }

        if (!isVerified) {
            return null; // Or a loading spinner
        }

        return <Component {...props} />;
    };
}
