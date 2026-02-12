"use client";

import { useState } from "react";
import { fetchFromAPI } from "@/lib/api";

export default function HotelForm() {
    const [hotelDetails, setHotelDetails] = useState({
        name: "",
        location: "",
        type: "",
        rooms: 0,
        pricePerNight: 0,
        description: "",
        image: "",
        imageFile: null,
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", hotelDetails.name);
        formData.append("location", hotelDetails.location);
        formData.append("type", hotelDetails.type);
        formData.append("rooms", hotelDetails.rooms);
        formData.append("pricePerNight", hotelDetails.pricePerNight);
        formData.append("description", hotelDetails.description);

        if (hotelDetails.imageFile) {
            formData.append("image", hotelDetails.imageFile);
        }

        try {
            const response = await fetch("/api/hotels", {
                method: "POST",
                body: formData,
            });

            if (response.ok) {
                alert("Hotel details submitted successfully!");
                setHotelDetails({ name: "", location: "", type: "", rooms: 0, pricePerNight: 0, description: "", image: "", imageFile: null });
            } else {
                alert("Failed to submit hotel details. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting hotel details:", error);
            alert("An unexpected error occurred. Please try again later.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <input
                type="text"
                placeholder="Name"
                value={hotelDetails.name}
                onChange={(e) => setHotelDetails({ ...hotelDetails, name: e.target.value })}
            />
            <input
                type="text"
                placeholder="Location"
                value={hotelDetails.location}
                onChange={(e) => setHotelDetails({ ...hotelDetails, location: e.target.value })}
            />
            <input
                type="text"
                placeholder="Type"
                value={hotelDetails.type}
                onChange={(e) => setHotelDetails({ ...hotelDetails, type: e.target.value })}
            />
            <input
                type="number"
                placeholder="Rooms"
                value={hotelDetails.rooms}
                onChange={(e) => setHotelDetails({ ...hotelDetails, rooms: parseInt(e.target.value) })}
            />
            <input
                type="number"
                placeholder="Price Per Night"
                value={hotelDetails.pricePerNight}
                onChange={(e) => setHotelDetails({ ...hotelDetails, pricePerNight: parseFloat(e.target.value) })}
            />
            <textarea
                placeholder="Description"
                value={hotelDetails.description}
                onChange={(e) => setHotelDetails({ ...hotelDetails, description: e.target.value })}
            />
            <input
                type="text"
                placeholder="Image URL"
                value={hotelDetails.image}
                onChange={(e) => setHotelDetails({ ...hotelDetails, image: e.target.value })}
            />
            <input
                type="file"
                accept="image/*"
                onChange={(e) => setHotelDetails({ ...hotelDetails, imageFile: e.target.files[0] })}
            />
            <button type="submit">Submit</button>
        </form>
    );
}