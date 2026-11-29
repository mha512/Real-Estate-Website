import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building,
  Building2,
  ChevronLeft,
  ChevronRight,
  Home,
  MapPin,
  Palmtree,
  Warehouse,
} from 'lucide-react';

const CATEGORIES = [
  {
    name: 'Residential',
    count: '847 Properties',
    bg: 'bg-[#FDF3E7]',
    iconBg: 'text-[#B48A64]',
    icon: Home,
  },
  {
    name: 'Vacation Home',
    count: '456 Properties',
    bg: 'bg-[#EBF3FE]',
    iconBg: 'text-[#678BB8]',
    icon: Palmtree,
  },
  {
    name: 'Apartment',
    count: '1,478 Properties',
    bg: 'bg-[#FDEEEF]',
    iconBg: 'text-[#AE737D]',
    icon: Building,
  },
  {
    name: 'Warehouse',
    count: '239 Properties',
    bg: 'bg-[#FEF6E6]',
    iconBg: 'text-[#B29258]',
    icon: Warehouse,
  },
  {
    name: 'Land',
    count: '367 Properties',
    bg: 'bg-[#EBF2FE]',
    iconBg: 'text-[#6A84AE]',
    icon: MapPin,
  },
  {
    name: 'Office',
    count: '577 Properties',
    bg: 'bg-[#FCEEF2]',
    iconBg: 'text-[#A66F81]',
    icon: Building2,
  },
];

export default function CategoryCards() {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const scrollByAmount = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 280,
      behavior: 'smooth',
    });
  };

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
            Take Right Home, Anytime
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-500 sm:text-base">
            With this feature, you can easily filter your search by selecting a specific category
            that matches your interests.
          </p>
        </motion.div>

        <div className="relative mt-12">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll categories left"
            className="absolute -left-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950 text-white shadow-md transition-transform hover:scale-105 lg:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Cards Grid / Horizontal Scroller */}
          <div
            ref={scrollRef}
            className="no-scrollbar flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0"
          >
            {CATEGORIES.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.button
                  key={cat.name}
                  type="button"
                  onClick={() => navigate(`/buy?category=${encodeURIComponent(cat.name)}`)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -6 }}
                  className={`group flex min-w-[175px] flex-1 flex-col items-center justify-center rounded-2xl ${cat.bg} px-4 py-8 text-center transition-shadow hover:shadow-card lg:min-w-0`}
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/70 shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <Icon className={`h-7 w-7 ${cat.iconBg}`} strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-base font-bold text-neutral-900">{cat.name}</h3>
                  <p className="mt-1 text-xs font-medium text-neutral-500">{cat.count}</p>
                </motion.button>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll categories right"
            className="absolute -right-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950 text-white shadow-md transition-transform hover:scale-105 lg:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
