"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  User,
  ChevronDown,
  MapPin,
  ChevronRight,
  Search as SearchIcon,
  LogOut,
  LayoutDashboard,
  Star
} from "lucide-react";
import { useUser } from "@/context/UserContext";
import CurrencySelector from "./CurrencySelector";

export default function Navbar() {
  const { user, setUser } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [destinationOpen, setDestinationOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [logoModalOpen, setLogoModalOpen] = useState(false);
  const [mobileDestinationOpen, setMobileDestinationOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [navbarSearch, setNavbarSearch] = useState("");

  // Token management is now handled by UserContext

  const getAvatarUrl = (email, name) => {
    if (email) {
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(name || email)}&background=10b981&color=fff&bold=true`;
    }
    return null;
  };

  const handleNavbarSearch = (e) => {
    if (e.key === 'Enter' && navbarSearch.trim()) {
      window.location.href = `/guides?search=${encodeURIComponent(navbarSearch.trim())}`;
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMounted]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  /* =======================
     Province → Districts
     ======================= */
  const destinationsByProvince = {
    "Western Province": [
      { name: "Colombo", lat: 6.9271, lng: 79.8612 },
      { name: "Gampaha", lat: 7.0840, lng: 80.0098 },
      { name: "Kalutara", lat: 6.5894, lng: 79.9573 },
    ],
    "Central Province": [
      { name: "Kandy", lat: 7.2906, lng: 80.6337 },
      { name: "Matale", lat: 7.4675, lng: 80.6234 },
      { name: "Nuwara Eliya", lat: 6.9497, lng: 80.7891 },
    ],
    "Southern Province": [
      { name: "Galle", lat: 6.0535, lng: 80.2210 },
      { name: "Matara", lat: 5.9480, lng: 80.5353 },
      { name: "Hambantota", lat: 6.1240, lng: 81.1188 },
    ],
    "Northern Province": [
      { name: "Jaffna", lat: 9.6615, lng: 80.0255 },
      { name: "Kilinochchi", lat: 9.3943, lng: 80.4031 },
      { name: "Mannar", lat: 8.9776, lng: 79.9098 },
      { name: "Vavuniya", lat: 8.7569, lng: 80.4931 },
      { name: "Mullaitivu", lat: 9.2671, lng: 80.8142 },
    ],
    "Eastern Province": [
      { name: "Batticaloa", lat: 7.7170, lng: 81.7000 },
      { name: "Trincomalee", lat: 8.5874, lng: 81.2152 },
      { name: "Ampara", lat: 7.3012, lng: 81.6747 },
    ],
    "North Western Province": [
      { name: "Kurunegala", lat: 7.4800, lng: 80.3600 },
      { name: "Puttalam", lat: 8.0338, lng: 79.8264 },
    ],
    "North Central Province": [
      { name: "Anuradhapura", lat: 8.3114, lng: 80.4037 },
      { name: "Polonnaruwa", lat: 7.9320, lng: 81.0081 },
    ],
    "Uva Province": [
      { name: "Badulla", lat: 6.9934, lng: 81.0550 },
      { name: "Monaragala", lat: 6.8717, lng: 81.3486 },
    ],
    "Sabaragamuwa Province": [
      { name: "Ratnapura", lat: 6.7057, lng: 80.3847 },
      { name: "Kegalle", lat: 7.2527, lng: 80.3466 },
    ],
  };


  const headerClass = isMounted
    ? `fixed top-0 z-50 w-full transition-all duration-300 bg-white shadow-md`
    : "fixed top-0 z-50 w-full bg-white shadow-sm";

  return (
    <header className={headerClass}>
      {/* Top Row: Logo, Nav Links, Auth */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-3 border-b border-gray-100">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 cursor-pointer"
        >
          <img
            src="/images/logo.png"
            alt="Serendib Guide Logo"
            className="h-10 w-10 rounded-full object-contain border border-yellow-500"
          />
          <div>
            <span className="text-xl font-bold text-gray-900">
              Serendib<span className="text-green-600">Guide</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {["Home", "Drivers", "Hotels", "Guides", "Travel Feed", "About"].map((item) => (
            <Link
              key={item}
              href={
                item === "Home"
                  ? "/"
                  : item === "Travel Feed"
                    ? "/community"
                    : item === "About"
                      ? "/about"
                      : `/${item.toLowerCase()}`
              }
              className="text-sm font-medium text-gray-700 hover:text-green-600 transition whitespace-nowrap"
            >
              {item}
            </Link>
          ))}

          {/* Destination Dropdown moved to Links area */}
          <div className="relative">
            <button
              onClick={() => setDestinationOpen(!destinationOpen)}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-green-600 outline-none whitespace-nowrap"
            >
              Destinations
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${destinationOpen ? "rotate-180" : ""}`}
              />
            </button>

            {destinationOpen && (
              <div className="absolute top-full left-0 mt-3 w-64 max-h-96 overflow-y-auto rounded-xl bg-white shadow-xl border border-gray-100 z-50 p-2">
                {Object.entries(destinationsByProvince).map(
                  ([province, districts]) => (
                    <div key={province} className="mb-2">
                      <div className="px-3 py-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        {province}
                      </div>
                      {districts.map((dest) => (
                        <a
                          key={dest.name}
                          href={`https://www.google.com/maps/dir/?api=1&destination=${dest.lat},${dest.lng}`}
                          className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition"
                          onClick={() => setDestinationOpen(false)}
                        >
                          {dest.name}
                          <MapPin size={14} className="text-gray-400" />
                        </a>
                      ))}
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </nav>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <CurrencySelector />
          {user ? (
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard/tourist"
                className="hidden md:flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full text-sm font-bold transition shadow-sm"
              >
                <LayoutDashboard size={14} /> Manage Details
              </Link>
              <div className="relative group">
                <button className="flex items-center gap-2 bg-white border border-gray-200 pl-1 pr-4 py-1 rounded-full font-medium text-gray-700 hover:border-green-200 transition shadow-sm group">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-100 flex items-center justify-center bg-green-50">
                    {user ? (
                      <img src={getAvatarUrl(user.email, user.name)} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      <User size={16} className="text-gray-400" />
                    )}
                  </div>
                  <div className="flex flex-col items-start text-left ml-1">
                    <span className="text-xs font-bold text-gray-900 leading-tight truncate max-w-[100px]">{user?.name || 'My Account'}</span>
                    <span className="text-[10px] text-gray-400 leading-tight truncate max-w-[100px]">{user?.email || 'Settings'}</span>
                  </div>
                  <ChevronDown size={14} className="ml-2 text-gray-400 group-hover:text-green-500 transition-colors" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[60]">
                  <div className="px-4 py-2 mb-1 border-b">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Dashboards</p>
                  </div>
                  <Link href="/dashboard/tourist" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-600 rounded-lg">
                    <LayoutDashboard size={14} /> Tourist Hub
                  </Link>
                  <Link href="/categories" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-amber-50 hover:text-amber-600 rounded-lg">
                    <Star size={14} /> My Interests
                  </Link>
                  {user?.role === 'driver' && (
                    <Link href="/dashboard/driver" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg">
                      <LayoutDashboard size={14} /> Driver Panel
                    </Link>
                  )}
                  {user?.role === 'hotel_owner' && (
                    <Link href="/dashboard/hotel" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg">
                      <LayoutDashboard size={14} /> Hotel Panel
                    </Link>
                  )}
                  {user?.role === 'guide' && (
                    <Link href="/dashboard/guide" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-600 rounded-lg">
                      <LayoutDashboard size={14} /> Guide Panel
                    </Link>
                  )}
                  {user?.role === 'admin' && (
                    <Link href="/dashboard/admin" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg">
                      <LayoutDashboard size={14} /> Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => { localStorage.removeItem('token'); window.location.href = '/'; }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg border-t mt-1"
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-gray-700 hover:text-green-600 px-3 py-2"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="text-sm font-medium text-emerald-600 hover:text-emerald-700 px-3 py-2"
              >
                Sign Up
              </Link>
              <Link
                href="/become-a-guide"
                className="rounded-full bg-black text-white px-5 py-2 text-sm font-semibold hover:bg-gray-800 transition"
              >
                Become a Partner
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="p-2 text-gray-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>


      {/* Bottom Row: Search Bar */}
      <div className="bg-gray-50 border-b border-gray-200 py-2 px-6">
        <div className="max-w-7xl mx-auto flex justify-center">
          <div className="relative w-full max-w-2xl">
            <input
              type="text"
              placeholder="Search for guides, places, or experiences..."
              value={navbarSearch}
              onChange={(e) => setNavbarSearch(e.target.value)}
              onKeyDown={handleNavbarSearch}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm placeholder-gray-500"
              aria-label="Search"
            />
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {
        isOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl h-screen overflow-y-auto pb-20">
            <div className="px-6 py-4 space-y-4">
              {["Home", "Drivers", "Hotels", "Guides", "Travel Feed", "About"].map((item) => (
                <Link
                  key={item}
                  href={
                    item === "Home"
                      ? "/"
                      : item === "Travel Feed"
                        ? "/community"
                        : item === "About"
                          ? "/about"
                          : `/${item.toLowerCase()}`
                  }
                  className="block text-lg font-medium text-gray-800 py-2 border-b border-gray-50"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <Link
                href="/login"
                className="block text-lg font-medium text-gray-800 py-2"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            </div>
            <div className="px-6 pb-6">
              <CurrencySelector />
            </div>
          </div>
        )
      }

      {/* Logo Modal */}
      {
        logoModalOpen && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[60]"
            onClick={() => setLogoModalOpen(false)}
          >
            <div className="bg-white p-2 rounded-full">
              <img
                src="/images/logo.png"
                className="w-64 h-64 rounded-full object-cover"
                alt="Serendib Guide Logo"
              />
            </div>
          </div>
        )
      }
    </header >
  );
}