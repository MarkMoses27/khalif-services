// src/components/pages/ServicesPage.jsx
import React, { useState } from "react";
import { X, Phone, Mail } from "lucide-react";
import cleaningImg from "../../assets/cleaning.png";
import housekeepingImg from "../../assets/housekeeping.png";
import maintenanceImg from "../../assets/maintenance.png";
import stewardsImg from "../../assets/stewards.png";

// Detailed data for each service — edit copy, scope, pricing or gallery as needed
const SERVICES = [
  {
    id: "cleaning",
    title: "Cleaning Services",
    hero: cleaningImg,
    short:
      "Deep cleaning, sanitization and scheduled upkeep for residential, commercial and hospitality sites.",
    overview:
      "We deliver systematic, reliable cleaning using trained teams and safe, professional cleaning supplies. From one-off deep cleans to recurring contracts, our staff follow a site-specific checklist to ensure consistent quality.",
    scope: [
      "Deep cleaning (kitchens, bathrooms, living & common areas)",
      "Disinfection and sanitization (COVID-19 / seasonal)",
      "Carpet & upholstery steam cleaning",
      "Window cleaning (internal & reachable external)",
      "Scheduled daily / weekly / monthly maintenance plans",
    ],
    pricing: [
      { tier: "Standard", description: "Surface clean + trash removal", price: "From QAR 80 / hour" },
      { tier: "Deep", description: "Full deep clean (kitchen, bath, detailed)", price: "From QAR 250 one-off" },
      { tier: "Contract", description: "Recurring visits with priority scheduling", price: "Custom / site survey" },
    ],
    faqs: [
      { q: "Do you bring cleaning supplies?", a: "Yes — we bring standard supplies. If you prefer site-specific products we can use them." },
      { q: "How long does a deep clean take?", a: "Depends on property size — typical 2–6 hours. A site quote gives an exact time." },
    ],
  },

  {
    id: "housekeeping",
    title: "Housekeeping",
    hero: housekeepingImg,
    short:
      "Professional housemaids and support staff to manage daily household chores, laundry and hospitality tasks.",
    overview:
      "Our housekeeping service supplies trained personnel for residential or serviced apartment environments. Staff are vetted, trained in hospitality etiquette and assigned according to the household's needs.",
    scope: [
      "Daily housekeeping & tidying",
      "Laundry and ironing",
      "Kitchen assistance and light meal prep",
      "Bed-making and linen rotation",
      "Live-in or live-out arrangements",
    ],
    pricing: [
      { tier: "Part-time", description: "4 hours / day", price: "From QAR 600 / month" },
      { tier: "Full-time", description: "8 hours / day", price: "From QAR 1,200 / month" },
      { tier: "Live-in", description: "24/7 live-in housekeeper", price: "Custom arrangement" },
    ],
    faqs: [
      { q: "Are your staff background checked?", a: "Yes — we complete identity verification and reference checks." },
      { q: "Can staff cook?", a: "Yes — on request we place staff with basic cooking skills or specialized training." },
    ],
  },

  {
    id: "maintenance",
    title: "Building Maintenance",
    hero: maintenanceImg,
    short:
      "Routine repairs, preventive maintenance and facility checks to keep buildings safe and functional.",
    overview:
      "We provide on-call and scheduled maintenance for plumbing, electrical troubleshooting, carpentry, painting and general facility upkeep. Our supervisors manage quality and safety compliance for every job.",
    scope: [
      "Plumbing repairs & preventive checks",
      "Electrical troubleshooting (non-high-voltage)",
      "Carpentry, painting and minor structural repair",
      "Preventive maintenance schedules",
      "Site supervision and contractor liaison",
    ],
    pricing: [
      { tier: "Call-out", description: "One-time repair/inspection", price: "From QAR 150" },
      { tier: "Maintenance contract", description: "Periodic preventive works & checks", price: "Custom / per site" },
    ],
    faqs: [
      { q: "Do you handle major renovations?", a: "We liaise and supervise larger contractors; we can prepare BoQs and manage tendering if required." },
      { q: "What safety standards do you follow?", a: "All work follows local safety regulations and on-site risk assessment procedures." },
    ],
  },

  {
    id: "stewards",
    title: "Stewards & Staff",
    hero: stewardsImg,
    short:
      "Trained stewards for hospitality roles and professional staff to support day-to-day operations.",
    overview:
      "We recruit, vet and place hospitality staff — stewards, waitstaff, front-of-house and event support. Staff are trained in service standards and can be contracted for events or long-term roles.",
    scope: [
      "Event stewards & waitstaff",
      "Restaurant & banquet staff",
      "Front-of-house and reception support",
      "Short-term event contracts or long-term placement",
    ],
    pricing: [
      { tier: "Hourly", description: "Casual event staff", price: "From QAR 35 / hour" },
      { tier: "Fixed day", description: "Full event day rate", price: "From QAR 300 / day" },
    ],
    faqs: [
      { q: "Can you provide uniforms?", a: "Yes — optional uniform & branding can be provided for events." },
      { q: "Do staff have hospitality training?", a: "All staff receive baseline hospitality and customer service training prior to deployment." },
    ],
  },
];

