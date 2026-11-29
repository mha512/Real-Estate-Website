import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, ChevronDown, Heart, Menu, X } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';

const navLinks = [
  { label: 'Buy', to: '/buy' },
  { label: 'Rent', to: '/rent' },
  { label: 'Sell', to: '/about#contact' },
  { label: 'Mortgage', to: '/#vision' },
  { label: 'Agent Finder', to: '/about#team' },
  { label: 'About', to: '/about' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { favoritesCount } = useFavorites();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const transparent = isHome && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        transparent
          ? 'bg-transparent py-5 text-white'
          : 'border-b border-neutral-200/80 bg-white/95 py-3.5 text-neutral-900 shadow-sm backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
              transparent
                ? 'bg-white/20 text-white backdrop-blur-sm group-hover:bg-white/30'
                : 'bg-neutral-900 text-white group-hover:bg-neutral-800'
            }`}
          >
            <Building2 className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            Property<span className={transparent ? 'text-amber-300' : 'text-gold'}>.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-opacity hover:opacity-80 ${
                  isActive && item.to === pathname
                    ? transparent
                      ? 'underline decoration-2 underline-offset-8'
                      : 'text-neutral-950 font-semibold'
                    : transparent
                    ? 'text-white/95'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <div
            className={`flex items-center gap-1 text-sm font-medium ${
              transparent ? 'text-white/90' : 'text-neutral-700'
            }`}
          >
            <span>USA</span>
            <ChevronDown className="h-4 w-4 opacity-75" />
          </div>

          <Link
            to="/buy?saved=true"
            title="Saved Properties"
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              transparent
                ? 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
            }`}
          >
            <Heart className="h-4 w-4" />
            {favoritesCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-neutral-950">
                {favoritesCount}
              </span>
            )}
          </Link>

          <Link
            to="/about#contact"
            className="rounded-xl bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-neutral-800 active:scale-[0.98]"
          >
            Get In Touch
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/buy?saved=true"
            aria-label="Saved properties"
            className={`relative flex h-9 w-9 items-center justify-center rounded-full border ${
              transparent
                ? 'border-white/30 bg-white/10 text-white'
                : 'border-neutral-200 bg-neutral-50 text-neutral-700'
            }`}
          >
            <Heart className="h-4 w-4" />
            {favoritesCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-neutral-950">
                {favoritesCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
              transparent ? 'bg-white/15 text-white' : 'bg-neutral-100 text-neutral-900'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-neutral-200 bg-white text-neutral-900 shadow-lg lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-neutral-800 hover:bg-neutral-100"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/about#contact"
                className="mt-2 rounded-xl bg-neutral-950 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
