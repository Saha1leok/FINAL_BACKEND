const express = require('express');
const router = express.Router();
const aiService = require('../services/ai');

// General AI endpoint for any query
router.post('/chat', async (req, res) => {
  try {
    const { message, category } = req.body;

    const response = await aiService.callOpenAI(
      message,
      aiService.getSystemPrompt(category)
    );

    res.json({
      success: true,
      response: response
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'AI service error', 
      error: error.message 
    });
  }
});

// Symptom analysis
router.post('/analyze-symptoms', async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms) {
      return res.status(400).json({ message: 'Symptoms required' });
    }

    const prompt = `Patient reports: ${symptoms}
    
    Please provide:
    1. Possible conditions (with disclaimer to see a doctor)
    2. Recommended OTC medicines
    3. Home remedies
    4. When to seek medical help
    5. Lifestyle suggestions
    
    Format as JSON`;

    const analysis = await aiService.callOpenAI(
      prompt,
      'You are a helpful health information assistant. Provide general health information based on symptoms. Always remind users to see a doctor for serious conditions.'
    );

    res.json({
      success: true,
      analysis: analysis
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Dietary recommendation
router.post('/dietary-recommendation', async (req, res) => {
  try {
    const { dietaryPreferences, healthConditions, allergies } = req.body;

    const prompt = `User preferences: ${dietaryPreferences}
Health conditions: ${healthConditions}
Allergies: ${allergies}

Please provide:
1. Recommended food types
2. Foods to avoid
3. Restaurant types to look for
4. Product suggestions from shops
5. Nutritional guidance

Format as JSON`;

    const recommendation = await aiService.callOpenAI(
      prompt,
      'You are a nutrition and dietary advisor. Provide personalized dietary recommendations based on preferences and health conditions.'
    );

    res.json({
      success: true,
      recommendation: recommendation
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Recipe suggestion
router.post('/recipe-suggestion', async (req, res) => {
  try {
    const { ingredients, dietaryRestrictions, servings } = req.body;

    const prompt = `Available ingredients: ${ingredients}
Dietary restrictions: ${dietaryRestrictions}
Servings: ${servings}

Please suggest a recipe with:
1. Ingredients needed (with quantities)
2. Step-by-step instructions
3. Cooking time
4. Nutritional info
5. Variations/substitutes

Format as JSON`;

    const recipe = await aiService.callOpenAI(
      prompt,
      'You are a professional chef. Provide detailed recipes based on available ingredients and dietary requirements.'
    );

    res.json({
      success: true,
      recipe: recipe
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
