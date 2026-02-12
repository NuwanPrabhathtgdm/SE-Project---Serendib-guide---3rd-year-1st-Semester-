"use client";

import { useState } from 'react';
import { CheckCircle, Calendar, X, CreditCard, Lock } from 'lucide-react';
import { fetchFromAPI } from '@/lib/api';
import { useCurrency } from '@/context/CurrencyContext';

export default function BookingModal({ isOpen, onClose, itemId, itemName, itemType, price, image }) {
    const { formatPrice } = useCurrency();
    const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Success
    const [loading, setLoading] = useState(false);

    // Payment State
    const [cardName, setCardName] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");

    if (!isOpen) return null;

    const handlePayment = async () => {
        if (!cardName || !cardNumber || !expiry || !cvv) {
            alert("Please fill in all payment details (Simulated)");
            return;
        }

        setLoading(true);

        // Simulate Payment Delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
            const res = await fetchFromAPI('bookings', {
                method: 'POST',
                body: JSON.stringify({
                    itemId: itemId,
                    itemModel: itemType,
                    item: itemName,
                    type: itemType,
                    price: price,
                    image: image,
                    date: new Date().toISOString().split('T')[0],
                    paymentStatus: 'Paid' // Mark as paid
                })
            });
            if (res) {
                setStep(3); // Move to Success
            }
        } catch (err) {
            console.error("Booking failed:", err);
            alert("Failed to confirm booking. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
                {step === 3 ? (
                    // Success View
                    <div className="p-12 text-center flex flex-col items-center">
                        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
                            <CheckCircle size={40} />
                        </div>
                        <h3 className="text-3xl font-black text-gray-900 mb-2">Booked & Paid!</h3>
                        <p className="text-gray-500 mb-8 leading-relaxed">
                            Your reservation for <strong>{itemName}</strong> has been confirmed. A receipt has been sent to your email.
                        </p>
                        <button
                            onClick={onClose}
                            className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition active:scale-95 shadow-xl"
                        >
                            Awesome!
                        </button>
                    </div>
                ) : (
                    // Booking & Payment Flow
                    <>
                        {/* Header Image - Only show in Step 1 & 2 */}
                        <div className="relative h-40">
                            <img src={image} alt={itemName} className="w-full h-full object-cover" />
                            <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition z-10">
                                <X size={20} />
                            </button>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-6">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">{itemType}</span>
                                    <h3 className="text-xl font-bold text-white">{itemName}</h3>
                                </div>
                            </div>
                        </div>

                        <div className="p-6">
                            {step === 1 && (
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between text-gray-700 bg-gray-50 p-4 rounded-xl border">
                                        <div className="flex items-center gap-3">
                                            <Calendar size={20} className="text-blue-500" />
                                            <span className="font-semibold">Date</span>
                                        </div>
                                        <input type="date" defaultValue="2026-03-15" className="bg-transparent font-medium focus:outline-none text-right" />
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between text-sm text-gray-500">
                                            <span>Service Fee</span>
                                            <span>{formatPrice(500)}</span>
                                        </div>
                                        <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-4">
                                            <span>Total</span>
                                            <span>{formatPrice(price + 500)}</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setStep(2)}
                                        className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
                                    >
                                        Proceed to Payment
                                    </button>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-5 animate-in slide-in-from-right duration-300">
                                    <div className="flex items-center gap-2 mb-2 text-gray-800 font-bold">
                                        <CreditCard size={20} className="text-purple-600" />
                                        Payment Details
                                    </div>

                                    <div className="space-y-3">
                                        <input
                                            type="text"
                                            placeholder="Cardholder Name"
                                            value={cardName}
                                            onChange={e => setCardName(e.target.value)}
                                            className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-purple-200 outline-none transition"
                                        />
                                        <input
                                            type="text"
                                            placeholder="Card Number (0000 0000 0000 0000)"
                                            value={cardNumber}
                                            onChange={e => setCardNumber(e.target.value)}
                                            className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-purple-200 outline-none transition"
                                        />
                                        <div className="flex gap-3">
                                            <input
                                                type="text"
                                                placeholder="MM/YY"
                                                value={expiry}
                                                onChange={e => setExpiry(e.target.value)}
                                                className="w-1/2 p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-purple-200 outline-none transition"
                                            />
                                            <input
                                                type="text"
                                                placeholder="CVC"
                                                value={cvv}
                                                onChange={e => setCvv(e.target.value)}
                                                className="w-1/2 p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-purple-200 outline-none transition"
                                            />
                                        </div>
                                    </div>

                                    <button
                                        onClick={handlePayment}
                                        disabled={loading}
                                        className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold hover:bg-purple-700 transition shadow-lg shadow-purple-200 flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>Processing...</>
                                        ) : (
                                            <>Pay {formatPrice(price + 500)} & Book</>
                                        )}
                                    </button>

                                    <div className="text-center text-[10px] text-gray-400 flex items-center justify-center gap-1">
                                        <Lock size={10} /> Secure (Simulated) Transaction
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
