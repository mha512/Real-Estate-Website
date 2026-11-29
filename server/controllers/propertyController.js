import Property from '../models/Property.js';
import { getDbStatus } from '../config/db.js';
import { demoProperties } from '../utils/seedData.js';

// Ensure MongoDB has initial data when connected and empty
export const ensureSeeded = async () => {
  if (!getDbStatus()) return;
  const count = await Property.countDocuments();
  if (count === 0) {
    const cleanDocs = demoProperties.map(({ _id, ...rest }) => rest);
    await Property.insertMany(cleanDocs);
    console.log(`🌱 Seeded ${cleanDocs.length} properties into MongoDB.`);
  }
};

const filterDemoProperties = (query) => {
  const {
    listingType,
    category,
    location,
    search,
    minPrice,
    maxPrice,
    bedrooms,
    bathrooms,
    featured,
    project,
    sort,
  } = query;

  let results = [...demoProperties];

  if (listingType && listingType !== 'all') {
    results = results.filter((p) => p.listingType === listingType.toLowerCase());
  }
  if (category && category !== 'Any' && category !== 'all') {
    results = results.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (location && location !== 'All Locations' && location !== 'United States') {
    const locLower = location.toLowerCase();
    results = results.filter(
      (p) =>
        p.location.toLowerCase().includes(locLower) ||
        p.address.toLowerCase().includes(locLower)
    );
  }
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.agent.name.toLowerCase().includes(q)
    );
  }
  if (minPrice) {
    results = results.filter((p) => p.price >= Number(minPrice));
  }
  if (maxPrice) {
    results = results.filter((p) => p.price <= Number(maxPrice));
  }
  if (bedrooms && Number(bedrooms) > 0) {
    results = results.filter((p) => p.bedrooms >= Number(bedrooms));
  }
  if (bathrooms && Number(bathrooms) > 0) {
    results = results.filter((p) => p.bathrooms >= Number(bathrooms));
  }
  if (featured === 'true') {
    results = results.filter((p) => p.isFeatured);
  }
  if (project === 'true') {
    results = results.filter((p) => p.isCompletedProject);
  }

  switch (sort) {
    case 'price_asc':
      results.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      results.sort((a, b) => b.price - a.price);
      break;
    case 'area_desc':
      results.sort((a, b) => b.areaSqFt - a.areaSqFt);
      break;
    default:
      break;
  }

  return results;
};

export const getProperties = async (req, res) => {
  try {
    if (!getDbStatus()) {
      const data = filterDemoProperties(req.query);
      return res.json({ success: true, mode: 'demo', count: data.length, data });
    }

    const {
      listingType,
      category,
      location,
      search,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      featured,
      project,
      sort,
    } = req.query;

    const filter = {};
    if (listingType && listingType !== 'all') filter.listingType = listingType.toLowerCase();
    if (category && category !== 'Any' && category !== 'all') filter.category = category;
    if (location && location !== 'All Locations' && location !== 'United States') {
      filter.location = { $regex: location, $options: 'i' };
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { 'agent.name': { $regex: search, $options: 'i' } },
      ];
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (bedrooms && Number(bedrooms) > 0) filter.bedrooms = { $gte: Number(bedrooms) };
    if (bathrooms && Number(bathrooms) > 0) filter.bathrooms = { $gte: Number(bathrooms) };
    if (featured === 'true') filter.isFeatured = true;
    if (project === 'true') filter.isCompletedProject = true;

    let sortObj = { createdAt: -1 };
    if (sort === 'price_asc') sortObj = { price: 1 };
    if (sort === 'price_desc') sortObj = { price: -1 };
    if (sort === 'area_desc') sortObj = { areaSqFt: -1 };

    const data = await Property.find(filter).sort(sortObj);
    return res.json({ success: true, mode: 'mongodb', count: data.length, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!getDbStatus()) {
      const property = demoProperties.find((p) => p._id === id);
      if (!property) {
        return res.status(404).json({ success: false, message: 'Property not found' });
      }
      const similarProperties = demoProperties
        .filter((p) => p._id !== id && (p.category === property.category || p.listingType === property.listingType))
        .slice(0, 3);
      return res.json({ success: true, mode: 'demo', data: property, similarProperties });
    }

    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({ success: false, message: 'Property not found' });
    }
    const similarProperties = await Property.find({
      _id: { $ne: property._id },
      $or: [{ category: property.category }, { listingType: property.listingType }],
    }).limit(3);

    return res.json({ success: true, mode: 'mongodb', data: property, similarProperties });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAgents = async (req, res) => {
  try {
    const source = getDbStatus() ? await Property.find({}) : demoProperties;
    const agentMap = new Map();

    for (const prop of source) {
      if (prop.agent && !agentMap.has(prop.agent.email)) {
        agentMap.set(prop.agent.email, {
          ...prop.agent,
          specialty: prop.category,
          primaryLocation: prop.location,
        });
      }
    }

    return res.json({
      success: true,
      data: Array.from(agentMap.values()),
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
