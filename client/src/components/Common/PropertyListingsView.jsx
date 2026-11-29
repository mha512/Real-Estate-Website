import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { fetchProperties } from '../../services/api';
import { useFavorites } from '../../context/FavoritesContext';
import PropertyCard from '../PropertyCard/PropertyCard';

const CATEGORIES = ['Any', 'Residential', 'Vacation Home', 'Apartment', 'Warehouse', 'Land', 'Office'];
const LOCATIONS = [
  'All Locations',
  'Miami, FL',
  'New York, NY',
  'Los Angeles, CA',
  'Seattle, WA',
  'San Francisco, CA',
  'Austin, TX',
  'Chicago, IL',
];

export default function PropertyListingsView({
  defaultListingType = 'buy',
  title,
  subtitle,
  badge,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites } = useFavorites();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(true);

  // Filter states synced with URL search params
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'Any');
  const [location, setLocation] = useState(searchParams.get('location') || 'All Locations');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [bedrooms, setBedrooms] = useState(searchParams.get('bedrooms') || '');
  const [bathrooms, setBathrooms] = useState(searchParams.get('bathrooms') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [savedOnly, setSavedOnly] = useState(searchParams.get('saved') === 'true');
  const [listingType, setListingType] = useState(
    searchParams.get('listingType') || defaultListingType
  );

  useEffect(() => {
    setListingType(searchParams.get('listingType') || defaultListingType);
    setCategory(searchParams.get('category') || 'Any');
    setLocation(searchParams.get('location') || 'All Locations');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setSearch(searchParams.get('search') || '');
    setSavedOnly(searchParams.get('saved') === 'true');
  }, [searchParams, defaultListingType]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProperties({
      listingType: savedOnly ? 'all' : listingType,
      category,
      location,
      search,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      sort,
    }).then((res) => {
      if (active) {
        setProperties(res.data || []);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [listingType, category, location, search, minPrice, maxPrice, bedrooms, bathrooms, sort, savedOnly]);

  const displayedProperties = useMemo(() => {
    if (!savedOnly) return properties;
    return properties.filter((p) => favorites.includes(p._id));
  }, [properties, savedOnly, favorites]);

  const resetFilters = () => {
    setSearch('');
    setCategory('Any');
    setLocation('All Locations');
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('');
    setBathrooms('');
    setSort('newest');
    setSavedOnly(false);
    setListingType(defaultListingType);
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-8 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-900">
              {badge}
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-neutral-600 sm:text-base">{subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 shadow-sm hover:bg-neutral-50"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-600 hover:bg-neutral-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </motion.div>

        {/* Filter Bar */}
        {showFilters && (
          <div className="mt-6 rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-sm">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
              {/* Keyword */}
              <div className="xl:col-span-2">
                <label className="block text-xs font-semibold text-neutral-500">
                  Search Keyword
                </label>
                <div className="relative mt-1.5">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Address, title, or agent..."
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-9 pr-3 text-sm text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-xs font-semibold text-neutral-500">Property Type</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-semibold text-neutral-500">Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none"
                >
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bedrooms */}
              <div>
                <label className="block text-xs font-semibold text-neutral-500">Min Bedrooms</label>
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none"
                >
                  <option value="">Any</option>
                  <option value="1">1+ Beds</option>
                  <option value="2">2+ Beds</option>
                  <option value="3">3+ Beds</option>
                  <option value="4">4+ Beds</option>
                  <option value="5">5+ Beds</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-xs font-semibold text-neutral-500">Sort By</label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-medium text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none"
                >
                  <option value="newest">Newest Listed</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="area_desc">Largest Area</option>
                </select>
              </div>
            </div>

            {/* Secondary Row: Price Min/Max, Bathrooms, Saved toggle */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder={defaultListingType === 'rent' ? 'Min $/mo' : 'Min Price ($)'}
                  className="w-36 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-neutral-900 focus:bg-white focus:outline-none"
                />
                <span className="text-neutral-400">—</span>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder={defaultListingType === 'rent' ? 'Max $/mo' : 'Max Price ($)'}
                  className="w-36 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm focus:border-neutral-900 focus:bg-white focus:outline-none"
                />
                <select
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-medium text-neutral-900 focus:border-neutral-900 focus:bg-white focus:outline-none"
                >
                  <option value="">Any Baths</option>
                  <option value="2">2+ Baths</option>
                  <option value="3">3+ Baths</option>
                  <option value="4">4+ Baths</option>
                </select>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-neutral-700">
                <input
                  type="checkbox"
                  checked={savedOnly}
                  onChange={(e) => setSavedOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-neutral-300 text-neutral-950 focus:ring-neutral-900"
                />
                Saved Favorites Only ({favorites.length})
              </label>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mt-6 flex items-center justify-between text-sm text-neutral-600">
          <p>
            Showing <span className="font-bold text-neutral-950">{displayedProperties.length}</span>{' '}
            {displayedProperties.length === 1 ? 'property' : 'properties'}
          </p>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="h-96 animate-pulse rounded-2xl border border-neutral-200 bg-white p-4"
              >
                <div className="h-52 rounded-xl bg-neutral-200" />
                <div className="mt-4 h-4 w-1/3 rounded bg-neutral-200" />
                <div className="mt-2 h-5 w-3/4 rounded bg-neutral-200" />
                <div className="mt-6 h-10 rounded-xl bg-neutral-100" />
              </div>
            ))}
          </div>
        ) : displayedProperties.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-neutral-200 bg-white p-12 text-center shadow-sm">
            <h3 className="font-display text-xl font-bold text-neutral-950">
              No matching properties found
            </h3>
            <p className="mt-2 text-sm text-neutral-500">
              Try adjusting your price range, location, or clearing active filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedProperties.map((property, idx) => (
              <PropertyCard key={property._id} property={property} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
