# 🚀 AI-Powered Delivery Platform

A comprehensive multi-vendor delivery platform similar to Yandex Go and Wolt, featuring AI-powered recommendations for restaurants, pharmacies, and product shops.

## ✨ Features

### 🏪 Core Features
- **Restaurants**: Browse cuisines, order food, dietary filtering
- **Pharmacies**: Search medicines, symptom-based recommendations, health products
- **Shops**: Browse products, dietary-based filtering, price comparison
- **AI Recommendations**: Smart suggestions based on symptoms, preferences, and diet

### 🤖 AI-Powered Features
- **Symptom Analysis**: Input symptoms → Get medicine recommendations + home remedies
- **Cuisine Preferences**: "I want Italian" → Find matching restaurants with dietary filters
- **Dietary Filtering**: "I'm vegan" → See all vegan-friendly restaurants and products
- **Recipe Suggestions**: AI-generated recipes based on available ingredients
- **Smart Search**: Natural language search across all categories

### 👤 User Features
- User authentication (JWT)
- Preference management (dietary, allergies, health conditions)
- Order tracking
- Favorites & Reviews
- Order history

## 🏗️ Architecture

```
delivery-ai-platform/
├── backend/
│   ├── server.js                 # Main server
│   ├── models/                   # MongoDB schemas
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Pharmacy.js
│   │   ├── Shop.js
│   │   └── Order.js
│   ├── routes/                   # API endpoints
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── restaurants.js
│   │   ├── pharmacies.js
│   │   ├── shops.js
│   │   ├── orders.js
│   │   ├── search.js
│   │   ├── recommendations.js
│   │   └── ai.js
│   ├── services/                 # Business logic
│   │   ├── ai.js
│   │   └── openaiService.js
│   ├── middleware/               # Express middleware
│   │   └── auth.js
│   ├── utils/                    # Utilities
│   │   ├── validators.js
│   │   └── helpers.js
│   └── .env                      # Environment variables
└── frontend/                     # React frontend (to be created)
```

## 🔧 Tech Stack

| Component | Technology |
|-----------|-----------|
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **AI** | OpenAI API (GPT-3.5-turbo) |
| **Authentication** | JWT + bcryptjs |
| **Frontend** | React.js (separate setup) |
| **HTTP Client** | Axios |

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- OpenAI API key

### Backend Setup

1. **Clone the repository**
```bash
cd FINAL_BACKEND
npm install
```

2. **Configure environment variables**
Create `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/delivery-ai-platform
JWT_SECRET=your_super_secret_jwt_key_change_in_production
OPENAI_API_KEY=your_openai_api_key
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

3. **Start MongoDB**
```bash
# If using local MongoDB
mongod
```

4. **Run the server**
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server will start on http://localhost:5000

## 📚 API Documentation

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### User Profile
```
GET /api/users/profile
PUT /api/users/profile
PUT /api/users/preferences
PUT /api/users/health-info
```

### Restaurants
```
GET /api/restaurants                          # All restaurants
GET /api/restaurants/:id                      # Restaurant details
GET /api/restaurants/:id/menu                 # Menu
GET /api/restaurants/search/cuisine/:cuisine  # Search by cuisine
POST /api/restaurants/:id/reviews             # Add review
```

### Pharmacies
```
GET /api/pharmacies                           # All pharmacies
GET /api/pharmacies/:id                       # Pharmacy details
GET /api/pharmacies/:id/medicines             # Medicines list
POST /api/pharmacies/search                   # Search medicines
```

### Shops
```
GET /api/shops                                # All shops
GET /api/shops/:id                            # Shop details
GET /api/shops/:id/products                   # Products list
POST /api/shops/search                        # Search products
POST /api/shops/filter-by-diet                # Filter by diet
```

### Orders
```
POST /api/orders                              # Create order
GET /api/orders                               # User's orders
GET /api/orders/:id                           # Order details
PUT /api/orders/:id/status                    # Update status
POST /api/orders/:id/rate                     # Rate order
POST /api/orders/:id/cancel                   # Cancel order
```

### AI Recommendations
```
POST /api/recommendations/restaurants         # Restaurant suggestions
POST /api/recommendations/pharmacy            # Medicine suggestions
POST /api/recommendations/shops               # Product suggestions
```

### AI Chat
```
POST /api/ai/chat                             # General AI chat
POST /api/ai/analyze-symptoms                 # Symptom analysis
POST /api/ai/dietary-recommendation           # Diet recommendations
POST /api/ai/recipe-suggestion                # Recipe generation
```

### Search
```
GET /api/search/all/:query                    # Search all categories
GET /api/search/restaurants/:query            # Search restaurants
GET /api/search/pharmacies/:query             # Search pharmacies
GET /api/search/shops/:query                  # Search shops
```

## 🔐 Authentication

All endpoints that require authentication expect:
```
Authorization: Bearer <JWT_TOKEN>
```

Get token from login:
```bash
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

