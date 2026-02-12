// app/login/page.jsx
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchFromAPI } from '@/lib/api';
import { UserProvider, useUser } from '@/context/UserContext';

function LoginPage() {
  const router = useRouter();
  const { setUser } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  console.log('Rendering LoginPage. Is UserProvider active? setUser:', setUser); // Debugging log

  if (!setUser) {
    console.error('useUser is undefined. This indicates that the UserProvider is missing.');
    return <div className="min-h-screen flex items-center justify-center">Error: Missing UserProvider</div>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const res = await fetchFromAPI('auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    setIsLoading(false);

    if (res && res.token) {
      localStorage.setItem('token', res.token);
      const userData = await fetchFromAPI('users/me'); // Fetch user data after login
      if (userData) {
        setUser(userData); // Update global user state
        if (userData.profilePicture) {
          localStorage.setItem('profilePicture', userData.profilePicture);
        }
      }
      if (res.role === 'driver') {
        router.push('/dashboard/driver');
      } else if (res.role === 'hotel_owner') {
        router.push('/dashboard/hotel');
      } else if (res.role === 'guide') {
        router.push('/dashboard/guide');
      } else {
        router.push('/dashboard/tourist');
      }
    } else {
      console.error('Login error details:', res);
      setError(res?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded text-gray-900 bg-white"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded text-gray-900 bg-white"
            required
          />
        </div>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-all duration-200"
        >
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;