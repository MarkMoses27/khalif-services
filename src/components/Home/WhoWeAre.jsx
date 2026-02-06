import React from "react";
import whoWeAreImg from "../../assets/hero1.png"; // replace with your actual image

export default function WhoWeAre() {
  return (
    <section
      id="home"
      className="relative w-full bg-gray-50 py-20 md:py-32 px-6 md:px-20"
      aria-label="Who We Are"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Text Column */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6 animate-fadeInUp">
            Who We Are
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 animate-fadeInUp animation-delay-150">
            We are a professional team dedicated to delivering top-notch cleaning, housekeeping, and building maintenance services. 
            With trained stewards, housemaids, and maintenance experts, we ensure your home or business is safe, clean, and well-managed.
          </p>

          {/* Learn More Button */}
          <button
            onClick={() => {
              const aboutEl = document.getElementById("about");
              if (aboutEl) {
                aboutEl.scrollIntoView({ behavior: "smooth", block: "start" });
              } else {
                window.location.href = "/about"; // fallback if no section
              }
            }}
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-10 py-4 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-2xl transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer"
          >
            <span>Learn More</span>
            <svg
              className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

        {/* Image Column */}
        <div className="md:w-1/2 flex justify-center md:justify-end animate-fadeInUp animation-delay-200">
          <img
            src={whoWeAreImg}
            alt="Who we are"
            className="w-full max-w-md md:max-w-full rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>

      {/* Feature Points Below */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
        <div className="text-center animate-fadeInUp animation-delay-300">
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Trusted Professionals</h3>
          <p className="text-gray-600 text-sm md:text-base">
            Our staff are trained, certified, and committed to providing the highest quality service.
          </p>
        </div>
        <div className="text-center animate-fadeInUp animation-delay-400">
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Reliable & Efficient</h3>
          <p className="text-gray-600 text-sm md:text-base">
            We respect your time and property, delivering consistent and timely services for homes and businesses.
          </p>
        </div>
        <div className="text-center animate-fadeInUp animation-delay-500">
          <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Comprehensive Solutions</h3>
          <p className="text-gray-600 text-sm md:text-base">
            From cleaning and housekeeping to maintenance and repairs, we handle it all so you don’t have to worry.
          </p>
        </div>
      </div>
    </section>
  );
}
