import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';

export default function CompletedProjects({ projects = [] }) {
  const displayProjects = projects.slice(0, 4);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            Expertly Completed <span className="text-gold">Projects</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-500 sm:text-base">
            A curated showcase of recently delivered architectural residences and signature estates.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {displayProjects.map((project, idx) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Link
                to={`/properties/${project._id}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-100 shadow-card"
              >
                <img
                  src={project.images?.[0] || '/images/prop-1.jpg'}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/95 p-4 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                      {project.location}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-700" />
                  </div>
                  <h3 className="mt-1 line-clamp-1 font-display text-sm font-bold text-neutral-950">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-neutral-600">
                    {formatPrice(project.price, project.listingType)}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/buy"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-neutral-950 shadow-sm transition-all hover:bg-gold-light"
          >
            Explore All Properties
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
