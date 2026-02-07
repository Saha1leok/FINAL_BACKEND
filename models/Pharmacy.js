const mongoose = require('mongoose');

const pharmacySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  location: {
    address: String,
    city: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  deliveryTime: Number,
  deliveryFee: Number,
  medicines: [{
    medicineId: mongoose.Schema.Types.ObjectId,
    name: String,
    type: String, // 'antibiotic', 'pain-relief', 'cold', etc.
    description: String,
    price: Number,
    dosage: String,
    requiresPrescription: Boolean,
    sideEffects: [String],
    image: String
  }],
  healthProducts: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    category: String, // 'vitamins', 'supplements', 'first-aid'
    price: Number,
    description: String,
    image: String
  }],
  reviews: [{
    userId: mongoose.Schema.Types.ObjectId,
    rating: Number,
    comment: String,
    date: Date
  }],
  operatingHours: {
    open: String,
    close: String,
    is24Hours: Boolean
  },
  consultations: {
    available: Boolean,
    onlineAvailable: Boolean,
    consultationFee: Number
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Pharmacy', pharmacySchema);
