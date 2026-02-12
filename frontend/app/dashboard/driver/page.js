"use client";

import { useState, useEffect } from "react";
import { Camera, Car, User, Save, DollarSign, MapPin, CheckCircle, Info } from "lucide-react";
import Link from "next/link";
import withAuth from "@/components/withAuth";
import { fetchFromAPI } from "@/lib/api";
import ProviderBookings from "@/components/ProviderBookings";
import { useCurrency } from "@/context/CurrencyContext";

function DriverDashboard() {
    const { formatPrice } = useCurrency();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const [vehicleDetails, setVehicleDetails] = useState({
        name: "", // Driver name
        location: "",
        vehicleType: "Car", // Default
        vehicleModel: "",
        licensePlate: "",
        pricePerDay: 0,
        description: "",
        images: [""] // Currently supporting one primary image
    });
    const [imageFile, setImageFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");

    useEffect(() => {
        async function loadProfile() {
            try {
                // Ignore 404 because new users won't have a profile yet
                const data = await fetchFromAPI('drivers/me', { ignoreErrors: [404] });
                if (data) {
                    // ... existing logic ...
                    console.log('Loaded driver profile:', data);
                    setVehicleDetails({
                        ...data,
                        images: data.images && data.images.length > 0 ? data.images : [""]
                    });
                    if (data.images && data.images.length > 0) {
                        const imagePath = data.images[0];
                        if (imagePath.startsWith('http')) {
                            setPreviewUrl(imagePath);
                        } else if (imagePath.startsWith('/uploads')) {
                            setPreviewUrl(`http://localhost:5001${imagePath}`);
                        } else {
                            setPreviewUrl(`http://localhost:5001/uploads/${imagePath}`);
                        }
                    }
                }
            } catch (error) {
                // If 404, it just means no profile exists yet, which is fine for a new user
                if (error.status !== 404) {
                    console.error("Failed to load profile:", error);
                }
            } finally {
                setLoading(false);
            }
        }
        loadProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setVehicleDetails(prev => ({
            ...prev,
            [name]: name === "pricePerDay" ? parseFloat(value) : value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        setSuccess(false);

        try {
            const formData = new FormData();
            formData.append('name', vehicleDetails.name);
            formData.append('location', vehicleDetails.location);
            formData.append('vehicleType', vehicleDetails.vehicleType);
            formData.append('vehicleModel', vehicleDetails.vehicleModel);
            formData.append('licensePlate', vehicleDetails.licensePlate);
            formData.append('pricePerDay', vehicleDetails.pricePerDay);
            formData.append('description', vehicleDetails.description);

            if (imageFile) {
                formData.append('image', imageFile);
            }

            const token = localStorage.getItem('token');
            if (!token) {
                window.location.href = '/login';
                return;
            }
            const res = await fetch('http://localhost:5001/api/drivers', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formData
            });

            const data = await res.json();

            if (res.ok) {
                console.log('Driver profile saved successfully:', data);
                setSuccess(true);
                // Reload profile to get the actual image path from backend
                const profile = await fetchFromAPI('drivers/me');
                console.log('Reloaded profile after save:', profile);
                if (profile && profile.images && profile.images.length > 0) {
                    const imagePath = profile.images[0];
                    console.log('Updated image path:', imagePath);

                    // Handle different image URL formats
                    if (imagePath.startsWith('http')) {
                        setPreviewUrl(imagePath);
                    } else if (imagePath.startsWith('/uploads')) {
                        setPreviewUrl(`http://localhost:5001${imagePath}`);
                    } else {
                        setPreviewUrl(`http://localhost:5001/uploads/${imagePath}`);
                    }

                    setVehicleDetails({ ...profile, images: profile.images });
                }
                // If the drivers page is open in another tab, reload it
                if (window.BroadcastChannel) {
                    const bc = new BroadcastChannel('drivers_update');
                    bc.postMessage('reload');
                    bc.close();
                }
            } else {
                console.error('Failed to save driver profile:', data);
                setError(data?.message || "Failed to save profile.");
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Driver Registration</h1>
                    <p className="text-gray-500 mt-1">Manage your vehicle and profile details for potential travelers.</p>
                </header>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-3">
                        <Info size={20} />
                        <p>{error}</p>
                    </div>
                )}

                {success && (
                    <div className="mb-6 p-4 bg-emerald-50 border-l-4 border-emerald-500 text-emerald-700 flex items-center gap-3">
                        <CheckCircle size={20} />
                        <p>Profile updated successfully!</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar / Preview */}
                    <div className="md:col-span-1 space-y-4">
                        <div className="bg-white p-6 rounded-xl shadow-sm border text-center">
                            <div className="w-32 h-32 bg-gray-100 rounded-xl mx-auto mb-4 overflow-hidden relative group border-2 border-dashed border-gray-200">
                                {previewUrl ? (
                                    <img
                                        src={
                                            previewUrl.startsWith('/uploads')
                                                ? `http://localhost:5001${previewUrl}`
                                                : previewUrl
                                        }
                                        alt="Vehicle Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        <Car size={40} />
                                    </div>
                                )}
                            </div>
                            <h2 className="font-bold text-lg">{vehicleDetails.name || "Driver Name"}</h2>
                            <p className="text-sm text-gray-500">{vehicleDetails.vehicleModel || "Vehicle Model"}</p>
                            <div className="mt-4 pt-4 border-t text-emerald-600 font-bold">
                                {formatPrice(vehicleDetails.pricePerDay || 0)}/day
                            </div>
                        </div>

                        <div className="bg-emerald-600 p-6 rounded-xl shadow-lg text-white">
                            <h3 className="font-bold mb-2 flex items-center gap-2">
                                <Info size={18} />
                                Pro Tip
                            </h3>
                            <p className="text-sm opacity-90 leading-relaxed">
                                Profiles with clear vehicle photos and competitive daily rates get 3x more bookings!
                            </p>
                        </div>
                    </div>

                    {/* Main Form Content */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Basic Information */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                <User className="text-emerald-600" size={20} />
                                Personal Information
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={vehicleDetails.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                        placeholder="e.g. John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Location / Base City</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
                                        <input
                                            type="text"
                                            name="location"
                                            value={vehicleDetails.location}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                            placeholder="e.g. Colombo, Kandy"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Vehicle Configuration */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                <Car className="text-emerald-600" size={20} />
                                Vehicle & Pricing
                            </h2>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Model</label>
                                        <input
                                            type="text"
                                            name="vehicleModel"
                                            value={vehicleDetails.vehicleModel}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                            placeholder="e.g. Toyota Prius"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">License Plate</label>
                                        <input
                                            type="text"
                                            name="licensePlate"
                                            value={vehicleDetails.licensePlate}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                            placeholder="e.g. CAB-1234"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
                                        <select
                                            name="vehicleType"
                                            value={vehicleDetails.vehicleType}
                                            onChange={handleChange}
                                            className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                        >
                                            <option value="Car">Car</option>
                                            <option value="SUV">SUV</option>
                                            <option value="Van">Van</option>
                                            <option value="Tuk Tuk">Tuk Tuk</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Price per Day (LKR)</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-3.5 text-gray-500 text-sm font-bold">Rs.</span>
                                            <input
                                                type="number"
                                                name="pricePerDay"
                                                value={vehicleDetails.pricePerDay}
                                                onChange={handleChange}
                                                required
                                                className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Photo</label>
                                    <div className="flex gap-4 items-center">
                                        <div className="relative flex-1">
                                            <Camera className="absolute left-3 top-3 text-gray-400" size={16} />
                                            <input
                                                type="file"
                                                onChange={handleImageChange}
                                                accept="image/*"
                                                className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                            />
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-gray-400 mt-1">Upload a clear photo of your vehicle.</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description / Bio</label>
                                    <textarea
                                        name="description"
                                        rows={4}
                                        value={vehicleDetails.description}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition resize-none text-gray-900 bg-white"
                                        placeholder="Tell travelers about yourself and your vehicle..."
                                    ></textarea>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t flex justify-end">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className={`
                                        bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg transition
                                        ${saving ? 'opacity-70 cursor-not-allowed' : 'hover:bg-emerald-700 hover:scale-[1.02] active:scale-[0.98]'}
                                    `}
                                >
                                    {saving ? (
                                        <>
                                            <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={20} />
                                            Register / Update Profile
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>

                <div className="mt-12">
                    <ProviderBookings />
                </div>
            </div>
        </div>
    );
}

export default withAuth(DriverDashboard);
