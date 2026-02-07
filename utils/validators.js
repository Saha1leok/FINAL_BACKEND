// Email validation
const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Phone validation
const isValidPhone = (phone) => {
  const regex = /^\+?[\d\s-()]{10,}$/;
  return regex.test(phone);
};

// Password validation (at least 8 chars, 1 uppercase, 1 number)
const isValidPassword = (password) => {
  const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
};

// Validate coordinates
const isValidCoordinates = (lat, lng) => {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
};

// Validate price
const isValidPrice = (price) => {
  return !isNaN(price) && price > 0;
};

module.exports = {
  isValidEmail,
  isValidPhone,
  isValidPassword,
  isValidCoordinates,
  isValidPrice
};
