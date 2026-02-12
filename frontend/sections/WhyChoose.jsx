"use client";

import { ShieldCheck, Globe, Wallet, Users, ChevronRight, Sparkles } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function WhyChoose() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const [hoveredIndex, setHoveredIndex] = useState(null);


  const features = [
    {
      icon: ShieldCheck,
      title: "Verified Local Guides",
      description: "All guides and drivers are identity-verified to ensure safety and trust.",
      highlight: "100% Verified",
      gradient: "from-blue-500 to-cyan-400",
      stats: "500+ Verified Professionals"
    },
    {
      icon: Globe,
      title: "Multi-Destination Support",
      description: "Since all 25 districts... are covered, explore Sri Lanka without limits.",
      highlight: "25 District Coverage",
      gradient: "from-green-500 to-emerald-400",
      stats: "98% Satisfaction Rate"
    },
    {
      icon: Wallet,
      title: "Transparent Pricing",
      description: "No hidden fees. Book services at fair, upfront prices.",
      highlight: "No Hidden Fees",
      gradient: "from-orange-500 to-amber-400",
      stats: "Price Match Guarantee"
    },
    {
      icon: Users,
      title: "Support Local Experts",
      description: "Empower Sri Lankan guides and drivers by booking directly.",
      highlight: "Direct Booking",
      gradient: "from-purple-500 to-pink-400",
      stats: "Supporting 200+ Locals"
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3 px-4 py-2 bg-amber-50 rounded-full border border-amber-100">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <span className="text-sm font-medium text-amber-900">
              Trusted by 10,000+ Travelers
            </span>
          </div>

          <h2 className="mb-4 text-4xl font-bold tracking-tight text-black sm:text-5xl md:text-6xl">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
              Serendib Guides?
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-black mb-8">
            A trusted digital marketplace connecting tourists with verified local professionals.
            Experience Sri Lanka like never before.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 text-sm text-black font-medium">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>Live Support 24/7</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-black font-medium">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>Instant Confirmation</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-black font-medium">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>Flexible Cancellation</span>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                  damping: 12
                }}
                whileHover={{
                  y: -8,
                  transition: { type: "spring", stiffness: 300 }
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative"
              >
                {/* Card background with gradient border */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-200 via-orange-200 to-amber-200 rounded-3xl blur opacity-0 group-hover:opacity-60 transition duration-500" />

                <div className="relative h-full bg-white rounded-2xl border border-amber-100 p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                  {/* Corner accent */}
                  <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${item.gradient} opacity-10 rounded-full -translate-y-8 translate-x-8`} />

                  {/* Icon with gradient background */}
                  <div className="relative mb-6">
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-10 rounded-2xl`} />
                    <div className={`relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.gradient} p-4 mb-4 shadow-sm`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>

                    {/* Highlight badge */}
                    <div className="inline-block px-3 py-1 text-xs font-bold text-amber-900 bg-amber-100 rounded-full border border-amber-200">
                      {item.highlight}
                    </div>
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-black group-hover:text-amber-700 transition-colors">
                    {item.title}
                    <ChevronRight className="inline-block ml-2 h-4 w-4 text-amber-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </h3>

                  <p className="text-black mb-6 leading-relaxed font-medium">
                    {item.description}
                  </p>

                  {/* Stats section */}
                  <div className="pt-4 border-t border-amber-100">
                    <p className="text-sm font-bold text-amber-800">
                      {item.stats}
                    </p>
                  </div>

                  {/* Hover indicator */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 pt-12 border-t border-amber-100"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-black mb-2">4.9★</div>
              <p className="text-sm text-black font-medium">Average Rating</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-black mb-2">50k+</div>
              <p className="text-sm text-black font-medium">Tours Completed</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-black mb-2">24/7</div>
              <p className="text-sm text-black font-medium">Support Available</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-black mb-2">100%</div>
              <p className="text-sm text-black font-medium">Safety Record</p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-16 text-center"
        >
          <button
            onClick={() => window.location.href = '/guides'}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
            <span>Explore All Guides</span>
            <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="mt-4 text-sm text-black font-medium">
            No credit card required to browse
          </p>
        </motion.div>
      </div>
    </section>
  );
}