export default function ServicesPage() {
  const [selected, setSelected] = useState(null);

  function openDetail(id) {
    const svc = SERVICES.find((s) => s.id === id);
    setSelected(svc);
    // prevent background scroll
    document.body.style.overflow = "hidden";
  }

  function closeDetail() {
    setSelected(null);
    document.body.style.overflow = "auto";
  }

  return (
    <div className="bg-white text-slate-900 min-h-screen py-12 px-4 sm:px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <header className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">Our Services</h1>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            Professional cleaning, housekeeping, maintenance and hospitality staff — tailored packages for homes,
            businesses and events.
          </p>
        </header>

        {/* Services grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s) => (
            <article key={s.id} className="rounded-xl border border-gray-100 shadow-sm overflow-hidden group bg-white">
              <div className="h-44 w-full overflow-hidden">
                <img
                  src={s.hero}
                  alt={s.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.short}</p>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={() => openDetail(s.id)}
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  >
                    View details
                  </button>

                  <a
                    href="tel:+97450464092"
                    className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-3 py-2 text-sm text-slate-700 hover:bg-gray-50"
                  >
                    <Phone className="w-4 h-4" /> Call
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Detail modal */}
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center px-4 py-10 sm:py-16"
            role="dialog"
            aria-modal="true"
          >
            <div className="fixed inset-0 bg-black/40" onClick={closeDetail} aria-hidden="true" />

            <div className="relative z-50 w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="flex items-start gap-4 p-4 sm:p-6 border-b border-gray-100">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold">{selected.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">{selected.overview}</p>
                </div>

                <button
                  onClick={closeDetail}
                  aria-label="Close details"
                  className="rounded-md p-2 hover:bg-gray-50"
                >
                  <X className="w-5 h-5 text-slate-700" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
                <div className="lg:col-span-2 space-y-5">
                  <div className="w-full h-56 overflow-hidden rounded-lg">
                    <img src={selected.hero} alt={selected.title} className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">What we include</h3>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
                      {selected.scope.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 text-indigo-600">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">Frequently asked questions</h3>
                    <dl className="mt-3 space-y-3 text-sm text-slate-600">
                      {selected.faqs.map((f, i) => (
                        <div key={i}>
                          <dt className="font-medium text-slate-800">{f.q}</dt>
                          <dd className="mt-1">{f.a}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <aside className="space-y-5">
                  <div className="rounded-lg border border-gray-100 p-4 bg-gray-50">
                    <h4 className="text-sm font-semibold">Pricing & packages</h4>
                    <ul className="mt-3 space-y-3 text-sm text-slate-700">
                      {selected.pricing.map((p, i) => (
                        <li key={i} className="flex flex-col gap-1">
                          <div className="flex items-center justify-between">
                            <div className="font-medium">{p.tier}</div>
                            <div className="text-indigo-600 font-semibold">{p.price}</div>
                          </div>
                          <div className="text-xs text-slate-600">{p.description}</div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg border border-gray-100 p-4">
                    <h4 className="text-sm font-semibold">Quick contact</h4>
                    <p className="mt-2 text-sm text-slate-600">For an accurate quote please request a site visit or call us.</p>

                    <div className="mt-4 flex flex-col gap-2">
                      <a href="tel:+97450464092" className="inline-flex items-center gap-2 justify-center rounded-md bg-indigo-600 text-white px-3 py-2 text-sm hover:bg-indigo-700">
                        <Phone className="w-4 h-4" /> Call +974 5046 4092
                      </a>

                      <a href="mailto:enquiry@khalifservices.com" className="inline-flex items-center gap-2 justify-center rounded-md border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">
                        <Mail className="w-4 h-4" /> enquiry@khalifservices.com
                      </a>

                      <a href="/contact" className="text-sm underline text-slate-700 mt-2">Go to full contact page</a>
                    </div>
                  </div>
                </aside>
              </div>

              <div className="border-t border-gray-100 p-4 sm:p-6 flex items-center justify-between">
                <div className="text-sm text-slate-600">Need a custom scope or multiple services? We do bundled pricing.</div>
                <div className="flex items-center gap-3">
                  <a href="tel:+97450464092" className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                    <Phone className="w-4 h-4" /> Call now
                  </a>

                  <button onClick={closeDetail} className="text-sm text-slate-700">Close</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-12 rounded-xl bg-indigo-50 border border-indigo-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Ready to start?</h3>
            <p className="text-sm text-slate-700">Request a free site visit or ask for a bundled quote — we'll respond within 24 hours.</p>
          </div>

          <div className="flex gap-3">
            <a href="/contact" className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
              <Phone className="w-4 h-4" /> Contact us
            </a>
            <a href="tel:+97450464092" className="inline-flex items-center gap-2 rounded-md border border-gray-200 px-4 py-2 text-sm text-slate-700 hover:bg-gray-50">
              <Phone className="w-4 h-4" /> Call now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
