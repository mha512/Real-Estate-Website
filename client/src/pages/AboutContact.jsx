import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Building2, Clock, Mail, MapPin, Phone, ShieldCheck, Users } from 'lucide-react';
import { submitInquiry } from '../services/api';

const TEAM = [
  {
    name: 'Sophia Chen',
    role: 'Managing Partner & Founder',
    location: 'San Francisco & Los Angeles',
    initials: 'SC',
  },
  {
    name: 'Elena Vance',
    role: 'Principal Luxury Advisor',
    location: 'Miami & Coastal Estates',
    initials: 'EV',
  },
  {
    name: 'Marcus Sterling',
    role: 'Senior Architectural Specialist',
    location: 'Seattle & Austin',
    initials: 'MS',
  },
  {
    name: 'David Thorne',
    role: 'Urban Residential Director',
    location: 'New York & Chicago',
    initials: 'DT',
  },
];

export default function AboutContact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Buy / Sell Consultation',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await submitInquiry({ type: 'contact', ...form });
      setStatus({ ok: true, text: res.message });
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: 'Buy / Sell Consultation',
        message: '',
      });
    } catch (err) {
      setStatus({ ok: false, text: err.message || 'Unable to send message.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Brand Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-900">
              About Property.
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-5xl">
              Redefining Modern Real Estate With <span className="text-gold">Precision</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-neutral-600">
              Founded on architectural appreciation and transparent advisory, Property. connects
              discerning buyers, tenants, and investors with standout residential and commercial
              spaces across the United States.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-neutral-200 pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">$2.4B+</p>
                <p className="mt-1 text-xs text-neutral-500">Closed Volume</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">3,900+</p>
                <p className="mt-1 text-xs text-neutral-500">Curated Listings</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">4.9/5</p>
                <p className="mt-1 text-xs text-neutral-500">Client Rating</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl shadow-card">
              <img
                src="/images/vision-banner.jpg"
                alt="Architectural luxury estate"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </motion.section>

        {/* Mission, Vision & Why Choose Us */}
        <section className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-gold-dark">
              <Building2 className="h-5 w-5" />
            </span>
            <h2 className="mt-5 font-display text-xl font-bold text-neutral-950">Our Mission</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
              Deliver verified property data, architectural curation, and white-glove representation
              that simplifies every transaction.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-gold-dark">
              <Award className="h-5 w-5" />
            </span>
            <h2 className="mt-5 font-display text-xl font-bold text-neutral-950">Our Vision</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
              Set the benchmark for modern real estate advisory—where digital clarity meets deep
              human expertise.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-gold-dark">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="mt-5 font-display text-xl font-bold text-neutral-950">Why Choose Us</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
              Dedicated neighborhood specialists, off-market access, and zero-compromise advocacy
              from first tour to closing.
            </p>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="mt-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-dark">
                <Users className="h-4 w-4" />
                Leadership &amp; Advisors
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-neutral-950">
                Meet Our Advisory Team
              </h2>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-card"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-obsidian font-display text-lg font-bold text-gold">
                  {member.initials}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-neutral-950">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-gold-dark">{member.role}</p>
                <p className="mt-2 text-xs text-neutral-500">{member.location}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section & Map */}
        <section id="contact" className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Info & Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-obsidian p-8 text-white shadow-card">
              <h2 className="font-display text-2xl font-bold">Get In Touch</h2>
              <p className="mt-2 text-sm text-neutral-400">
                Planning to buy, sell, or lease? Connect with our headquarters or schedule a
                private consultation.
              </p>

              <div className="mt-6 space-y-4 text-sm text-neutral-300">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-semibold text-white">New York Headquarters</p>
                    <p className="text-neutral-400">450 Park Avenue, Suite 2200, New York, NY</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-semibold text-white">Direct Line</p>
                    <p className="text-neutral-400">+1 (212) 555-0199</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="text-neutral-400">advisory@propertyestate.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-semibold text-white">Advisory Hours</p>
                    <p className="text-neutral-400">Mon – Sat: 8:30 AM – 7:00 PM EST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Location Map */}
            <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
              <iframe
                title="Property Headquarters Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-73.977%2C40.758%2C-73.967%2C40.766&layer=mapnik"
                className="h-60 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-card lg:col-span-7"
          >
            <h2 className="font-display text-2xl font-bold text-neutral-950">Send Us a Message</h2>
            <p className="mt-1.5 text-sm text-neutral-500">
              Fill out the form below and an advisor will respond within one business day.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-neutral-600">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Carter"
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm focus:border-neutral-950 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-600">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm focus:border-neutral-950 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-600">Phone Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm focus:border-neutral-950 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-600">Inquiry Topic</label>
                <select
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm font-medium focus:border-neutral-950 focus:bg-white focus:outline-none"
                >
                  <option>Buy / Sell Consultation</option>
                  <option>Luxury Rental Inquiry</option>
                  <option>Commercial &amp; Warehouse</option>
                  <option>List My Property</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-neutral-600">Message</label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your ideal property, timeline, or preferred neighborhood..."
                className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm focus:border-neutral-950 focus:bg-white focus:outline-none"
              />
            </div>

            {status && (
              <div
                className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${
                  status.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 rounded-xl bg-neutral-950 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
