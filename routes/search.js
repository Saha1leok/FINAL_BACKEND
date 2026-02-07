const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');
const Pharmacy = require('../models/Pharmacy');
const Shop = require('../models/Shop');

// General search across all categories
router.get('/all/:query', async (req, res) => {
  try {
    const query = req.params.query;
    const regex = { $regex: query, $options: 'i' };

    const restaurants = await Restaurant.find({
      $or: [
        { name: regex },
        { cuisineTypes: regex }
      ],
      isActive: true
    }).limit(10);

    const pharmacies = await Pharmacy.find({
      $or: [
        { name: regex },
        { 'medicines.name': regex }
      ],
      isActive: true
    }).limit(10);

    const shops = await Shop.find({
      $or: [
        { name: regex },
        { 'products.name': regex }
      ],
      isActive: true
    }).limit(10);

    res.json({
      restaurants,
      pharmacies,
      shops
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search restaurants
router.get('/restaurants/:query', async (req, res) => {
  try {
    const query = req.params.query;
    const regex = { $regex: query, $options: 'i' };

    const restaurants = await Restaurant.find({
      $or: [
        { name: regex },
        { description: regex },
        { cuisineTypes: regex }
      ],
      isActive: true
    });

    res.json({ restaurants });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search pharmacies
router.get('/pharmacies/:query', async (req, res) => {
  try {
    const query = req.params.query;
    const regex = { $regex: query, $options: 'i' };

    const pharmacies = await Pharmacy.find({
      $or: [
        { name: regex },
        { 'medicines.name': regex },
        { 'healthProducts.name': regex }
      ],
      isActive: true
    });

    res.json({ pharmacies });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search shops
router.get('/shops/:query', async (req, res) => {
  try {
    const query = req.params.query;
    const regex = { $regex: query, $options: 'i' };

    const shops = await Shop.find({
      $or: [
        { name: regex },
        { 'products.name': regex },
        { 'products.category': regex }
      ],
      isActive: true
    });

    res.json({ shops });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
