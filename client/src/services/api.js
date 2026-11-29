const API_BASE = import.meta.env.VITE_API_URL || '/api';

// Local fallback data if backend is offline during static preview
const FALLBACK_PROPERTIES = [
  {
    _id: 'prop-101',
    title: 'Azure Cove Waterfront Villa',
    description:
      'An architectural waterfront sanctuary featuring floor-to-ceiling low-iron glass, private deep-water dock, infinity-edge pool, and expansive sunlit terraces overlooking the bay.',
    price: 1850000,
    listingType: 'buy',
    category: 'Residential',
    location: 'Miami, FL',
    address: '410 Biscayne Bay Drive, Miami, FL 33131',
    bedrooms: 5,
    bathrooms: 4,
    areaSqFt: 4280,
    yearBuilt: 2024,
    images: ['/images/prop-1.jpg', '/images/vision-banner.jpg', '/images/prop-4.jpg'],
    features: ['Private Deep-Water Dock', 'Infinity Edge Pool', 'Smart Home Automation', 'Chef’s Quartzite Kitchen'],
    agent: {
      name: 'Elena Vance',
      role: 'Principal Luxury Advisor',
      phone: '+1 (305) 555-0192',
      email: 'elena.vance@propertyestate.com',
      rating: 4.9,
      listingsCount: 24,
    },
    isFeatured: true,
    isCompletedProject: true,
  },
  {
    _id: 'prop-102',
    title: 'Cedar Ridge Glass Retreat',
    description:
      'Tucked among mature evergreens, this warm cedar and architectural glass residence blends organic textures with crisp modernist lines.',
    price: 945000,
    listingType: 'buy',
    category: 'Vacation Home',
    location: 'Seattle, WA',
    address: '1180 Evergreen Point Rd, Bellevue, WA 98004',
    bedrooms: 4,
    bathrooms: 3,
    areaSqFt: 3120,
    yearBuilt: 2023,
    images: ['/images/prop-5.jpg', '/images/prop-3.jpg', '/images/prop-4.jpg'],
    features: ['Cedar & Glass Facade', 'Radiant Heated Floors', 'Outdoor Fire Lounge', 'Private Spa Terrace'],
    agent: {
      name: 'Marcus Sterling',
      role: 'Senior Architectural Specialist',
      phone: '+1 (206) 555-0148',
      email: 'marcus.sterling@propertyestate.com',
      rating: 4.9,
      listingsCount: 19,
    },
    isFeatured: true,
    isCompletedProject: true,
  },
  {
    _id: 'prop-103',
    title: 'The Solis Minimalist Residence',
    description:
      'Crafted from board-formed concrete, warm teak, and expansive glazing, The Solis offers museum-grade lighting and a sculpted courtyard garden.',
    price: 1420000,
    listingType: 'buy',
    category: 'Residential',
    location: 'Los Angeles, CA',
    address: '8922 Sunset Crest Blvd, Los Angeles, CA 90069',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3650,
    yearBuilt: 2024,
    images: ['/images/prop-3.jpg', '/images/vision-banner.jpg', '/images/prop-1.jpg'],
    features: ['Architectural Concrete & Teak', '200-Bottle Wine Cellar', 'Zero-Edge Courtyard Pool'],
    agent: {
      name: 'Sophia Chen',
      role: 'Managing Partner',
      phone: '+1 (310) 555-0174',
      email: 'sophia.chen@propertyestate.com',
      rating: 5.0,
      listingsCount: 31,
    },
    isFeatured: true,
    isCompletedProject: true,
  },
  {
    _id: 'prop-104',
    title: 'Madison Gallery Sky Apartment',
    description:
      'Sun-drenched corner residence with wide-plank European oak flooring, bespoke architectural lighting, and full-service concierge amenities.',
    price: 685000,
    listingType: 'buy',
    category: 'Apartment',
    location: 'New York, NY',
    address: '245 E 58th Street, Apt 18B, New York, NY 10022',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1640,
    yearBuilt: 2022,
    images: ['/images/prop-4.jpg', '/images/prop-1.jpg', '/images/prop-3.jpg'],
    features: ['24/7 Doorman & Concierge', 'European Oak Flooring', 'Private Residents Lounge'],
    agent: {
      name: 'David Thorne',
      role: 'Urban Residential Director',
      phone: '+1 (212) 555-0133',
      email: 'david.thorne@propertyestate.com',
      rating: 4.8,
      listingsCount: 27,
    },
    isFeatured: true,
    isCompletedProject: false,
  },
  {
    _id: 'prop-105',
    title: 'Travertine Horizon Estate',
    description:
      'A landmark hillside estate engineered with precision travertine stonework, cantilevered terraces, and panoramic coastal views.',
    price: 2950000,
    listingType: 'buy',
    category: 'Residential',
    location: 'San Francisco, CA',
    address: '740 Pacific Heights Terrace, San Francisco, CA 94115',
    bedrooms: 6,
    bathrooms: 5,
    areaSqFt: 5400,
    yearBuilt: 2024,
    images: ['/images/vision-banner.jpg', '/images/prop-3.jpg', '/images/prop-1.jpg'],
    features: ['Cantilevered View Terrace', 'Detached Guest Pavilion', 'Private Sauna & Plunge'],
    agent: {
      name: 'Sophia Chen',
      role: 'Managing Partner',
      phone: '+1 (310) 555-0174',
      email: 'sophia.chen@propertyestate.com',
      rating: 5.0,
      listingsCount: 31,
    },
    isFeatured: true,
    isCompletedProject: true,
  },
  {
    _id: 'prop-106',
    title: 'Soho Atelier Loft Suite',
    description:
      'Available for long-term lease: an expansive designer loft featuring sunlit living spaces and custom walnut built-ins.',
    price: 4800,
    listingType: 'rent',
    category: 'Apartment',
    location: 'New York, NY',
    address: '112 Mercer Street, Suite 5A, New York, NY 10012',
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1520,
    yearBuilt: 2021,
    images: ['/images/prop-4.jpg', '/images/prop-5.jpg'],
    features: ['12-Foot Timber Ceilings', 'Keyed Elevator Entry', 'High-Speed Fiber Included'],
    agent: {
      name: 'David Thorne',
      role: 'Urban Residential Director',
      phone: '+1 (212) 555-0133',
      email: 'david.thorne@propertyestate.com',
      rating: 4.8,
      listingsCount: 27,
    },
    isFeatured: true,
    isCompletedProject: false,
  },
];

