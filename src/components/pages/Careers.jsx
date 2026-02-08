// src/components/pages/CareerPage.jsx
import React from "react";
import { CheckCircle } from "lucide-react";

// Structured job groups and roles (uses user's provided format). Roles marked with `open: true` show an OPEN badge.
const JOB_GROUPS = [
  {
    title: "Management & Administrative Roles",
    roles: [
      { title: "Facility Manager / Director Facilities Management" },
      { title: "Business Development Manager (Facility Management)" },
      { title: "Sales Manager (Facility & Property Management Services)" },
      { title: "Operations Manager" },
      { title: "Procurement Specialist / Officer" },
      { title: "Logistics Coordinator" },
    ],
  },

  {
    title: "Supervisory & Operational Roles",
    roles: [
      { title: "Facilities Supervisor" },
      { title: "Maintenance Supervisor", open: true },
      { title: "Electrical Supervisor", open: true },
      { title: "Facilities Coordinator" },
      { title: "Maintenance Planner" },
    ],
  },

  {
    title: "Specialized Cleaning Roles",
    roles: [
      { title: "Car Washer / Car Cleaner (Interior & Exterior)" },
      { title: "Female Cleaner (medical or certain commercial settings)", open: true },
    ],
  },

  {
    title: "Other Related Roles",
    roles: [
      { title: "Tea Boy/Girl/Tea Worker (light cleaning duties & serving tea)", open: true },
      { title: "Office Boys", open: true },
      { title: "Gardeners", open: true },
      { title: "Maids, Nannies, Baby Sitters, On Call Cleaners", open: true },
      { title: "Hygiene Expert (cleaning services / cleaning supplies)" },
    ],
  },

  {
    title: "Technical & Engineering Roles",
    roles: [
      { title: "Facility Maintenance Engineer" },
      { title: "MEP Engineer" },
      { title: "Electrical Engineer / Supervisor" },
      { title: "Mechanical Engineer / Supervisor" },
      { title: "Civil Engineer / Supervisor" },
      { title: "BMS Operator" },
      { title: "Maintenance Technician (Electrical, Mechanical)", open: true },
      { title: "HVAC Technician", open: true },
      { title: "ELV Technician", open: true },
      { title: "Plumbers", open: true },
      { title: "Painters", open: true },
    ],
  },

  {
    title: "Hospitality & Housekeeping Roles",
    roles: [
      { title: "Housekeeping Attendant (Room Attendant)", open: true },
      { title: "Housekeeping Supervisor / Team Leader", open: true },
      { title: "Hotel Cleanliness Expert / Supervisor", open: true },
      { title: "Laundry Attendant / Valet" },
      { title: "Resort Cleaner" },
    ],
  },

  {
    title: "General Cleaning & Facility Management Roles",
    roles: [
      { title: "Cleaner (restaurants, offices, public spaces)", open: true },
      { title: "Housekeeping Staff / Cleaners", open: true },
      { title: "General Cleaner", open: true },
    ],
  },

  {
    title: "Facility Management & Cleaning Services Staff",
    roles: [
      { title: "Outdoor Sales Representative (Hygiene & Disposable Supplies)", open: true },
    ],
  },
];

export default function CareerPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 py-12 px-4 sm:px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">Careers & Open Roles</h1>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">Below is a structured listing of roles we typically recruit for. Roles marked <span className="font-semibold">OPEN</span> are actively being recruited for.</p>
        </header>

        <main className="space-y-10">
          {JOB_GROUPS.map((group, gi) => (
            <section key={gi} id={group.title.replace(/\s+/g, "-").toLowerCase()}>
              <h2 className="text-2xl font-semibold mb-4">{group.title}</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.roles.map((r, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg border border-gray-100 bg-gray-50">
                    <div className="mt-1">
                      <CheckCircle className="w-5 h-5 text-indigo-600" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 justify-between">
                        <div className="text-sm md:text-base font-medium text-slate-900">{r.title}</div>
                        {r.open && (
                          <div className="text-xs font-semibold text-white bg-green-600 px-2 py-1 rounded">OPEN</div>
                        )}
                      </div>

                      {/* optional description area - placeholder for future use */}
                      {/* <div className="text-sm text-slate-600 mt-1">Short note or location specifics can go here.</div> */}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </main>

        {/* minimal CSS for visual rhythm and print friendliness */}
        <style>{`
          @media (min-width: 768px) {
            main { padding: 8px 0; }
          }

          /* print-friendly: reduce colors and remove shadows */
          @media print {
            .rounded-lg, .shadow-sm { box-shadow: none !important; border-radius: 0 !important; }
            .bg-gray-50 { background: transparent !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
