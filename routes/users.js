const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

// Get user profile
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .populate('orderHistory')
      .populate('favoriteRestaurants')
      .populate('favoritePharmacies')
      .populate('favoriteShops');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update user profile
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { name, phone, address },
      { new: true }
    );

    res.json({ message: 'Profile updated', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update preferences
router.put('/preferences', authMiddleware, async (req, res) => {
  try {
    const { cuisines, dietaryRestrictions, allergies, priceRange } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        preferences: {
          cuisines,
          dietaryRestrictions,
          allergies,
          priceRange
        }
      },
      { new: true }
    );

    res.json({ message: 'Preferences updated', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update health info
router.put('/health-info', authMiddleware, async (req, res) => {
  try {
    const { conditions, medications, allergicToMedicines } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        healthInfo: {
          conditions,
          medications,
          allergicToMedicines
        }
      },
      { new: true }
    );

    res.json({ message: 'Health info updated', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add favorite restaurant
router.post('/favorites/restaurant/:restaurantId', authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $addToSet: { favoriteRestaurants: req.params.restaurantId } },
      { new: true }
    );

    res.json({ message: 'Added to favorites', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add favorite pharmacy
router.post('/favorites/pharmacy/:pharmacyId', authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $addToSet: { favoritePharmacies: req.params.pharmacyId } },
      { new: true }
    );

    res.json({ message: 'Added to favorites', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add favorite shop
router.post('/favorites/shop/:shopId', authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $addToSet: { favoriteShops: req.params.shopId } },
      { new: true }
    );

    res.json({ message: 'Added to favorites', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
