import PropertyListingsView from '../components/Common/PropertyListingsView';

export default function Rent() {
  return (
    <PropertyListingsView
      defaultListingType="rent"
      badge="Luxury Leases"
      title="Properties For Rent"
      subtitle="Curated apartments, designer lofts, executive villas, and modern workspaces available for flexible and annual leases."
    />
  );
}
