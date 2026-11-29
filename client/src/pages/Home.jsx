import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero/Hero';
import CategoryCards from '../components/CategoryCards/CategoryCards';
import PropertyCard from '../components/PropertyCard/PropertyCard';
import VisionSection from '../components/Home/VisionSection';
import WhyChooseUs from '../components/Home/WhyChooseUs';
import CompletedProjects from '../components/Home/CompletedProjects';
import TestimonialsSection from '../components/Home/TestimonialsSection';
import FaqSection from '../components/Home/FaqSection';
import { fetchProperties } from '../services/api';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProperties({ featured: 'true' }).then((res) => setFeatured(res.data || []));
    fetchProperties({ project: 'true' }).then((res) => setProjects(res.data || []));
  }, []);

  return (
    <main>
      {/* 1. Reference 1 Blue-Sky Hero + Buy/Rent/Sold/Agent Search */}
      <Hero />

      {/* 2. Reference 1 "Take Right Home, Anytime" Colorful Category Cards */}
      <CategoryCards />

      {/* 3. Featured / Recent Listed Properties */}
      <section className="bg-white pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                Recent Listed Properties
              </h2>
              <p className="mt-2 text-sm text-neutral-500 sm:text-base">
                Handpicked residences, architectural homes, and urban apartments available now.
              </p>
            </div>
            <Link
              to="/buy"
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Explore All Listings
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 6).map((property, idx) => (
              <PropertyCard key={property._id} property={property} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Reference 2 Editorial Section: "Shaping Your Vision With Precision" + Mission/Vision */}
      <VisionSection />

      {/* 5. Reference 2 Dark Section: Why Choose Us */}
      <WhyChooseUs />

      {/* 6. Reference 2 Expertly Completed Projects */}
      <CompletedProjects projects={projects.length > 0 ? projects : featured} />

      {/* 7. Reference 2 Testimonials */}
      <TestimonialsSection />

      {/* 8. Reference 2 Dark FAQ Accordion */}
      <FaqSection />
    </main>
  );
}
