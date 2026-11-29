import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  CheckCircle2,
  Heart,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Star,
} from 'lucide-react';
import { fetchPropertyById, submitInquiry } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import { formatArea, formatPrice } from '../utils/formatters';
import PropertyCard from '../components/PropertyCard/PropertyCard';

export default function PropertyDetails() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [property, setProperty] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setLoading(true);
    setActiveImage(0);
    setFeedback(null);

    fetchPropertyById(id).then((res) => {
      if (res?.data) {
        setProperty(res.data);
        setSimilar(res.similarProperties || []);
        setForm((prev) => ({
          ...prev,
          message: `Hi ${res.data.agent?.name || 'Advisor'}, I would like to schedule a private viewing for "${res.data.title}".`,
        }));
      }
      setLoading(false);
    });
  }, [id]);

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    if (!property) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await submitInquiry({
        type: 'property',
        propertyId: property._id,
        propertyTitle: property.title,
        ...form,
      });
      setFeedback({ ok: true, text: res.message });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setFeedback({ ok: false, text: err.message || 'Could not send inquiry.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-[420px] animate-pulse rounded-3xl bg-neutral-200" />
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] pt-32 text-center">
        <h1 className="font-display text-2xl font-bold text-neutral-950">Property Not Found</h1>
        <Link to="/buy" className="mt-4 inline-block text-sm font-semibold text-gold-dark underline">
          Back to Listings
        </Link>
      </div>
    );
  }

  const images = property.images?.length ? property.images : ['/images/prop-1.jpg'];
  const favored = isFavorite(property._id);

  return (
    <div className="min-h-screen bg-[#FAF9F6] pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          to={property.listingType === 'rent' ? '/rent' : '/buy'}
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 transition-colors hover:text-neutral-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {property.listingType === 'rent' ? 'Rentals' : 'Properties'}
        </Link>

        {/* Title & Price Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-neutral-950 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                {property.listingType === 'rent'
                  ? 'For Rent'
                  : property.listingType === 'sold'
                  ? 'Sold'
                  : 'For Sale'}
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                {property.category}
              </span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              {property.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-neutral-600">
              <MapPin className="h-4 w-4 text-gold" />
              {property.address}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-left md:text-right">
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                {property.listingType === 'rent' ? 'Monthly Lease' : 'Asking Price'}
              </p>
              <p className="font-display text-3xl font-bold text-neutral-950">
                {formatPrice(property.price, property.listingType)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleFavorite(property._id)}
              aria-label="Toggle favorite"
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                favored
                  ? 'border-rose-200 bg-rose-50 text-rose-500'
                  : 'border-neutral-200 bg-white text-neutral-600 hover:text-neutral-950'
              }`}
            >
              <Heart className={`h-5 w-5 ${favored ? 'fill-rose-500' : ''}`} />
            </button>
          </div>
        </motion.div>

        {/* Image Gallery */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl bg-neutral-200 shadow-card lg:col-span-9">
            <img
              src={images[activeImage]}
              alt={`${property.title} view ${activeImage + 1}`}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="flex gap-3 overflow-x-auto lg:col-span-3 lg:flex-col lg:overflow-visible">
            {images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`relative min-w-[120px] overflow-hidden rounded-2xl border-2 transition-all lg:min-w-0 lg:flex-1 ${
                  activeImage === idx
                    ? 'border-neutral-950 shadow-md'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="h-28 w-full object-cover lg:h-full" />
              </button>
            ))}
          </div>
        </div>

        {/* Content & Agent Sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-8 lg:col-span-8">
            {/* Key Specs */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:grid-cols-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700">
                  <BedDouble className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-neutral-400">Bedrooms</p>
                  <p className="font-display text-base font-bold text-neutral-950">
                    {property.bedrooms > 0 ? property.bedrooms : 'N/A'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700">
                  <Bath className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-neutral-400">Bathrooms</p>
                  <p className="font-display text-base font-bold text-neutral-950">
                    {property.bathrooms > 0 ? property.bathrooms : 'N/A'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700">
                  <Maximize2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-neutral-400">Living Area</p>
                  <p className="font-display text-base font-bold text-neutral-950">
                    {formatArea(property.areaSqFt)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700">
                  <Calendar className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-neutral-400">Year Built</p>
                  <p className="font-display text-base font-bold text-neutral-950">
                    {property.yearBuilt || 2024}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm">
              <h2 className="font-display text-xl font-bold text-neutral-950">
                About This Property
              </h2>
              <p className="mt-4 leading-relaxed text-neutral-600">{property.description}</p>
            </div>

            {/* Features & Amenities */}
            {property.features?.length > 0 && (
              <div className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm">
                <h2 className="font-display text-xl font-bold text-neutral-950">
                  Features &amp; Amenities
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {property.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 rounded-xl bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-neutral-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Agent Card + Inquiry Form */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {/* Agent Card */}
              <div className="rounded-2xl border border-neutral-200 bg-obsidian p-6 text-white shadow-card">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold font-display text-lg font-bold text-neutral-950">
                    {property.agent?.name
                      ?.split(' ')
                      .map((n) => n[0])
                      .join('') || 'EV'}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold">{property.agent?.name}</h3>
                    <p className="text-xs text-neutral-400">{property.agent?.role}</p>
                    <div className="mt-1 flex items-center gap-1 text-xs text-gold">
                      <Star className="h-3.5 w-3.5 fill-gold" />
                      <span>{property.agent?.rating || 4.9} Advisor Rating</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t border-obsidian-border pt-4 text-xs text-neutral-300">
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-gold" />
                    {property.agent?.phone}
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-gold" />
                    {property.agent?.email}
                  </p>
                </div>
              </div>

              {/* Inquiry Form */}
              <form
                onSubmit={handleInquirySubmit}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-card"
              >
                <h3 className="font-display text-lg font-bold text-neutral-950">
                  Contact Agent
                </h3>
                <p className="mt-1 text-xs text-neutral-500">
                  Request a private tour, floor plan, or financing details.
                </p>

                <div className="mt-5 space-y-3.5">
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:bg-white focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:bg-white focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Phone Number (Optional)"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:bg-white focus:outline-none"
                  />
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Your message..."
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm focus:border-neutral-950 focus:bg-white focus:outline-none"
                  />
                </div>

                {feedback && (
                  <div
                    className={`mt-4 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                      feedback.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                    }`}
                  >
                    {feedback.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-4 w-full rounded-xl bg-neutral-950 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
                >
                  {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {similar.length > 0 && (
          <section className="mt-20 border-t border-neutral-200 pt-14">
            <h2 className="font-display text-2xl font-bold text-neutral-950 sm:text-3xl">
              Similar Properties
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item, idx) => (
                <PropertyCard key={item._id} property={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
