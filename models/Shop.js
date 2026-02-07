const mongoose = require('mongoose');

const shopSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  category: {
    type: String,
    enum: ['groceries', 'electronics', 'clothing', 'home', 'beauty', 'general']
  },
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
  products: [{
    productId: mongoose.Schema.Types.ObjectId,
    name: String,
    description: String,
    category: String,
    subcategory: String,
    price: Number,
    originalPrice: Number,
    discount: Number,
    stock: Number,
    dietaryTags: [String], // ['vegan', 'organic', 'gluten-free', 'non-gmo']
    ingredients: [String],
    nutritionInfo: {
      calories: Number,
      protein: String,
      carbs: String,
      fat: String
    },
    allergens: [String],
    image: String,
    rating: Number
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
  tags: [String], // ['organic', 'eco-friendly', 'local']
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Shop', shopSchema);
