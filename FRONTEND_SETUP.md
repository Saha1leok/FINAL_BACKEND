# Frontend Implementation Guide

## 📋 Project Setup

```bash
# Create React app
npx create-react-app frontend
cd frontend

# Install dependencies
npm install react-router-dom axios react-icons tailwindcss zustand
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## 📁 Folder Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── RestaurantCard.jsx
│   │   ├── PharmacyCard.jsx
│   │   ├── ShopCard.jsx
│   │   ├── AIChat.jsx
│   │   ├── Cart.jsx
│   │   └── OrderTracker.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Restaurants.jsx
│   │   ├── Pharmacies.jsx
│   │   ├── Shops.jsx
│   │   ├── AIAssistant.jsx
│   │   ├── Profile.jsx
│   │   └── OrderHistory.jsx
│   ├── services/
│   │   ├── api.js
│   │   └── auth.js
│   ├── store/
│   │   ├── authStore.js
│   │   ├── cartStore.js
│   │   └── userStore.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── public/
│   └── index.html
├── package.json
└── tailwind.config.js
```

## 🔑 Key Components

### 1. API Service (services/api.js)
```javascript
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data)
};

export const restaurantAPI = {
  getAll: (params) => api.get('/restaurants', { params }),
  getById: (id) => api.get(`/restaurants/${id}`)
};

// ... more API methods
```

### 2. Auth Store (store/authStore.js) - Using Zustand
```javascript
import create from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  login: (user, token) => {
    localStorage.setItem('token', token);
    set({ user, token });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },
  setUser: (user) => set({ user })
}));

export default useAuthStore;
```

### 3. Cart Store (store/cartStore.js)
```javascript
import create from 'zustand';

const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((state) => ({
    items: [...state.items, item]
  })),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id)
  })),
  clearCart: () => set({ items: [] }),
  getTotalPrice: () => {
    // Calculate total
  }
}));

export default useCartStore;
```

### 4. Navbar Component
```javascript
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiLogOut, FiUser } from 'react-icons/fi';
import useAuthStore from '../store/authStore';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-bold">DeliveryAI</h1>
          </Link>
          <div className="flex gap-4 items-center">
            <Link to="/restaurants">Restaurants</Link>
            <Link to="/pharmacies">Pharmacies</Link>
            <Link to="/shops">Shops</Link>
            <Link to="/ai-assistant">
              🤖 AI Assistant
            </Link>
            {user ? (
              <>
                <Link to="/profile" className="flex items-center gap-2">
                  <FiUser /> {user.name}
                </Link>
                <button onClick={() => {
                  logout();
                  navigate('/');
                }}>
                  <FiLogOut />
                </button>
              </>
            ) : (
              <Link to="/login">Login</Link>
            )}
            <Link to="/cart">
              <FiShoppingCart size={24} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
```

### 5. Home Page
```javascript
import { useState, useEffect } from 'react';
import { restaurantAPI, pharmacyAPI, shopAPI } from '../services/api';
import RestaurantCard from '../components/RestaurantCard';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await restaurantAPI.getAll({ limit: 6 });
        setRestaurants(res.data.restaurants);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Order Food, Medicine & Groceries with AI
          </h1>
          <p className="text-xl mb-8">
            Smart recommendations powered by artificial intelligence
          </p>
        </div>
      </div>

      {/* Featured Restaurants */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Featured Restaurants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map(restaurant => (
            <RestaurantCard key={restaurant._id} restaurant={restaurant} />
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">🤖 AI-Powered</h3>
              <p>Smart recommendations based on your preferences</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">⚡ Fast Delivery</h3>
              <p>Quick and reliable delivery to your door</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">🏥 Health Focused</h3>
              <p>Medicine and health product recommendations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
```

### 6. AI Assistant Page
```javascript
import { useState } from 'react';
import { aiAPI } from '../services/api';

const AIAssistant = () => {
  const [tab, setTab] = useState('symptoms');
  const [symptoms, setSymptoms] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyzeSymptoms = async () => {
    setLoading(true);
    try {
      const res = await aiAPI.analyzeSymptoms({ symptoms });
      setResponse(res.data.analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">🤖 AI Health Assistant</h1>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setTab('symptoms')}
          className={`px-4 py-2 rounded ${
            tab === 'symptoms' ? 'bg-blue-600 text-white' : 'bg-gray-200'
          }`}
        >
          Symptom Analysis
        </button>
        <button
          onClick={() => setTab('diet')}
          className={`px-4 py-2 rounded ${
            tab === 'diet' ? 'bg-blue-600 text-white' : 'bg-gray-200'
          }`}
        >
          Diet Recommendations
        </button>
        <button
          onClick={() => setTab('recipes')}
          className={`px-4 py-2 rounded ${
            tab === 'recipes' ? 'bg-blue-600 text-white' : 'bg-gray-200'
          }`}
        >
          Recipes
        </button>
      </div>

      {tab === 'symptoms' && (
        <div>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="Describe your symptoms..."
            className="w-full border rounded p-4 mb-4"
            rows={4}
          />
          <button
            onClick={handleAnalyzeSymptoms}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            {loading ? 'Analyzing...' : 'Analyze Symptoms'}
          </button>
        </div>
      )}

      {response && (
        <div className="mt-8 bg-gray-50 p-6 rounded">
          <h2 className="text-xl font-bold mb-4">AI Analysis:</h2>
          <div className="whitespace-pre-wrap">{response}</div>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
```

## 🎨 Tailwind Configuration (tailwind.config.js)

```javascript
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#10B981',
      }
    },
  },
  plugins: [],
}
```

## .env Setup

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Running Frontend

```bash
npm start
```

Frontend will run on http://localhost:3000

## 📱 Key Pages to Build

1. **Home** - Landing page with featured items
2. **Restaurants** - Browse & search restaurants
3. **Pharmacies** - Browse pharmacies & medicines
4. **Shops** - Browse shops & products
5. **AI Assistant** - Chatbot for recommendations
6. **Profile** - User preferences & health info
7. **Order History** - Past orders
8. **Cart** - Shopping cart with checkout

## 🔗 Integration Points

- Register/Login → Store token in localStorage
- API calls → Include token in headers
- User actions → Update Zustand stores
- Orders → Show order tracking in real-time

## 🚀 Deployment

```bash
npm run build
# Deploy 'build' folder to Vercel, Netlify, etc.
```
