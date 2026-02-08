// src/components/pages/ServicesPage.jsx
import React from "react";
import { Check } from "lucide-react";
import cleaningImg from "../../assets/cleaning.png";
import housekeepingImg from "../../assets/housekeeping.png";
import maintenanceImg from "../../assets/maintenance.png";
import stewardsImg from "../../assets/stewards.png";

// Simplified services page: NO actions, NO CTAs, NO footer — only images and text visible by default
const SERVICES = [
  {
    id: "cleaning",
    title: "Cleaning Services",
    hero: cleaningImg,
    overview:
      "We deliver systematic, reliable cleaning using trained teams and safe, professional cleaning supplies. From one-off deep cleans to recurring contracts, our staff follow a site-specific checklist to ensure consistent quality.",
    scope: [
      "Deep cleaning (kitchens, bathrooms, living & common areas)",
      "Disinfection and sanitization (COVID-19 / seasonal)",
      "Carpet & upholstery steam cleaning",
      "Window cleaning (internal & reachable external)",
      "Scheduled daily / weekly / monthly maintenance plans",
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
    overview:
      "Our housekeeping service supplies trained personnel for residential or serviced apartment environments. Staff are vetted, trained in hospitality etiquette and assigned according to the household's needs.",
    scope: [
      "Daily housekeeping & tidying",
      "Laundry and ironing",
      "Kitchen assistance and light meal prep",
      "Bed-making and linen rotation",
      "Live-in or live-out arrangements",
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
    overview:
      "We provide on-call and scheduled maintenance for plumbing, electrical troubleshooting, carpentry, painting and general facility upkeep. Our supervisors manage quality and safety compliance for every job.",
    scope: [
      "Plumbing repairs & preventive checks",
      "Electrical troubleshooting (non-high-voltage)",
      "Carpentry, painting and minor structural repair",
      "Preventive maintenance schedules",
      "Site supervision and contractor liaison",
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
    overview:
      "We recruit, vet and place hospitality staff — stewards, waitstaff, front-of-house and event support. Staff are trained in service standards and can be contracted for events or long-term roles.",
    scope: [
      "Event stewards & waitstaff",
      "Restaurant & banquet staff",
      "Front-of-house and reception support",
      "Short-term event contracts or long-term placement",
    ],
    faqs: [
      { q: "Can you provide uniforms?", a: "Yes — optional uniform & branding can be provided for events." },
      { q: "Do staff have hospitality training?", a: "All staff receive baseline hospitality and customer service training prior to deployment." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white text-slate-900 min-h-screen py-12 px-4 sm:px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">Our Services</h1>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">A clear list of our services — images and all text are visible without interaction.</p>
        </header>

        <main className="space-y-16">
          {SERVICES.map((s) => (
            <section key={s.id} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-1 w-full h-72 overflow-hidden rounded-lg shadow-sm">
                <img src={s.hero} alt={s.title} className="w-full h-full object-cover" />
              </div>

              <div className="lg:col-span-2">
                <h2 className="text-2xl font-semibold">{s.title}</h2>
                <p className="mt-2 text-slate-600">{s.overview}</p>

                <div className="mt-4">
                  <h3 className="font-medium">What we include</h3>
                  <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
                    {s.scope.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 mt-1 text-indigo-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <h3 className="font-medium">Frequently asked questions</h3>
                  <dl className="mt-2 space-y-2 text-sm text-slate-600">
                    {s.faqs.map((f, i) => (
                      <div key={i}>
                        <dt className="font-medium text-slate-800">{f.q}</dt>
                        <dd>{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
