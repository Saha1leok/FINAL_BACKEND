const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');
const authMiddleware = require('../middleware/auth');

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    const { cuisine, city, rating, maxDeliveryTime } = req.query;
    let filter = { isActive: true };

    if (cuisine) {
      filter.cuisineTypes = { $in: [cuisine] };
    }
    if (city) {
      filter['location.city'] = city;
    }
    if (rating) {
      filter.rating = { $gte: parseFloat(rating) };
    }
    if (maxDeliveryTime) {
      filter.deliveryTime = { $lte: parseInt(maxDeliveryTime) };
    }

    const restaurants = await Restaurant.find(filter).limit(50);
    res.json({ restaurants });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    res.json({ restaurant });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search restaurants by cuisine
router.get('/search/cuisine/:cuisine', async (req, res) => {
  try {
    const restaurants = await Restaurant.find({
      cuisineTypes: req.params.cuisine,
      isActive: true
    });
    res.json({ restaurants });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get restaurant menu
router.get('/:id/menu', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }
    res.json({ menu: restaurant.menu });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add review
router.post('/:id/reviews', authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const restaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          reviews: {
            userId: req.user.userId,
            rating,
            comment,
            date: new Date()
          }
        }
      },
      { new: true }
    );

    res.json({ message: 'Review added', restaurant });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
