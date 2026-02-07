const express = require('express');
const router = express.Router();
const Pharmacy = require('../models/Pharmacy');
const authMiddleware = require('../middleware/auth');

// Get all pharmacies
router.get('/', async (req, res) => {
  try {
    const { city, rating, is24Hours } = req.query;
    let filter = { isActive: true };

    if (city) {
      filter['location.city'] = city;
    }
    if (rating) {
      filter.rating = { $gte: parseFloat(rating) };
    }
    if (is24Hours === 'true') {
      filter['operatingHours.is24Hours'] = true;
    }

    const pharmacies = await Pharmacy.find(filter).limit(50);
    res.json({ pharmacies });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get pharmacy by ID
router.get('/:id', async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findById(req.params.id);
    if (!pharmacy) {
      return res.status(404).json({ message: 'Pharmacy not found' });
    }
    res.json({ pharmacy });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search medicines
router.post('/search', async (req, res) => {
  try {
    const { medicineName, type, city } = req.body;
    let filter = { isActive: true };

    if (medicineName) {
      filter['medicines.name'] = { $regex: medicineName, $options: 'i' };
    }
    if (type) {
      filter['medicines.type'] = type;
    }
    if (city) {
      filter['location.city'] = city;
    }

    const pharmacies = await Pharmacy.find(filter);
    res.json({ pharmacies });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get medicines by pharmacy
router.get('/:id/medicines', async (req, res) => {
  try {
    const pharmacy = await Pharmacy.findById(req.params.id);
    if (!pharmacy) {
      return res.status(404).json({ message: 'Pharmacy not found' });
    }
    res.json({ medicines: pharmacy.medicines });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add review
router.post('/:id/reviews', authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const pharmacy = await Pharmacy.findByIdAndUpdate(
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

    res.json({ message: 'Review added', pharmacy });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
