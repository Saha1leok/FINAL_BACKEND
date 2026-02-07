const express = require('express');
const router = express.Router();
const aiService = require('../services/ai');
const authMiddleware = require('../middleware/auth');

// AI recommendations for restaurants
router.post('/recommendations/restaurants', authMiddleware, async (req, res) => {
  try {
    const { cuisinePreference, dietaryRestrictions, city } = req.body;

    const recommendations = await aiService.getRestaurantRecommendations(
      cuisinePreference,
      city,
      dietaryRestrictions
    );

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// AI recommendations for pharmacies (symptoms)
router.post('/recommendations/pharmacy', authMiddleware, async (req, res) => {
  try {
    const { symptoms, city } = req.body;

    const recommendations = await aiService.getPharmacyRecommendations(
      symptoms,
      city
    );

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// AI recommendations for shops
router.post('/recommendations/shops', authMiddleware, async (req, res) => {
  try {
    const { userInput, dietaryNeeds, city } = req.body;

    const recommendations = await aiService.getShopRecommendations(
      userInput,
      dietaryNeeds,
      city
    );

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
