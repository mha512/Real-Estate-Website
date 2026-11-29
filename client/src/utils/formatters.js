export const formatPrice = (price, listingType = 'buy') => {
  if (typeof price !== 'number') return '$0';
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
  return listingType === 'rent' ? `${formatted}/mo` : formatted;
};

export const formatArea = (sqFt) => {
  if (!sqFt) return '—';
  return `${new Intl.NumberFormat('en-US').format(sqFt)} Sqft`;
};
