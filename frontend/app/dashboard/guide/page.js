"use client";

import { useState, useEffect } from "react";
import { Camera, User, Save, MapPin, CheckCircle, Info, DollarSign, Languages } from "lucide-react";
import { fetchFromAPI } from "@/lib/api";
import withAuth from "@/components/withAuth";
import ProviderBookings from "@/components/ProviderBookings";
import { useCurrency } from "@/context/CurrencyContext";

function GuideDashboard() {
    const { formatPrice } = useCurrency();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const [guideDetails, setGuideDetails] = useState({
        name: "",
        location: "",
        languages: [],
        pricePerDay: 0,
        description: "",
        image: ""
    });
    const [imageFile, setImageFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");

    const [langInput, setLangInput] = useState("");

    useEffect(() => {
        async function loadProfile() {
            try {
                // Ignore 404 because new users won't have a profile yet
                const data = await fetchFromAPI('guides/me', { ignoreErrors: [404] });
                if (data) {
                    setGuideDetails({
                        ...data,
                        languages: Array.isArray(data.languages) ? data.languages : []
                    });
                    if (data.image) {
                        setPreviewUrl(`http://localhost:5001${data.image.startsWith('http') ? '' : ''}${data.image}`);
                        if (!data.image.startsWith('http')) {
                            setPreviewUrl(`http://localhost:5001${data.image}`);
                        } else {
                            setPreviewUrl(data.image);
                        }
                    }
                }
            } catch (error) {
                if (error.status !== 404) {
                    console.error("Failed to load guide profile:", error);
                }
            } finally {
                setLoading(false);
            }
        }
        loadProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setGuideDetails(prev => ({
            ...prev,
            [name]: name === "pricePerDay" ? Number(value) : value
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleAddLang = () => {
        if (langInput.trim() && !guideDetails.languages.includes(langInput.trim())) {
            setGuideDetails(prev => ({
                ...prev,
                languages: [...prev.languages, langInput.trim()]
            }));
            setLangInput("");
        }
    };

    const removeLang = (lang) => {
        setGuideDetails(prev => ({
            ...prev,
            languages: prev.languages.filter(l => l !== lang)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        setSuccess(false);

        try {
            const formData = new FormData();
            formData.append('name', guideDetails.name);
            formData.append('location', guideDetails.location);
            formData.append('pricePerDay', guideDetails.pricePerDay);
            formData.append('description', guideDetails.description);
            // Append languages as comma separated string or multiple fields
            formData.append('languages', guideDetails.languages.join(','));

            if (imageFile) {
                formData.append('image', imageFile);
            }

            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5001/api/guides', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            const data = await res.json();

            if (res.ok) {
                setSuccess(true);
                // Reload profile to show new data/image
                const profile = await fetchFromAPI('guides/me');
                if (profile) {
                    setGuideDetails({
                        ...profile,
                        languages: Array.isArray(profile.languages) ? profile.languages : []
                    });
                    if (profile.image) {
                        const img = profile.image;
                        setPreviewUrl(img.startsWith('http') || img.startsWith('/uploads') ?
                            (img.startsWith('/uploads') ? `http://localhost:5001${img}` : img) :
                            `http://localhost:5001/uploads/${img}`);
                    }
                }
            } else {
                setError(data?.message || "Failed to save guide profile.");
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
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Guide Registration</h1>
                    <p className="text-gray-500 mt-1">Stand out to travelers by sharing your expertise and languages.</p>
                </header>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center gap-3">
                        <Info size={20} />
                        <p>{error}</p>
                    </div>
                )}

                {success && (
                    <div className="mb-6 p-4 bg-orange-50 border-l-4 border-orange-500 text-orange-700 flex items-center gap-3">
                        <CheckCircle size={20} />
                        <p>Guide profile updated successfully!</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar / Preview */}
                    <div className="md:col-span-1 space-y-4">
                        <div className="bg-white p-6 rounded-xl shadow-sm border text-center">
                            <div className="w-32 h-32 bg-gray-100 rounded-full mx-auto mb-4 overflow-hidden relative group border-2 border-dashed border-gray-200">
                                {previewUrl ? (
                                    <img src={previewUrl} alt="Guide Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        <User size={40} />
                                    </div>
                                )}
                            </div>
                            <h2 className="font-bold text-lg">{guideDetails.name || "Your Name"}</h2>
                            <p className="text-sm text-gray-500">{guideDetails.location || "Your Base City"}</p>
                            <div className="mt-4 pt-4 border-t text-orange-600 font-bold">
                                {formatPrice(guideDetails.pricePerDay || 0)}/day
                            </div>
                        </div>
                    </div>

                    {/* Main Form Content */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                <User className="text-orange-600" size={20} />
                                Personal Information
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={guideDetails.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                        placeholder="e.g. Asela Gunawardena"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Location / Base City</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
                                        <input
                                            type="text"
                                            name="location"
                                            value={guideDetails.location}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                            placeholder="e.g. Kandy, Ella"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
                                <Languages className="text-orange-600" size={20} />
                                Languages & Expertise
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Languages Spoken</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={langInput}
                                            onChange={(e) => setLangInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddLang())}
                                            className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 outline-none transition text-gray-900 bg-white"
                                            placeholder="Add language (e.g. English)"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAddLang}
                                            className="bg-gray-100 px-4 rounded-lg font-medium hover:bg-gray-200 transition"
                                        >
                                            Add
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        {guideDetails.languages.map(lang => (
                                            <span key={lang} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                                                {lang}
                                                <button type="button" onClick={() => removeLang(lang)} className="hover:text-red-600">&times;</button>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Price Per Day (LKR)</label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-3.5 text-gray-500 text-sm font-bold">Rs.</span>
                                            <input
                                                type="number"
                                                name="pricePerDay"
                                                value={guideDetails.pricePerDay}
                                                onChange={handleChange}
                                                required
                                                className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Profile Photo</label>
                                        <div className="flex gap-3">
                                            <div className="relative flex-1">
                                                <Camera className="absolute left-3 top-3 text-gray-400" size={16} />
                                                <input
                                                    type="file"
                                                    onChange={handleImageChange}
                                                    accept="image/*"
                                                    className="w-full border rounded-lg pl-10 pr-3 py-2.5 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition text-gray-900 bg-white"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">About You / Bio</label>
                                    <textarea
                                        name="description"
                                        rows={4}
                                        value={guideDetails.description}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition resize-none text-gray-900 bg-white"
                                        placeholder="Tell travelers about your tours and experience..."
                                    ></textarea>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t flex justify-end">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className={`
                                        bg-orange-600 text-white px-8 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg transition
                                        ${saving ? 'opacity-70 cursor-not-allowed' : 'hover:bg-orange-700 hover:scale-[1.02] active:scale-[0.98]'}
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
                                            Save Guide Profile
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

export default withAuth(GuideDashboard, ['guide', 'admin']);
