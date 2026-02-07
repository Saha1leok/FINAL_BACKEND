const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  vendorType: {
    type: String,
    enum: ['restaurant', 'pharmacy', 'shop'],
    required: true
  },
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  items: [{
    itemId: mongoose.Schema.Types.ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    totalPrice: Number
  }],
  totalPrice: {
    type: Number,
    required: true
  },
  deliveryFee: Number,
  tax: Number,
  finalPrice: Number,
  deliveryAddress: {
    street: String,
    city: String,
    zipCode: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'preparing', 'on_the_way', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentMethod: String,
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  notes: String,
  estimatedDeliveryTime: Date,
  actualDeliveryTime: Date,
  driverId: mongoose.Schema.Types.ObjectId,
  rating: Number,
  review: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', orderSchema);
