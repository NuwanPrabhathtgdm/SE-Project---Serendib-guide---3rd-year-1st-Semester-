"use client";

import { useState, useEffect } from "react";
import { Camera, Building, Save, BedDouble, MapPin, CheckCircle, Info, DollarSign } from "lucide-react";
import { fetchFromAPI } from "@/lib/api";
import withAuth from "@/components/withAuth";
import ProviderBookings from "@/components/ProviderBookings";
import { useCurrency } from "@/context/CurrencyContext";

function HotelDashboard() {
    const { formatPrice } = useCurrency();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const [hotelDetails, setHotelDetails] = useState({
        name: "",
        location: "",
        type: "Hotel",
        rooms: 0,
        pricePerNight: 0,
        description: "",
        images: []
    });
    const [imageFile, setImageFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");

    useEffect(() => {
        async function loadProfile() {
            try {
                // Ignore 404 because new users won't have a profile yet
                const data = await fetchFromAPI('hotels/me', { ignoreErrors: [404] });
                if (data) {
                    setHotelDetails({
                        ...data,
                        images: data.images && data.images.length > 0 ? data.images : []
                    });
                    if (data.images && data.images.length > 0) {
                        setPreviewUrl(`http://localhost:5001${data.images[0].startsWith('http') ? '' : ''}${data.images[0]}`);
                        if (!data.images[0].startsWith('http')) {
                            setPreviewUrl(`http://localhost:5001${data.images[0]}`);
                        } else {
                            setPreviewUrl(data.images[0]);
                        }
                    }
                }
            } catch (error) {
                if (error.status !== 404) {
                    console.error("Failed to load hotel profile:", error);
                }
            } finally {
                setLoading(false);
            }
        }
        loadProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setHotelDetails(prev => ({
            ...prev,
            [name]: (name === "pricePerNight" || name === "rooms") ? Number(value) : value
        }));
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setImageFile(files); // Now storing array
            setPreviewUrl(URL.createObjectURL(files[0])); // Preview first one for now
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        setSuccess(false);

        try {
            const formData = new FormData();
            formData.append('name', hotelDetails.name);
            formData.append('location', hotelDetails.location);
            formData.append('type', hotelDetails.type);
            formData.append('rooms', hotelDetails.rooms);
            formData.append('pricePerNight', hotelDetails.pricePerNight);
            formData.append('description', hotelDetails.description);

            if (imageFile && imageFile.length > 0) {
                imageFile.forEach(file => {
                    formData.append('images', file);
                });
            }

            // fetchFromAPI wrapper usually handles JSON. For FormData we need custom handling or bypass header setting
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5001/api/hotels', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            const data = await res.json();

            if (res.ok) {
                setSuccess(true);
                // Reload profile to show new data/images
                const profile = await fetchFromAPI('hotels/me');
                if (profile) {
                    setHotelDetails({ ...profile, images: profile.images || [] });
                    if (profile.images && profile.images.length > 0) {
                        const img = profile.images[0];
                        setPreviewUrl(img.startsWith('http') || img.startsWith('/uploads') ?
                            (img.startsWith('/uploads') ? `http://localhost:5001${img}` : img) :
                            `http://localhost:5001/uploads/${img}`);
                    }
                }
            } else {
                setError(data?.message || "Failed to save hotel profile.");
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
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Hotel Registration</h1>
                    <p className="text-gray-500 mt-1">Manage your hotel details and reach thousands of travelers.</p>
                </header>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-3">
                        <Info size={20} />
                        <p>{error}</p>
                    </div>
                )}

                {success && (
                    <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 text-blue-700 flex items-center gap-3">
                        <CheckCircle size={20} />
                        <p>Hotel profile updated successfully!</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar / Preview */}
                    <div className="md:col-span-1 space-y-4">
                        <div className="bg-white p-6 rounded-xl shadow-sm border text-center">
                            <div className="w-32 h-32 bg-gray-100 rounded-xl mx-auto mb-4 overflow-hidden relative group border-2 border-dashed border-gray-200">
                                {previewUrl ? (
                                    <img src={previewUrl} alt="Hotel Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        <Building size={40} />
                                    </div>
                                )}
                            </div>
                            <h2 className="font-bold text-lg">{hotelDetails.name || "Hotel Name"}</h2>
                            <p className="text-sm text-gray-500">{hotelDetails.type || "Property Type"}</p>
                            <div className="mt-4 pt-4 border-t text-blue-600 font-bold">
                                {formatPrice(hotelDetails.pricePerNight || 0)}/night
                            </div>
                        </div>
                    </div>

                    {/* Main Form Content */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                <Building className="text-blue-600" size={20} />
                                Property Information
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Hotel Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={hotelDetails.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                        placeholder="e.g. Cinnamon Grand"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
                                        <input
                                            type="text"
                                            name="location"
                                            value={hotelDetails.location}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                            placeholder="e.g. Colombo, Kandy"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                <BedDouble className="text-blue-600" size={20} />
                                Room & Pricing
                            </h2>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
                                        <select
                                            name="type"
                                            value={hotelDetails.type}
                                            onChange={handleChange}
                                            className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                        >
                                            <option value="Hotel">Hotel</option>
                                            <option value="Resort">Resort</option>
                                            <option value="Villa">Villa</option>
                                            <option value="Homestay">Homestay</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Available Rooms</label>
                                        <input
                                            type="number"
                                            name="rooms"
                                            value={hotelDetails.rooms}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Price Per Night (LKR)</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-3.5 text-gray-500 text-sm font-bold">Rs.</span>
                                            <input
                                                type="number"
                                                name="pricePerNight"
                                                value={hotelDetails.pricePerNight}
                                                onChange={handleChange}
                                                required
                                                className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Property Photo</label>
                                        <div className="flex gap-3">
                                            <div className="relative flex-1">
                                                <Camera className="absolute left-3 top-3 text-gray-400" size={16} />
                                                <input
                                                    type="file"
                                                    onChange={handleImageChange}
                                                    accept="image/*"
                                                    multiple
                                                    className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Property Description</label>
                                    <textarea
                                        name="description"
                                        rows={4}
                                        value={hotelDetails.description}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none text-gray-900 bg-white"
                                        placeholder="Describe your property to guests..."
                                    ></textarea>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t flex justify-end">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className={`
                                        bg-blue-600 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg transition
                                        ${saving ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700 hover:scale-[1.02] active:scale-[0.98]'}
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
                                            Save Property Details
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

export default withAuth(HotelDashboard, ['hotel_owner', 'admin']);
