const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  cuisineTypes: [String], // ['Italian', 'Asian', 'Mexican']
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
  deliveryTime: Number, // in minutes
  deliveryFee: Number,
  menu: [{
    itemId: mongoose.Schema.Types.ObjectId,
    name: String,
    description: String,
    price: Number,
    category: String,
    dietaryTags: [String], // ['vegan', 'gluten-free', 'halal']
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
    close: String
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

module.exports = mongoose.model('Restaurant', restaurantSchema);
