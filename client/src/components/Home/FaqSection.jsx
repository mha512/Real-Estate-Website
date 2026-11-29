import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

const FAQS = [
  {
    q: 'How do I schedule a private property tour?',
    a: 'Open any property listing and use the Contact Agent inquiry form, or reach out via our About & Contact page. A dedicated advisor will confirm your private showing within 2 business hours.',
  },
  {
    q: 'Do you handle both residential purchases and luxury rentals?',
    a: 'Yes. You can switch seamlessly between Buy, Rent, Sold, and Agent search tabs on the homepage or visit our dedicated Buy and Rent pages.',
  },
  {
    q: 'Are commercial spaces like warehouses and offices available?',
    a: 'Yes, our portfolio includes vetted commercial warehouses, Class-A office suites, and build-ready land parcels alongside residential homes and apartments.',
  },
  {
    q: 'Can I save properties while comparing neighborhoods?',
    a: 'Click the heart icon on any property card to save it to your personal shortlist, accessible anytime from the navigation bar.',
  },
  {
    q: 'How are property valuations determined?',
    a: 'Our advisory team combines real-time comparable sales, architectural quality assessments, and local market velocity to provide transparent pricing guidance.',
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-obsidian px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Intro */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full border border-obsidian-border bg-obsidian-card px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                FAQ
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Everything you need to know about buying, leasing, and partnering with Property.
              </p>
              <Link
                to="/about#contact"
                className="mt-6 inline-flex items-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-gold-light"
              >
                Speak With An Advisor
              </Link>
            </div>

            {/* Right Accordion */}
            <div className="space-y-3 lg:col-span-7">
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian-card transition-colors hover:border-neutral-700"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="font-display text-sm font-semibold text-white sm:text-base">
                        {item.q}
                      </span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-neutral-800 text-gold">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-obsidian-border px-5 py-4 text-sm leading-relaxed text-neutral-400">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
