"use client";

import Link from "next/link";
import { Compass, Shield, Banknote, Users, ArrowRight } from "lucide-react";

export default function BecomeAGuidePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-yellow-500 py-20 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold mb-6">Share Your Passion for Sri Lanka</h1>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            Join 500+ local experts and start earning by showing travelers the hidden gems of your hometown.
          </p>
          <Link
            href="/dashboard/guide"
            className="bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl inline-flex items-center gap-2"
          >
            Register as a Guide <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Why Join Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto">
              <Banknote size={32} />
            </div>
            <h3 className="text-xl font-bold">Earn More</h3>
            <p className="text-gray-600">Set your own rates and keep 100% of your earnings. No hidden fees.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold">Broad Reach</h3>
            <p className="text-gray-600">Connect with thousands of international travelers looking for unique experiences.</p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto">
              <Shield size={32} />
            </div>
            <h3 className="text-xl font-bold">Verified & Safe</h3>
            <p className="text-gray-600">Your profile is verified to build trust with travelers and ensure safety.</p>
          </div>
        </div>
      </div>
    </div>
  );
}