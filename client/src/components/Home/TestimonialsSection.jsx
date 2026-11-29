import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      '“Property. made our waterfront acquisition effortless. Every detail—from private tours to closing—was handled with remarkable precision.”',
    name: 'Robert Hayes',
    role: 'Homeowner, Miami FL',
    initials: 'RH',
  },
  {
    quote:
      '“The search experience and neighborhood insights saved us months. We found a sunlit architectural residence that matched every requirement.”',
    name: 'Claire Montgomery',
    role: 'Architect, Seattle WA',
    initials: 'CM',
  },
  {
    quote:
      '“Transparent valuations, responsive advisors, and curated listings you simply do not find on generic portals. Highly recommended.”',
    name: 'Daniel Brooks',
    role: 'Investor, New York NY',
    initials: 'DB',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#FAF9F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            <span className="text-gold">Stories</span> of Trust, Quality, and Commitment
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-500 sm:text-base">
            Hear from homeowners and investors who partnered with our advisory team.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-7 shadow-card"
            >
              <p className="text-sm leading-relaxed text-neutral-700">{item.quote}</p>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-5">
                <div>
                  <div className="flex gap-1 text-gold">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-gold" />
                    ))}
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-neutral-950">{item.name}</p>
                  <p className="text-xs text-neutral-500">{item.role}</p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
