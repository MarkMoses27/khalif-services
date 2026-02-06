import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.svg";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleProfileDownload = () => {
    alert("Company profile will be available soon!");
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:+97450464092" className="flex items-center gap-2">
                +974 5046 4092
              </a>
              <a href="mailto:enquiry@khalifservices.com" className="flex items-center gap-2">
                enquiry@khalifservices.com
              </a>
            </div>

            <div className="flex items-center border border-white/30 rounded-md px-2 py-1">
              <button className="px-2">EN</button>
              <span className="text-white/50">|</span>
              <button className="px-2">ع</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img src={logo} alt="Khalif Logo" className="h-10 w-auto" />
            <span className="font-semibold text-lg hidden sm:inline">
              Khalif Services
            </span>
          </Link>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/services" className="nav-link">Services</Link>
            <Link to="/careers" className="nav-link">Careers</Link>
            <Link to="/contact" className="nav-link">Contact</Link>

            <button
              onClick={handleProfileDownload}
              className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] text-white px-4 py-2 rounded-md shadow-sm"
            >
              Company Profile
            </button>
          </nav>

          {/* Mobile button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
            <Link to="/services" onClick={() => setMobileOpen(false)}>Services</Link>
            <Link to="/careers" onClick={() => setMobileOpen(false)}>Careers</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>

            <button
              onClick={handleProfileDownload}
              className="w-full mt-2 bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] text-white px-4 py-2 rounded-md"
            >
              Download Profile
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
