// src/components/pages/Contact.jsx
import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" }); // idle | sending | success | error

  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  function validate() {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.email.trim()) return "Please enter your email.";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Please enter a valid email.";
    if (!form.message.trim()) return "Please enter a message.";
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    if (err) return setStatus({ state: "error", message: err });

    setStatus({ state: "sending", message: "Sending..." });

    try {
      // Placeholder: replace with your real endpoint (Formspree / serverless / API)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to send message.");
      }

      setStatus({ state: "success", message: "Message sent — we'll be in touch shortly." });
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus({ state: "error", message: err.message || "Something went wrong." });
    }
  }

  return (
    <main className="min-h-screen bg-white text-slate-900 py-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Contact Khalif Services</h1>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto">
            Questions, quotes or staffing requests — drop us a message and we'll reply within 24 hours.
          </p>
        </header>

        {/* Split card */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left info column */}
          <aside className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="p-8 h-full flex flex-col gap-6 bg-white">
              <div className="rounded-xl p-6 text-slate-900 bg-indigo-50 border border-indigo-100">
                <h2 className="text-2xl font-bold">Office & Contact</h2>
                <p className="mt-1 text-sm text-slate-600">Fast, reliable cleaning, maintenance and staffing across Doha.</p>
              </div>

              <div className="space-y-4 px-2">
                <div className="flex items-start gap-4">
                  <div className="rounded-md bg-gray-50 p-3 border border-gray-100">
                    <MapPin className="w-6 h-6 text-slate-700" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">Location</div>
                    <div className="text-slate-600 text-sm">Doha, Qatar</div>
                  </div>
                </div>

                <a href="tel:+97450464092" className="flex items-start gap-4 hover:underline">
                  <div className="rounded-md bg-gray-50 p-3 border border-gray-100">
                    <Phone className="w-6 h-6 text-slate-700" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">Phone</div>
                    <div className="text-slate-600 text-sm">+974 5046 4092</div>
                  </div>
                </a>

                <a href="mailto:enquiry@khalifservices.com" className="flex items-start gap-4 hover:underline">
                  <div className="rounded-md bg-gray-50 p-3 border border-gray-100">
                    <Mail className="w-6 h-6 text-slate-700" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">Email</div>
                    <div className="text-slate-600 text-sm">enquiry@khalifservices.com</div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="rounded-md bg-gray-50 p-3 border border-gray-100">
                    <Clock className="w-6 h-6 text-slate-700" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-900">Business Hours</div>
                    <div className="text-slate-600 text-sm">Sun – Thu: 8:00 AM – 6:00 PM</div>
                  </div>
                </div>

                <div className="mt-4 border-t border-gray-100 pt-4">
                  <p className="text-sm text-slate-600">
                    Prefer a direct booking? Call us and we'll schedule a free site visit for an accurate quote.
                  </p>
                  <div className="mt-4 flex gap-3">
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Doha%2C+Qatar"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-md px-4 py-2 bg-white border border-gray-100 hover:shadow-sm text-sm"
                    >
                      <MapPin className="w-4 h-4 text-slate-700" /> Open map
                    </a>
                    <a href="tel:+97450464092" className="inline-flex items-center gap-2 rounded-md px-4 py-2 bg-indigo-600 text-white hover:opacity-95 text-sm">
                      <Phone className="w-4 h-4" /> Call now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right form column */}
          <section className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-2 text-slate-900">Send us a message</h3>
            <p className="text-sm text-slate-600 mb-6">Tell us about your requirement and preferred date/time.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm text-slate-700">Full name</span>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    placeholder="Jane Doe"
                    required
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-slate-700">Email</span>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-sm text-slate-700">Phone (optional)</span>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="+974 5xxx xxxx"
                />
              </label>

              <label className="block">
                <span className="text-sm text-slate-700">Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="mt-1 block w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="Describe your project, expected start date and any constraints..."
                  required
                />
              </label>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={status.state === "sending"}
                  className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                >
                  <Send className="w-4 h-4" />
                  {status.state === "sending" ? "Sending..." : "Send message"}
                </button>

                <div className="flex-1 text-sm">
                  {status.state === "success" && (
                    <div className="flex items-center gap-2 text-emerald-600">
                      <CheckCircle className="w-4 h-4" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  {status.state === "error" && (
                    <div className="flex items-center gap-2 text-rose-500">
                      <XCircle className="w-4 h-4" />
                      <span>{status.message}</span>
                    </div>
                  )}
                </div>
              </div>
            </form>

            <div className="mt-6 border-t border-gray-100 pt-4 text-xs text-slate-600">
              <div>Alternatively email us at <a href="mailto:enquiry@khalifservices.com" className="underline">enquiry@khalifservices.com</a></div>
              <div className="mt-1">Or call <a href="tel:+97450464092" className="underline">+974 5046 4092</a></div>
            </div>
          </section>
        </section>

        {/* Map strip */}
        <div className="mt-10 rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="h-64 sm:h-80 w-full bg-gray-100">
            <iframe
              title="Khalif Services - Doha map"
              src="https://www.google.com/maps?q=Doha,+Qatar&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="bg-white px-6 py-3 text-xs text-slate-600">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div>Doha, Qatar</div>
              <a href="https://www.google.com/maps/search/?api=1&query=Doha%2C+Qatar" target="_blank" rel="noreferrer" className="underline">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
