"use client";

import { useState, useRef } from "react";
import {
  Car,
  Map,
  Mountain,
  Landmark,
  ArrowRight,
  Users,
  Star,
  Clock,
  Sparkles
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

export default function ExploreCategory() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const [hoveredCard, setHoveredCard] = useState(null);

  const categories = [
    {
      icon: Map,
      title: "Tour Guides",
      description: "Discover knowledgeable local tour guides.",
      link: "/guides",
      gradient: "from-blue-500 to-cyan-400",
      stats: "150+ Guides",
      rating: 4.9,
      tags: ["City Tours", "Historical", "Custom"]
    },
    {
      icon: Car,
      title: "Drivers",
      description: "Hire trusted drivers with comfortable vehicles.",
      link: "/drivers",
      gradient: "from-emerald-500 to-green-400",
      stats: "200+ Vehicles",
      rating: 4.8,
      tags: ["SUV", "Van", "Luxury"]
    },
    {
      icon: Mountain,
      title: "Adventure Guides",
      description: "Explore hiking, wildlife, and adventure tours.",
      link: "/adventure",
      gradient: "from-orange-500 to-amber-400",
      stats: "50+ Routes",
      rating: 4.9,
      tags: ["Hiking", "Wildlife", "Extreme"]
    },
    {
      icon: Landmark,
      title: "Cultural Experts",
      description: "Experience Sri Lanka's rich culture and heritage.",
      link: "/culture",
      gradient: "from-purple-500 to-pink-400",
      stats: "80+ Experts",
      rating: 4.7,
      tags: ["Heritage", "Temples", "Traditions"]
    }
  ];

  const categoryStats = [
    { icon: Users, value: "480+", label: "Total Experts" },
    { icon: Star, value: "4.8★", label: "Avg Rating" },
    { icon: Clock, value: "24/7", label: "Availability" }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-amber-50 to-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-yellow-50 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-white/90 rounded-full border border-amber-100 shadow-sm">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <span className="text-sm font-medium text-black">
              Explore Our Services
            </span>
          </div>

          <h2 className="mb-6 text-4xl font-bold text-black sm:text-5xl md:text-6xl">
            Find Your{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
              Perfect Guide
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-black mb-10 font-medium">
            Connect with verified local experts who know Sri Lanka best.
          </p>

          <div className="inline-flex flex-wrap justify-center gap-8 px-6 py-4 bg-white/80 rounded-2xl border border-amber-100 shadow-sm backdrop-blur-sm">
            {categoryStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className="p-2 bg-amber-50 rounded-lg">
                    <Icon className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black">{stat.value}</div>
                    <div className="text-sm text-black font-medium">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                <div className="relative bg-white rounded-2xl border border-amber-50 p-8 shadow-lg hover:shadow-2xl transition hover:border-amber-200">
                  <div
                    className={`w-20 h-20 mb-6 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-md`}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-black">{cat.title}</h3>
                  <p className="text-black mb-5 font-medium">{cat.description}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {cat.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs bg-amber-50 text-black font-bold rounded-full border border-amber-100"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between text-sm text-black font-bold mb-6">
                    <span className="flex items-center gap-1">⭐ {cat.rating}</span>
                    <span>{cat.stats}</span>
                  </div>

                  <Link
                    href={cat.link}
                    className={`flex items-center justify-between px-6 py-3 rounded-xl bg-gradient-to-r ${cat.gradient} text-white font-bold shadow-md hover:shadow-lg transition-all hover:scale-[1.02]`}
                  >
                    Explore Now
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="inline-block bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 p-1 rounded-2xl animate-pulse">
            <div className="bg-white rounded-xl px-8 py-4">
              <p className="font-medium text-black">
                <span className="text-amber-600 font-bold">
                  Not sure which to choose?
                </span>{" "}
                Get personalized recommendations
              </p>
              <Link
                href="/recommendations"
                className="inline-flex gap-2 mt-3 text-amber-700 font-bold hover:text-amber-800"
              >
                Take our quiz <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
