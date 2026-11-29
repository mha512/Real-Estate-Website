import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bath, BedDouble, Heart, Maximize2 } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { formatArea, formatPrice } from '../../utils/formatters';

export default function PropertyCard({ property, index = 0 }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favored = isFavorite(property._id);

  const imageSrc = property.images?.[0] || '/images/prop-1.jpg';
  const typeLabel =
    property.listingType === 'rent'
      ? `${property.category} for rent`
      : property.listingType === 'sold'
      ? `${property.category} • Sold`
      : `${property.category} for sale`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      whileHover={{ y: -4 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-3.5 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
    >
      {/* Image Container */}
      <Link
        to={`/properties/${property._id}`}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-neutral-100"
      >
        <img
          src={imageSrc}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top-left Listing Badge */}
        <span className="absolute left-3 top-3 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-900 backdrop-blur-sm">
          {property.listingType === 'rent' ? 'For Rent' : property.listingType === 'sold' ? 'Sold' : 'For Sale'}
        </span>

        {/* Top-right Black Price Pill (Reference 1) */}
        <span className="absolute right-3 top-3 rounded-lg bg-neutral-950/90 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm">
          {formatPrice(property.price, property.listingType)}
        </span>
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col pt-4">
        <span className="text-xs font-medium text-neutral-400">{typeLabel}</span>
        <Link to={`/properties/${property._id}`} className="mt-1 block">
          <h3 className="line-clamp-1 font-display text-base font-bold text-neutral-950 transition-colors group-hover:text-skyhero-deep">
            {property.title}
          </h3>
        </Link>
        <p className="mt-0.5 line-clamp-1 text-xs text-neutral-500">{property.address}</p>

        {/* Specs Row */}
        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs font-medium text-neutral-600">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-neutral-400" />
            {property.bedrooms > 0 ? `${property.bedrooms} Bed` : 'Commercial'}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5 text-neutral-400" />
            {property.bathrooms > 0 ? `${property.bathrooms} Bath` : '—'}
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-neutral-400" />
            {formatArea(property.areaSqFt)}
          </span>
        </div>

        {/* Bottom Actions */}
        <div className="mt-4 flex items-center gap-2.5">
          <Link
            to={`/properties/${property._id}`}
            className="flex-1 rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 text-center text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-950 hover:text-white"
          >
            More Details
          </Link>
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={() => toggleFavorite(property._id)}
            aria-label={favored ? 'Remove from favorites' : 'Add to favorites'}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
              favored
                ? 'border-rose-200 bg-rose-50 text-rose-500'
                : 'border-neutral-200 bg-white text-neutral-500 hover:border-neutral-300 hover:text-neutral-900'
            }`}
          >
            <Heart className={`h-4 w-4 ${favored ? 'fill-rose-500' : ''}`} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