## 📝 Example Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123",
    "phone": "+1234567890"
  }'
```

### Get Restaurants by Cuisine
```bash
curl http://localhost:5000/api/restaurants/search/cuisine/Italian
```

### AI Symptom Analysis
```bash
curl -X POST http://localhost:5000/api/ai/analyze-symptoms \
  -H "Content-Type: application/json" \
  -d '{
    "symptoms": "fever and cough for 3 days"
  }'
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "vendorType": "restaurant",
    "vendorId": "123456",
    "items": [
      {
        "itemId": "789",
        "name": "Pasta",
        "price": 12.99,
        "quantity": 2
      }
    ],
    "totalPrice": 25.98,
    "deliveryFee": 3.00,
    "deliveryAddress": {
      "street": "123 Main St",
      "city": "New York",
      "zipCode": "10001"
    }
  }'
```

## 🧪 Testing

Run tests:
```bash
npm test
```

## 📊 Database Models

### User
- email, password, name, phone
- address (street, city, zipCode, coordinates)
- preferences (cuisines, dietaryRestrictions, allergies, priceRange)
- healthInfo (conditions, medications, allergicToMedicines)
- orderHistory, favorites

### Restaurant
- name, description, cuisineTypes
- location, rating, deliveryTime, deliveryFee
- menu (items with dietary tags)
- reviews, operatingHours

### Pharmacy
- name, location, rating
- medicines (name, type, dosage, price, prescription needed)
- healthProducts
- reviews, consultations, operatingHours

### Shop
- name, category, location, rating
- products (with dietary tags, nutritional info, allergens)
- reviews, operatingHours, tags

### Order
- userId, vendorType, vendorId
- items, totalPrice, deliveryFee, tax
- deliveryAddress, status, paymentMethod
- rating, review, createdAt

## 🚀 Deployment

### Deploy Backend to Heroku
```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Environment Variables in Production
Set on Heroku dashboard or:
```bash
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set OPENAI_API_KEY=your_openai_key
heroku config:set JWT_SECRET=your_secret
```

## 🐛 Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGODB_URI` in `.env`
- If using MongoDB Atlas, whitelist your IP

### OpenAI API Error
- Verify `OPENAI_API_KEY` is set correctly
- Check OpenAI account has credits
- Ensure API key has required permissions

### CORS Error
- Update `FRONTEND_URL` in `.env`
- Ensure credentials are allowed in CORS middleware

## 📖 Next Steps

1. **Setup Frontend**
   - Create React app with components
   - Implement pages: Home, Restaurants, Pharmacies, Shops, AIChat
   - Build shopping cart system

2. **Add More Features**
   - Real-time order tracking (Socket.io)
   - Payment integration (Stripe)
   - Admin dashboard
   - Driver management

3. **Optimization**
   - Add caching (Redis)
   - Database indexing
   - API rate limiting
   - Pagination for large datasets

4. **Testing**
   - Unit tests (Jest)
   - Integration tests
   - API testing (Postman)

## 📞 Support

For issues, create a GitHub issue or contact the development team.

## 📄 License

This project is licensed under ISC License.

---

**Happy Coding! 🎉**
