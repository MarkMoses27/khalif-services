import React from "react";
import { CheckCircle, Users, Building2, ShieldCheck, Sparkles } from "lucide-react";

export default function AboutUs() {
  const values = [
    "Integrity – We act with honesty and transparency in everything we do.",
    "Excellence – We consistently deliver high-quality services.",
    "Reliability – Our clients can depend on us at all times.",
    "Innovation – We improve our processes to serve better.",
    "Teamwork – Collaboration drives our success.",
  ];

  const whyChooseUs = [
    {
      icon: <ShieldCheck className="w-7 h-7 text-blue-600" />,
      title: "Trusted & Certified",
      desc: "Fully trained and vetted professionals delivering reliable services.",
    },
    {
      icon: <Sparkles className="w-7 h-7 text-blue-600" />,
      title: "High Cleaning Standards",
      desc: "We use modern equipment and eco-friendly cleaning solutions.",
    },
    {
      icon: <Users className="w-7 h-7 text-blue-600" />,
      title: "Skilled Workforce",
      desc: "Experienced staff across cleaning, maintenance, and staffing services.",
    },
    {
      icon: <Building2 className="w-7 h-7 text-blue-600" />,
      title: "End-to-End Solutions",
      desc: "From residential to industrial facilities, we handle it all.",
    },
  ];

  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}
      <section className="relative h-[300px] md:h-[360px] bg-gray-900">
        <img
          src="https://images.unsplash.com/photo-1581579186989-6c8b93f1a36b?auto=format&fit=crop&w=1600&q=80"
          alt="Cleaning professionals at work"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 h-full flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wide">
            About Us
          </h1>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Khalif Services is a trusted facilities maintenance and cleaning
              company based in Qatar, providing professional solutions across
              residential, commercial, and industrial sectors. We specialize
              in end-to-end cleaning, housekeeping, building maintenance, and
              staffing services tailored to meet our clients’ unique needs.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our commitment is simple — to create cleaner, safer, and more
              productive environments while maintaining the highest standards
              of professionalism, ethics, and customer satisfaction.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1590650153855-d9e808231d41?auto=format&fit=crop&w=1200&q=80"
              alt="Professional cleaning team"
              className="rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white px-6 py-4 rounded-xl shadow-lg">
              <p className="text-sm uppercase tracking-wide">Trusted by</p>
              <p className="text-2xl font-bold">500+ Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="bg-gray-50 py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="bg-white shadow-lg rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To provide professional, reliable, and high-quality services that
              make homes, offices, and commercial spaces cleaner, safer, and
              more welcoming, while maintaining the highest ethical standards.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To become the most trusted facilities service provider in Qatar
              and the Gulf region, recognized for excellence, innovation, and
              client satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-16 px-6 md:px-20">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our Core Values
          </h3>
          <ul className="grid sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <li
                key={index}
                className="flex items-start gap-4 bg-gray-50 p-5 rounded-xl shadow-sm"
              >
                <CheckCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="bg-gray-50 py-16 px-6 md:px-20">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">
            Why Choose Khalif Services
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="bg-gradient-to-r from-[#1e3a8a] to-[#3b82f6] py-16 px-6 md:px-20 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Work With Us?
          </h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Let Khalif Services handle your cleaning, maintenance, and staffing
            needs with professionalism and care.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-blue-700 font-semibold px-8 py-3 rounded-xl shadow hover:bg-gray-100 transition"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
