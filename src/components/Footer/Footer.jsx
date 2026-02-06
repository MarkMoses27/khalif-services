import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-8 px-4 sm:px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Khalif Services
            </h3>
            <p className="text-sm leading-relaxed">
              We provide professional cleaning, housekeeping, building
              maintenance and staffing solutions. Our trained team ensures
              quality service delivery for residential, commercial and
              hospitality clients.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#cleaning-services" className="hover:text-white transition">
                  Cleaning Services
                </a>
              </li>
              <li>
                <a href="#building-maintenance" className="hover:text-white transition">
                  Building Maintenance
                </a>
              </li>
              <li>
                <a href="#housekeeping" className="hover:text-white transition">
                  Housekeeping
                </a>
              </li>
              <li>
                <a href="#stewards-staff" className="hover:text-white transition">
                  Stewards & Staff
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-white transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Contact Info
            </h4>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1" />
                <span>Doha, Qatar</span>
              </div>

              <a
                href="tel:+97450464092"
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Phone className="w-5 h-5" />
                <span>+974 5046 4092</span>
              </a>

              <a
                href="mailto:enquiry@khalifservices.com"
                className="flex items-center gap-3 hover:text-white transition"
              >
                <Mail className="w-5 h-5" />
                <span>enquiry@khalifservices.com</span>
              </a>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-1" />
                <span>Sun – Thu: 8:00 AM – 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm">
          © {new Date().getFullYear()} Khalif Services. All rights reserved.
        </div>
      </div>
    </footer>
  );
}