"use client";

import { useState } from "react";
import { fetchFromAPI } from "@/lib/api";

export default function DriverForm() {
    const [vehicleDetails, setVehicleDetails] = useState({
        model: "",
        plateNumber: "",
        seats: 0,
        description: "",
        price: 0,
        image: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetchFromAPI("drivers", {
                method: "POST",
                body: JSON.stringify({
                    name: vehicleDetails.model, // Assuming model is the name
                    location: "Unknown", // Replace with actual location input if available
                    vehicleType: "Car", // Replace with actual vehicle type input if available
                    vehicleModel: vehicleDetails.model,
                    licensePlate: vehicleDetails.plateNumber,
                    description: vehicleDetails.description,
                    pricePerDay: vehicleDetails.price,
                    images: [vehicleDetails.image],
                }),
            });
            if (response) {
                alert("Vehicle details submitted successfully!");
                setVehicleDetails({ model: "", plateNumber: "", seats: 0, description: "", price: 0, image: "" });
            } else {
                alert("Failed to submit vehicle details. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting vehicle details:", error);
            alert("An unexpected error occurred. Please try again later.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <input
                type="text"
                placeholder="Model"
                value={vehicleDetails.model}
                onChange={(e) => setVehicleDetails({ ...vehicleDetails, model: e.target.value })}
            />
            <input
                type="text"
                placeholder="Plate Number"
                value={vehicleDetails.plateNumber}
                onChange={(e) => setVehicleDetails({ ...vehicleDetails, plateNumber: e.target.value })}
            />
            <input
                type="number"
                placeholder="Seats"
                value={vehicleDetails.seats}
                onChange={(e) => setVehicleDetails({ ...vehicleDetails, seats: parseInt(e.target.value) })}
            />
            <textarea
                placeholder="Description"
                value={vehicleDetails.description}
                onChange={(e) => setVehicleDetails({ ...vehicleDetails, description: e.target.value })}
            />
            <input
                type="number"
                placeholder="Price"
                value={vehicleDetails.price}
                onChange={(e) => setVehicleDetails({ ...vehicleDetails, price: parseFloat(e.target.value) })}
            />
            <input
                type="text"
                placeholder="Image URL"
                value={vehicleDetails.image}
                onChange={(e) => setVehicleDetails({ ...vehicleDetails, image: e.target.value })}
            />
            <button type="submit">Submit</button>
        </form>
    );
}