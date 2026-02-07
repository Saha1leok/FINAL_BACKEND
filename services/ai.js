const axios = require('axios');
const Restaurant = require('../models/Restaurant');
const Pharmacy = require('../models/Pharmacy');
const Shop = require('../models/Shop');

class AIService {
  constructor() {
    this.openaiKey = process.env.OPENAI_API_KEY;
    this.openaiUrl = 'https://api.openai.com/v1/chat/completions';
  }

  /**
   * Get AI recommendations based on user input and category
   */
  async getRecommendations(userInput, category, userPreferences = {}) {
    try {
      const systemPrompt = this.getSystemPrompt(category);
      const response = await this.callOpenAI(userInput, systemPrompt);
      
      // Parse AI response and find matching items
      const recommendations = await this.matchItemsToRecommendations(
        response,
        category,
        userPreferences
      );
      
      return {
        success: true,
        aiSuggestion: response,
        recommendations: recommendations
      };
    } catch (error) {
      console.error('AI Service Error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  /**
   * Pharmacy recommendations based on symptoms
   */
  async getPharmacyRecommendations(symptoms, userLocation) {
    try {
      const prompt = `User reports these symptoms: ${symptoms}
      
      Please provide:
      1. Likely conditions/ailments
      2. Over-the-counter medicine recommendations (name and type)
      3. When to see a doctor
      4. General health advice
      
      Format as JSON with fields: conditions, medicines, doctorAdvice, generalAdvice`;

      const aiResponse = await this.callOpenAI(prompt, 'You are a helpful health assistant. Recommend medicines and health products based on symptoms. Always advise seeing a doctor for serious conditions.');
      
      const medicines = await Pharmacy.findNearby(userLocation, { keywords: this.extractMedicines(aiResponse) });
      
      return {
        aiAnalysis: aiResponse,
        nearbyPharmacies: medicines
      };
    } catch (error) {
      console.error('Pharmacy Recommendation Error:', error);
      throw error;
    }
  }

  /**
   * Restaurant recommendations based on cuisine preference
   */
  async getRestaurantRecommendations(cuisinePreference, userLocation, dietaryRestrictions = []) {
    try {
      const prompt = `User wants: ${cuisinePreference}
      Dietary restrictions: ${dietaryRestrictions.join(', ') || 'None'}
      
      Please provide:
      1. Recommended cuisine types
      2. Signature dishes to try
      3. Nutritional considerations
      4. Restaurant ambiance suggestions
      
      Format as JSON`;

      const aiResponse = await this.callOpenAI(prompt, 'You are a food expert. Provide restaurant and cuisine recommendations.');
      
      const restaurants = await Restaurant.findByPreferences(userLocation, {
        cuisine: this.extractCuisines(aiResponse),
        dietaryRestrictions: dietaryRestrictions
      });
      
      return {
        aiSuggestion: aiResponse,
        nearbyRestaurants: restaurants
      };
    } catch (error) {
      console.error('Restaurant Recommendation Error:', error);
      throw error;
    }
  }

  /**
   * Shop recommendations based on diet or product needs
   */
  async getShopRecommendations(userInput, dietaryNeeds = [], userLocation) {
    try {
      const prompt = `User needs: ${userInput}
      Dietary requirements: ${dietaryNeeds.join(', ') || 'No specific diet'}
      
      Please provide:
      1. Recommended products
      2. Product categories
      3. Health/nutritional benefits
      4. Budget-friendly alternatives
      
      Format as JSON`;

      const aiResponse = await this.callOpenAI(prompt, 'You are a shopping assistant. Recommend products based on user needs and dietary preferences.');
      
      const products = await Shop.findByPreferences(userLocation, {
        keywords: this.extractProducts(aiResponse),
        dietaryRestrictions: dietaryNeeds
      });
      
      return {
        aiSuggestion: aiResponse,
        nearbyShops: products
      };
    } catch (error) {
      console.error('Shop Recommendation Error:', error);
      throw error;
    }
  }

  /**
   * General search with AI enhancement
   */
  async enhancedSearch(query, category, userLocation) {
    try {
      const keywords = await this.extractSearchKeywords(query);
      
      let results = [];
      
      if (category === 'restaurant' || !category) {
        results = await Restaurant.search(userLocation, keywords);
      }
      if (category === 'pharmacy' || !category) {
        results = await Pharmacy.search(userLocation, keywords);
      }
      if (category === 'shop' || !category) {
        results = await Shop.search(userLocation, keywords);
      }
      
      return {
        keywords: keywords,
        results: results
      };
    } catch (error) {
      console.error('Enhanced Search Error:', error);
      throw error;
    }
  }

  /**
   * Call OpenAI API
   */
  async callOpenAI(userMessage, systemPrompt) {
    try {
      const response = await axios.post(
        this.openaiUrl,
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage }
          ],
          temperature: 0.7,
          max_tokens: 500
        },
        {
          headers: {
            'Authorization': `Bearer ${this.openaiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error.response?.data || error.message);
      throw new Error('Failed to get AI recommendations');
    }
  }

  /**
   * Get system prompt based on category
   */
  getSystemPrompt(category) {
    const prompts = {
      pharmacy: 'You are a helpful health assistant. Provide medicine recommendations based on symptoms. Always advise seeing a doctor for serious conditions. Be professional and caring.',
      restaurant: 'You are a food and restaurant expert. Provide cuisine and dish recommendations based on preferences and dietary needs.',
      shop: 'You are a shopping assistant. Recommend products based on user needs, diet, and preferences. Focus on quality and value.',
      general: 'You are a helpful delivery service assistant. Help users find what they need.'
    };
    return prompts[category] || prompts.general;
  }

  /**
   * Extract medicines from AI response
   */
  extractMedicines(response) {
    // Parse medicine names from AI response
    // This is a simplified example - in production use proper parsing
    const medicineKeywords = response.match(/[A-Za-z]+(\s+[A-Za-z]+)*/g) || [];
    return medicineKeywords.slice(0, 5);
  }

  /**
   * Extract cuisines from AI response
   */
  extractCuisines(response) {
    const cuisines = response.match(/Italian|Chinese|Indian|Japanese|Mexican|French|Thai|Korean/gi) || [];
    return [...new Set(cuisines)];
  }

  /**
   * Extract products from AI response
   */
  extractProducts(response) {
    const products = response.match(/[A-Za-z]+(\s+[A-Za-z]+)*/g) || [];
    return products.slice(0, 10);
  }

  /**
   * Extract keywords for search
   */
  async extractSearchKeywords(query) {
    try {
      const response = await this.callOpenAI(
        `Extract key search terms from: "${query}". Return as comma-separated list.`,
        'You are a search optimization assistant. Extract key terms.'
      );
      return response.split(',').map(k => k.trim());
    } catch (error) {
      return [query];
    }
  }

  /**
   * Match AI suggestions to actual database items
   */
  async matchItemsToRecommendations(aiSuggestion, category, userPreferences) {
    // This will be implemented based on your specific matching logic
    // For now, return structure
    return {
      matched: [],
      alternatives: []
    };
  }
}

module.exports = new AIService();
