import { motion } from 'framer-motion';
import PropertySearch from '../PropertySearch/PropertySearch';

export default function Hero() {
  return (
    <section className="relative flex min-h-[640px] items-center justify-center overflow-hidden bg-skyhero pt-24 pb-20 sm:min-h-[680px] lg:min-h-[720px]">
      {/* Reference 1 Blue Sky + Twin Houses Background */}
      <img
        src="/images/hero-houses.jpg"
        alt="Modern residential homes under a bright blue sky"
        className="absolute inset-0 h-full w-full object-cover object-bottom"
      />

      {/* Subtle top-to-bottom sky gradient for crisp text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#5E93E6]/75 via-[#74A4ED]/45 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl"
        >
          <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
            Find Perfect Home With Real Estate Property
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg">
            Welcome to our real estate website, where we aim to provide you with the best possible
            experience in buying, renting, or selling your property.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12"
        >
          <PropertySearch />
        </motion.div>
      </div>
    </section>
  );
}
