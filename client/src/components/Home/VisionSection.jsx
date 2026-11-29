import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';

export default function VisionSection() {
  return (
    <section id="vision" className="bg-[#FAF9F6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading inspired by Reference 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-amber-300/70 bg-amber-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800">
              Architectural Advisory
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight text-neutral-950 sm:text-5xl">
              Shaping Your <span className="text-gold">Vision</span>
              <br />
              With <span className="text-gold">Precision</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              Delivering bespoke real estate advisory and curated architectural properties rooted in
              craftsmanship, transparency, and enduring value.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/buy"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-neutral-950 shadow-sm transition-all hover:bg-gold-light"
              >
                Explore Properties
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100"
              >
                Our Story
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Large Sculpted Banner Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative mt-10 overflow-hidden rounded-3xl shadow-card"
        >
          <div className="aspect-[16/9] max-h-[480px] w-full overflow-hidden">
            <img
              src="/images/vision-banner.jpg"
              alt="Luxury travertine and glass architectural estate at golden hour"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Floating Rating Pill */}
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6">
            <div className="flex items-center gap-1 text-gold">
              <Star className="h-4 w-4 fill-gold" />
              <span className="font-display text-sm font-bold text-neutral-950">4.9</span>
            </div>
            <div className="h-4 w-px bg-neutral-200" />
            <div className="flex -space-x-2">
              {['EV', 'MS', 'SC'].map((initials) => (
                <span
                  key={initials}
                  className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-neutral-900 text-[10px] font-bold text-white"
                >
                  {initials}
                </span>
              ))}
            </div>
            <span className="hidden text-xs font-medium text-neutral-600 sm:inline">
              2,400+ Happy Homeowners
            </span>
          </div>
        </motion.div>

        {/* What We Stand For — 3-Column Editorial Grid */}
        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-block rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-neutral-700">
              About Property.
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
              What We Stand For
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              At Property., we bring together architectural intelligence, hyper-local market data,
              and dedicated client advocacy to deliver seamless acquisitions and sales across
              premier neighborhoods.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 font-display text-xs font-bold text-gold">
                SC
              </div>
              <div>
                <p className="text-sm font-bold text-neutral-950">Sophia Chen</p>
                <p className="text-xs text-neutral-500">Managing Partner &amp; Founder</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-3xl shadow-card">
              <img
                src="/images/prop-4.jpg"
                alt="Warm minimalist interior living room"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-sm">
              <h4 className="font-display text-lg font-bold text-neutral-950">Our Mission</h4>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                To elevate the property journey with verified listings, architectural insight, and
                transparent guidance from first tour to closing table.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-sm">
              <h4 className="font-display text-lg font-bold text-neutral-950">Our Vision</h4>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                To be the most trusted real estate partner for discerning buyers, renters, and
                investors seeking spaces built to inspire.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
