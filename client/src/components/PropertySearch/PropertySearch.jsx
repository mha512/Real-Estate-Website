import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Search } from 'lucide-react';

const TABS = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'sold', label: 'Sold' },
  { id: 'agent', label: 'Agent' },
];

const PROPERTY_TYPES = [
  'Any',
  'Residential',
  'Vacation Home',
  'Apartment',
  'Warehouse',
  'Land',
  'Office',
];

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

const BUY_PRICE_RANGES = [
  { label: 'Minimum - Maximum', min: '', max: '' },
  { label: 'Under $750,000', min: '', max: '750000' },
  { label: '$750,000 - $1,500,000', min: '750000', max: '1500000' },
  { label: '$1,500,000 - $2,500,000', min: '1500000', max: '2500000' },
  { label: '$2,500,000+', min: '2500000', max: '' },
];

const RENT_PRICE_RANGES = [
  { label: 'Minimum - Maximum', min: '', max: '' },
  { label: 'Under $4,500 / mo', min: '', max: '4500' },
  { label: '$4,500 - $7,000 / mo', min: '4500', max: '7000' },
  { label: '$7,000+ / mo', min: '7000', max: '' },
];

export default function PropertySearch() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('buy');
  const [propertyType, setPropertyType] = useState('Any');
  const [location, setLocation] = useState('All Locations');
  const [priceIdx, setPriceIdx] = useState(0);
  const [agentQuery, setAgentQuery] = useState('');

  const priceRanges = activeTab === 'rent' ? RENT_PRICE_RANGES : BUY_PRICE_RANGES;

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setPriceIdx(0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'agent') {
      const params = new URLSearchParams();
      if (agentQuery.trim()) params.set('search', agentQuery.trim());
      if (location !== 'All Locations') params.set('location', location);
      navigate(`/buy?${params.toString()}`);
      return;
    }

    const params = new URLSearchParams();
    if (propertyType !== 'Any') params.set('category', propertyType);
    if (location !== 'All Locations') params.set('location', location);

    const selectedPrice = priceRanges[priceIdx] || priceRanges[0];
    if (selectedPrice.min) params.set('minPrice', selectedPrice.min);
    if (selectedPrice.max) params.set('maxPrice', selectedPrice.max);

    if (activeTab === 'rent') {
      navigate(`/rent?${params.toString()}`);
    } else if (activeTab === 'sold') {
      params.set('listingType', 'sold');
      navigate(`/buy?${params.toString()}`);
    } else {
      navigate(`/buy?${params.toString()}`);
    }
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-t-2xl bg-white px-3 pt-2 shadow-sm">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`relative px-5 py-2.5 text-sm font-semibold transition-colors sm:px-7 ${
                  isActive ? 'text-neutral-950' : 'text-neutral-400 hover:text-neutral-700'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-neutral-950" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Search Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white p-4 shadow-search sm:rounded-3xl sm:p-5"
      >
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12 md:gap-2">
          {activeTab === 'agent' ? (
            <>
              <div className="md:col-span-5 md:border-r md:border-neutral-200 md:px-4">
                <label className="block text-xs font-medium text-neutral-400">
                  Agent Name or Specialty
                </label>
                <input
                  type="text"
                  value={agentQuery}
                  onChange={(e) => setAgentQuery(e.target.value)}
                  placeholder="e.g. Elena Vance, Luxury Villa..."
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-neutral-900 placeholder:font-normal placeholder:text-neutral-400 focus:outline-none"
                />
              </div>
              <div className="md:col-span-4 md:px-4">
                <label className="block text-xs font-medium text-neutral-400">Location</label>
                <div className="relative mt-1">
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full appearance-none bg-transparent pr-6 text-sm font-semibold text-neutral-900 focus:outline-none"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Property Type */}
              <div className="md:col-span-3 md:border-r md:border-neutral-200 md:px-4">
                <label className="block text-xs font-medium text-neutral-400">
                  Property Type
                </label>
                <div className="relative mt-1">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full appearance-none bg-transparent pr-6 text-sm font-semibold text-neutral-900 focus:outline-none"
                  >
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                </div>
              </div>

              {/* Location */}
              <div className="md:col-span-3 md:border-r md:border-neutral-200 md:px-4">
                <label className="block text-xs font-medium text-neutral-400">Location</label>
                <div className="relative mt-1">
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full appearance-none bg-transparent pr-6 text-sm font-semibold text-neutral-900 focus:outline-none"
                  >
                    {LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                </div>
              </div>

              {/* Price Range */}
              <div className="md:col-span-3 md:px-4">
                <label className="block text-xs font-medium text-neutral-400">Price Range</label>
                <div className="relative mt-1">
                  <select
                    value={priceIdx}
                    onChange={(e) => setPriceIdx(Number(e.target.value))}
                    className="w-full appearance-none bg-transparent pr-6 text-sm font-semibold text-neutral-900 focus:outline-none"
                  >
                    {priceRanges.map((range, idx) => (
                      <option key={range.label} value={idx}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                </div>
              </div>
            </>
          )}

          {/* Black Search Button */}
          <div className="md:col-span-3 md:pl-2">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-neutral-800 active:scale-[0.98]"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
