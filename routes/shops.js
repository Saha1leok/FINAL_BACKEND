const express = require('express');
const router = express.Router();
const Shop = require('../models/Shop');
const authMiddleware = require('../middleware/auth');

// Get all shops
router.get('/', async (req, res) => {
  try {
    const { category, city, rating, tags } = req.query;
    let filter = { isActive: true };

    if (category) {
      filter.category = category;
    }
    if (city) {
      filter['location.city'] = city;
    }
    if (rating) {
      filter.rating = { $gte: parseFloat(rating) };
    }
    if (tags) {
      filter.tags = { $in: tags.split(',') };
    }

    const shops = await Shop.find(filter).limit(50);
    res.json({ shops });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get shop by ID
router.get('/:id', async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ message: 'Shop not found' });
    }
    res.json({ shop });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get shop products
router.get('/:id/products', async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ message: 'Shop not found' });
    }
    res.json({ products: shop.products });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Filter products by dietary preferences
router.post('/filter-by-diet', async (req, res) => {
  try {
    const { dietaryRestrictions, city } = req.body;
    let filter = { isActive: true };

    if (city) {
      filter['location.city'] = city;
    }

    const shops = await Shop.find(filter);
    
    // Filter products within each shop
    const filteredShops = shops.map(shop => {
      const filteredProducts = shop.products.filter(product => {
        return dietaryRestrictions.every(restriction =>
          product.dietaryTags?.includes(restriction)
        );
      });
      return {
        ...shop.toObject(),
        products: filteredProducts
      };
    }).filter(shop => shop.products.length > 0);

    res.json({ shops: filteredShops });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search products
router.post('/search', async (req, res) => {
  try {
    const { productName, category, dietaryTags, city } = req.body;
    let filter = { isActive: true };

    if (city) {
      filter['location.city'] = city;
    }

    const shops = await Shop.find(filter);
    
    const filteredShops = shops.map(shop => {
      const filteredProducts = shop.products.filter(product => {
        const nameMatch = !productName || 
          product.name.toLowerCase().includes(productName.toLowerCase());
        const categoryMatch = !category || product.category === category;
        const tagsMatch = !dietaryTags || 
          dietaryTags.some(tag => product.dietaryTags?.includes(tag));
        
        return nameMatch && categoryMatch && tagsMatch;
      });
      return {
        ...shop.toObject(),
        products: filteredProducts
      };
    }).filter(shop => shop.products.length > 0);

    res.json({ shops: filteredShops });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add review
router.post('/:id/reviews', authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const shop = await Shop.findByIdAndUpdate(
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

    res.json({ message: 'Review added', shop });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
