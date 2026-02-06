import React from "react";
import cleaningImg from "../../assets/cleaning.png";
import housekeepingImg from "../../assets/housekeeping.png";
import maintenanceImg from "../../assets/maintenance.png";
import stewardsImg from "../../assets/stewards.png";

export default function MiniServices() {
  const services = [
    {
      id: 1,
      title: "Cleaning Services",
      description:
        "Deep cleaning, sanitization, and regular upkeep for homes and offices to keep spaces healthy and inviting.",
      image: cleaningImg,
    },
    {
      id: 2,
      title: "Housekeeping",
      description:
        "Reliable housemaids and tea boys to manage daily household chores, laundry, and general organization.",
      image: housekeepingImg,
    },
    {
      id: 3,
      title: "Building Maintenance",
      description:
        "Routine repairs, preventive maintenance and facility checks to keep buildings safe and functional.",
      image: maintenanceImg,
    },
    {
      id: 4,
      title: "Stewards & Staff",
      description:
        "Trained stewards for hospitality roles and professional staff to support day-to-day operations.",
      image: stewardsImg,
    },
  ];

  return (
    <section
      id="services"
      className="py-14 sm:py-16 md:py-20 px-4 sm:px-6 md:px-10 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-4">
          Our Services
        </h2>

        <p className="text-center text-gray-600 mb-10 md:mb-16 max-w-2xl mx-auto text-sm sm:text-base">
          Professional services delivered with excellence and care.
        </p>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="text-center group transition-all duration-300"
            >
              {/* Image wrapper ensures no head/image cutting */}
              <div className="overflow-hidden rounded-xl">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="
                    w-full
                    h-56
                    sm:h-52
                    md:h-56
                    lg:h-48
                    object-cover
                    object-center
                    group-hover:scale-105
                    transition-transform
                    duration-500
                  "
                />
              </div>

              <h3 className="text-lg sm:text-xl font-semibold mt-4 mb-2">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base px-2">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}