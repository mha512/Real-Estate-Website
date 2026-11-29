import { Link } from 'react-router-dom';
import { Building2, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white pt-16 pb-10 text-neutral-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 text-neutral-950">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-950 text-white">
                <Building2 className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                Property<span className="text-gold">.</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              Curating architectural residences, luxury estates, and commercial spaces with
              precision, transparency, and white-glove advisory.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-neutral-950">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-neutral-950 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/buy" className="hover:text-neutral-950 transition-colors">
                  Buy Properties
                </Link>
              </li>
              <li>
                <Link to="/rent" className="hover:text-neutral-950 transition-colors">
                  Rent Properties
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-neutral-950 transition-colors">
                  About &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-neutral-950">
              Property Types
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {['Residential', 'Vacation Home', 'Apartment', 'Warehouse', 'Land', 'Office'].map(
                (cat) => (
                  <li key={cat}>
                    <Link
                      to={`/buy?category=${encodeURIComponent(cat)}`}
                      className="hover:text-neutral-950 transition-colors"
                    >
                      {cat}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-neutral-950">
              Headquarters
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>450 Park Avenue, Suite 2200, New York, NY 10022</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>+1 (212) 555-0199</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>advisory@propertyestate.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-8 text-xs text-neutral-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Property. Real Estate Group. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-neutral-700">
              Privacy Policy
            </Link>
            <Link to="/about" className="hover:text-neutral-700">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
