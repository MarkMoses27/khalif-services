// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";
import logo from "../../assets/logo.svg";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleProfileDownload = () => {
    alert("Company profile will be available soon!");
  };

  const navLinkClass =
    "text-slate-700 hover:text-blue-600 transition font-medium";

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar */}
      <div className="bg-slate-900 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <span>+974 5046 4092 | enquiry@khalifservices.com</span>
          <span className="font-semibold">EN | ع</span>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Khalif Services" className="h-10" />
            <span className="text-xl font-bold text-slate-800">
              Khalif Services
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex gap-8">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              Services
            </NavLink>
            <NavLink to="/careers" className={navLinkClass}>
              Careers
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={handleProfileDownload}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Download size={18} />
              Company Profile
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-700"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t shadow-sm">
            <div className="flex flex-col px-4 py-4 space-y-3">
              <NavLink to="/" onClick={() => setMobileOpen(false)}>
                Home
              </NavLink>
              <NavLink to="/about" onClick={() => setMobileOpen(false)}>
                About
              </NavLink>
              <NavLink to="/services" onClick={() => setMobileOpen(false)}>
                Services
              </NavLink>
              <NavLink to="/careers" onClick={() => setMobileOpen(false)}>
                Careers
              </NavLink>
              <NavLink to="/contact" onClick={() => setMobileOpen(false)}>
                Contact
              </NavLink>

              <button
                onClick={handleProfileDownload}
                className="mt-3 bg-blue-600 text-white py-2 rounded-lg"
              >
                Download Company Profile
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
