import { motion } from 'framer-motion';

const PILLARS = [
  {
    num: '01',
    title: 'Commitment to Excellence',
    desc: 'Every property is vetted for architectural integrity, neighborhood growth, and long-term value.',
  },
  {
    num: '02',
    title: 'Transparent Valuations',
    desc: 'Data-backed pricing insights and clear fee structures with zero hidden surprises.',
  },
  {
    num: '03',
    title: 'Collaborative Advisory',
    desc: 'Dedicated specialists coordinate inspections, financing, and legal closing milestones.',
  },
  {
    num: '04',
    title: 'Tailored Solutions',
    desc: 'Whether buying, leasing, or investing, every search strategy is customized to your goals.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-obsidian px-6 py-14 text-white shadow-xl sm:px-12 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-xl text-center"
          >
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Why Choose <span className="text-gold">Property.</span>?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
              Combining market precision with architectural curation so you move forward with total
              confidence.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-2xl border border-obsidian-border bg-obsidian-card p-6 transition-colors hover:border-gold/50"
              >
                <span className="font-display text-2xl font-bold text-neutral-500 transition-colors group-hover:text-gold">
                  {item.num}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
