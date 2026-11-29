import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    listingType: {
      type: String,
      enum: ['buy', 'rent', 'sold'],
      default: 'buy',
      index: true,
    },
    category: {
      type: String,
      enum: ['Residential', 'Vacation Home', 'Apartment', 'Warehouse', 'Land', 'Office'],
      required: true,
      index: true,
    },
    location: { type: String, required: true, index: true },
    address: { type: String, required: true },
    bedrooms: { type: Number, default: 0 },
    bathrooms: { type: Number, default: 0 },
    areaSqFt: { type: Number, required: true },
    yearBuilt: { type: Number, default: 2023 },
    images: [{ type: String }],
    features: [{ type: String }],
    agent: {
      name: { type: String, required: true },
      role: { type: String, default: 'Senior Property Advisor' },
      phone: { type: String, required: true },
      email: { type: String, required: true },
      rating: { type: Number, default: 4.9 },
      listingsCount: { type: Number, default: 18 },
    },
    isFeatured: { type: Boolean, default: false },
    isCompletedProject: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Property = mongoose.model('Property', propertySchema);
export default Property;
