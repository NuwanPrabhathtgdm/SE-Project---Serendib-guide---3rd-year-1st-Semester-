"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchFromAPI } from '@/lib/api';

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'tourist' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    console.log('Submitting form data:', formData); // Debugging formData

    const res = await fetchFromAPI('auth/register', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    setLoading(false);

    if (!res || !res.token) {
      console.error('Registration error details:', res);
      // Show the specific error message from the server (e.g., "Database not connected")
      setError(res?.message || 'Registration failed. Please check your connection.');

      // If the error message mentions "errors", it might be a raw validation string.
      // Let's rely on api.js parsing which usually returns a single string message.
      if (res?.message) {
        setError(res.message);
      }
      return;
    }

    localStorage.setItem('token', res.token);
    localStorage.setItem('token', res.token);
    if (formData.role === 'driver') router.push('/dashboard/driver');
    else if (formData.role === 'hotel_owner') router.push('/dashboard/hotel');
    else if (formData.role === 'guide') router.push('/dashboard/guide');
    else router.push('/dashboard/tourist');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Sign Up</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
        <div className="mb-4">
          <label className="block text-gray-700">Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded text-gray-900 bg-white"
            value={formData.name}
            onChange={(e) => {
              console.log('Name input:', e.target.value); // Debugging input
              setFormData({ ...formData, name: e.target.value });
            }}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded text-gray-900 bg-white"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Password</label>
          <input
            type="password"
            className="w-full px-3 py-2 border rounded text-gray-900 bg-white"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Role</label>
          <select
            className="w-full px-3 py-2 border rounded text-gray-900 bg-white"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          >
            <option value="tourist">Tourist</option>
            <option value="driver">Driver</option>
            <option value="hotel_owner">Hotel Owner</option>
            <option value="guide">Guide</option>
          </select>
        </div>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 disabled:bg-green-300"
        >
          {loading ? 'Creating Account...' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
}