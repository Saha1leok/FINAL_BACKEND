// Calculate distance between two coordinates (Haversine formula)
const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLng = (lng2 - lng1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Format price with currency
const formatPrice = (price, currency = '$') => {
  return `${currency}${parseFloat(price).toFixed(2)}`;
};

// Get delivery estimate
const getDeliveryEstimate = (distance, baseTime = 15) => {
  // Assuming 5 km per 15 minutes
  const travelTime = Math.ceil((distance / 5) * 15);
  return baseTime + travelTime;
};

// Parse JWT token
const parseToken = (token) => {
  try {
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
  } catch {
    return null;
  }
};

// Generate order ID
const generateOrderId = () => {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

// Format address
const formatAddress = (address) => {
  if (!address) return '';
  const { street, city, zipCode } = address;
  return `${street}, ${city} ${zipCode}`.trim();
};

module.exports = {
  calculateDistance,
  formatPrice,
  getDeliveryEstimate,
  parseToken,
  generateOrderId,
  formatAddress
};
