const axios = require('axios');

class OpenAIService {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.baseUrl = 'https://api.openai.com/v1';
    this.model = 'gpt-3.5-turbo';
  }

  /**
   * Call OpenAI chat completion API
   */
  async callChatCompletion(messages, temperature = 0.7, maxTokens = 500) {
    try {
      if (!this.apiKey) {
        throw new Error('OpenAI API key not configured');
      }

      const response = await axios.post(
        `${this.baseUrl}/chat/completions`,
        {
          model: this.model,
          messages: messages,
          temperature: temperature,
          max_tokens: maxTokens
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error.response?.data || error.message);
      throw new Error('Failed to get AI response: ' + error.message);
    }
  }

  /**
   * Analyze symptoms and suggest medications
   */
  async analyzeSymptoms(symptoms) {
    const messages = [
      {
        role: 'system',
        content: 'You are a medical information assistant. Provide helpful health information based on symptoms. Always remind users to consult a doctor for serious conditions. Format response as JSON.'
      },
      {
        role: 'user',
        content: `Patient symptoms: ${symptoms}\n\nProvide: possible conditions, recommended OTC medicines, home remedies, when to see doctor, and preventive measures. Use JSON format with these keys: conditions, medicines, remedies, doctorAdvice, prevention`
      }
    ];

    return await this.callChatCompletion(messages);
  }

  /**
   * Recommend restaurants based on cuisine preference
   */
  async recommendRestaurants(cuisinePreference, dietaryRestrictions = []) {
    const restrictionsText = dietaryRestrictions.length > 0 
      ? `Dietary restrictions: ${dietaryRestrictions.join(', ')}`
      : '';

    const messages = [
      {
        role: 'system',
        content: 'You are a restaurant recommendation expert. Provide helpful suggestions based on preferences. Format as JSON.'
      },
      {
        role: 'user',
        content: `User wants: ${cuisinePreference}. ${restrictionsText}\n\nProvide: recommended cuisine types, signature dishes, restaurant types, nutritional considerations. Use JSON format with keys: cuisines, dishes, restaurants, nutrition`
      }
    ];

    return await this.callChatCompletion(messages);
  }

  /**
   * Recommend products based on diet
   */
  async recommendProducts(dietaryNeeds) {
    const messages = [
      {
        role: 'system',
        content: 'You are a shopping and nutrition expert. Recommend products based on user needs. Format as JSON.'
      },
      {
        role: 'user',
        content: `User needs: ${dietaryNeeds}\n\nProvide: recommended product types, specific brands/products, benefits, where to buy, budget alternatives. Use JSON format with keys: productTypes, products, benefits, alternatives`
      }
    ];

    return await this.callChatCompletion(messages);
  }

  /**
   * Generate recipe suggestions
   */
  async generateRecipe(ingredients, dietaryRestrictions = [], servings = 2) {
    const messages = [
      {
        role: 'system',
        content: 'You are a professional chef. Create detailed recipes based on ingredients and dietary requirements. Format as JSON.'
      },
      {
        role: 'user',
        content: `Available ingredients: ${ingredients}\nDietary restrictions: ${dietaryRestrictions.join(', ')}\nServings: ${servings}\n\nProvide: recipe name, ingredients with quantities, step-by-step instructions, cooking time, estimated cost, nutritional info. Use JSON format.`
      }
    ];

    return await this.callChatCompletion(messages);
  }

  /**
   * General conversational AI
   */
  async chat(message, context = 'general') {
    let systemPrompt = 'You are a helpful delivery service assistant.';
    
    if (context === 'health') {
      systemPrompt = 'You are a health information assistant. Provide general health information only.';
    } else if (context === 'nutrition') {
      systemPrompt = 'You are a nutrition expert. Provide dietary and nutritional advice.';
    } else if (context === 'shopping') {
      systemPrompt = 'You are a shopping assistant. Help users find products and make shopping decisions.';
    }

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: message }
    ];

    return await this.callChatCompletion(messages);
  }
}

module.exports = new OpenAIService();
