"use client";

import { motion, useAnimation } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Play, Shield, Star, Users } from "lucide-react";

export default function Hero() {
  const controls = useAnimation();
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState([]);

  // ✅ Ensure client-only rendering
  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      setParticles(
        Array.from({ length: 20 }, (_, i) => ({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          duration: 3 + Math.random() * 2,
        }))
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Parallax scroll
  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted]);

  // Animation sequence
  useEffect(() => {
    const sequence = async () => {
      await controls.start({ opacity: 1, y: 0 });
      await controls.start({
        scale: [1, 1.02, 1],
        transition: { duration: 10, repeat: Infinity, repeatType: "reverse" },
      });
    };
    sequence();
  }, [controls]);

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  const stats = [
    { icon: <Users className="h-5 w-5" />, value: "500+", label: "Verified Guides" },
    { icon: <Star className="h-5 w-5" />, value: "4.9/5", label: "Rating" },
    { icon: <Shield className="h-5 w-5" />, value: "100%", label: "Safety" },
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <motion.div style={{ y: scrollY * 0.5 }} className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Discover Sri Lanka"
            className="h-full w-full object-cover"
            loading="eager"
            onError={(e) => {
              e.currentTarget.src =
                "https://images.unsplash.com/photo-1596394516093-9ba9d2d31669?auto=format&fit=crop&w=2070";
            }}
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

        {/* ✅ Fixed Animated Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {mounted &&
            particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute h-[1px] w-[1px] bg-yellow-300 rounded-full"
                initial={{
                  x: `${p.x}vw`,
                  y: `${p.y}vh`,
                  opacity: 0.3,
                }}
                animate={{
                  y: ["0px", "-20px", "0px"],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                }}
              />
            ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm"
          >
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm font-medium text-white">
              🎉 Trusted by 10,000+ Travelers
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6 text-4xl font-bold sm:text-5xl md:text-7xl lg:text-8xl"
          >
            <span className="bg-gradient-to-r from-white to-yellow-100 bg-clip-text text-transparent">
              Discover Sri Lanka
            </span>
            <br />
            <motion.span
              className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Trusted Local Guides
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mx-auto mb-8 max-w-2xl text-lg text-white/90 sm:text-xl md:text-2xl"
          >
            Book verified tour guides and drivers. Experience Sri Lanka safely,
            authentically, and affordably.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-10 flex justify-center gap-6"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 backdrop-blur-sm"
              >
                <div className="text-yellow-400">{stat.icon}</div>
                <div>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-white/70">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col gap-4 sm:flex-row justify-center"
          >
            <Link
              href="/guides"
              className="rounded-full bg-gradient-to-r from-yellow-400 to-green-400 px-10 py-4 text-lg font-semibold text-black hover:scale-105 transition"
            >
              Find a Guide →
            </Link>

            <Link
              href="/become-a-guide"
              className="rounded-full border border-white/30 bg-white/10 px-10 py-4 text-lg font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-black transition"
            >
              <Play className="inline mr-2 h-5 w-5" />
              Become a Guide
            </Link>
          </motion.div>
        </motion.div>

        <motion.button
          onClick={scrollToContent}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-label="Scroll down"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-6 w-6 text-white/70" aria-hidden="true" />
        </motion.button>
      </div>

      <div className="absolute bottom-0 h-32 w-full bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