function applyLocalFilters(list, params = {}) {
  let res = [...list];
  if (params.listingType && params.listingType !== 'all') {
    res = res.filter((p) => p.listingType === params.listingType);
  }
  if (params.category && params.category !== 'Any' && params.category !== 'all') {
    res = res.filter((p) => p.category.toLowerCase() === params.category.toLowerCase());
  }
  if (params.location && params.location !== 'All Locations' && params.location !== 'United States') {
    const l = params.location.toLowerCase();
    res = res.filter((p) => p.location.toLowerCase().includes(l) || p.address.toLowerCase().includes(l));
  }
  if (params.search) {
    const q = params.search.toLowerCase();
    res = res.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }
  if (params.minPrice) res = res.filter((p) => p.price >= Number(params.minPrice));
  if (params.maxPrice) res = res.filter((p) => p.price <= Number(params.maxPrice));
  if (params.bedrooms && Number(params.bedrooms) > 0) res = res.filter((p) => p.bedrooms >= Number(params.bedrooms));
  if (params.bathrooms && Number(params.bathrooms) > 0) res = res.filter((p) => p.bathrooms >= Number(params.bathrooms));
  if (params.featured === 'true') res = res.filter((p) => p.isFeatured);
  if (params.project === 'true') res = res.filter((p) => p.isCompletedProject);

  if (params.sort === 'price_asc') res.sort((a, b) => a.price - b.price);
  if (params.sort === 'price_desc') res.sort((a, b) => b.price - a.price);
  if (params.sort === 'area_desc') res.sort((a, b) => b.areaSqFt - a.areaSqFt);
  return res;
}

export async function fetchProperties(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, value);
    }
  });

  try {
    const res = await fetch(`${API_BASE}/properties?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch properties');
    return await res.json();
  } catch {
    const data = applyLocalFilters(FALLBACK_PROPERTIES, params);
    return { success: true, mode: 'local-fallback', count: data.length, data };
  }
}

export async function fetchPropertyById(id) {
  try {
    const res = await fetch(`${API_BASE}/properties/${id}`);
    if (!res.ok) throw new Error('Property not found');
    return await res.json();
  } catch {
    const property = FALLBACK_PROPERTIES.find((p) => p._id === id) || FALLBACK_PROPERTIES[0];
    const similarProperties = FALLBACK_PROPERTIES.filter((p) => p._id !== property._id).slice(0, 3);
    return { success: true, mode: 'local-fallback', data: property, similarProperties };
  }
}

export async function submitInquiry(payload) {
  try {
    const res = await fetch(`${API_BASE}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Submission failed');
    return data;
  } catch (err) {
    // Graceful demo confirmation if backend is not started
    if (err.message === 'Failed to fetch') {
      return {
        success: true,
        mode: 'local-fallback',
        message: 'Your inquiry has been recorded! Start the Express server to persist to MongoDB.',
      };
    }
    throw err;
  }
}
