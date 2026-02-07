# DeliveryAI - Complete Frontend & Backend Setup Guide

## 🚀 Project Overview

DeliveryAI is a modern, AI-powered multi-vendor delivery platform similar to Yandex Go and Wolt, with features for ordering food, getting medicines, and shopping for products. This guide covers complete setup for both backend and frontend.

---

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)
- **OpenAI API Key** (for AI features)
- **Git** (optional)

---

## 🏗️ Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd FINAL_BACKEND
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the `FINAL_BACKEND` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/delivery-ai-platform
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Environment Variables Explanation:**
- `PORT`: Backend server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token generation
- `OPENAI_API_KEY`: OpenAI API key for AI features
- `NODE_ENV`: Environment (development/production)
- `FRONTEND_URL`: Frontend application URL

### Step 4: Setup MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB (macOS with Homebrew)
brew install mongodb-community
brew services start mongodb-community

# For Linux
sudo apt-get install -y mongodb

# For Windows
# Download from: https://www.mongodb.com/try/download/community
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Replace `MONGODB_URI` in `.env` with your connection string

### Step 5: Start Backend Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Backend will run on `http://localhost:5000`

---

## 💻 Frontend Setup

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 4: Start Frontend Development Server
```bash
npm start
```

Frontend will run on `http://localhost:3000`

---

## ✅ Verification Checklist

### Backend Verification
- [ ] Backend server running on http://localhost:5000
- [ ] MongoDB connection successful
- [ ] OpenAI API key configured
- [ ] No errors in terminal

### Frontend Verification
- [ ] Frontend running on http://localhost:3000
- [ ] Page loads without errors
- [ ] All navigation links work
- [ ] Can see featured restaurants, pharmacies, shops

---

## 🎯 Quick Start Guide

### Start Everything (Multiple Terminals)

**Terminal 1 - Backend:**
```bash
cd FINAL_BACKEND
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Wait for both servers to start, then visit http://localhost:3000

---

## 📚 Main Features to Test

### 1. **Browse Vendors**
- Click on Restaurants, Pharmacies, or Shops in navigation
- Use search and filter features
- Click on individual vendor cards

### 2. **Add to Cart**
- Browse any vendor
- Click "View Menu", "Browse Products", or "Shop Now"
- Add items (simulated shopping, actual backend integration ready)
- Go to Cart to see items

### 3. **Authentication**
- Click "Register" to create account
- Fill in details and submit
- Click "Login" with credentials
- View profile and preferences

### 4. **AI Assistant** (Requires Login)
- Go to "AI Assistant" in navigation
- Try symptom analysis
- Try diet recommendations
- Try recipe generation

### 5. **Shopping Cart**
- Add items from vendors
- View cart details
- Increase/decrease quantities
- Proceed to checkout (2-step process)
- Complete order

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Ensure MongoDB is running: `brew services list`
- Or check MongoDB Atlas connection string

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution:**
- Ensure backend is running on port 5000
- Check `FRONTEND_URL` in backend `.env`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### API Not Connecting
**Solution:**
- Verify `REACT_APP_API_URL=http://localhost:5000/api` in frontend `.env`
- Check backend console for errors
- Ensure both servers are running

### OpenAI API Error
```
Error: OpenAI API key not configured
```
**Solution:**
- Get API key from https://platform.openai.com/api-keys
- Add to `OPENAI_API_KEY` in backend `.env`
- Ensure account has credits

---

## 🎨 UI Features Overview

### Modern Design Elements
- ✨ Gradient backgrounds and buttons
- 🎭 Smooth animations and transitions
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎯 Interactive hover effects
- 🔔 Toast notifications (add to cart)
- 📊 Beautiful cards and layouts

### Color Scheme
- **Blue/Purple**: Primary actions, navigation
- **Orange/Red**: Restaurants
- **Green/Emerald**: Pharmacies
- **Amber/Orange**: Shops
- **Purple/Pink**: AI features

### Interactive Components
- Click any vendor card to view details
- Quick "Add" buttons on cards
- Search with filters
- Dynamic cart badge with item count
- Multi-step checkout process
- Mobile-friendly navigation menu

---

## 📖 Project Structure

```
delivery-ai-platform/
├── FINAL_BACKEND/                    # Backend
│   ├── server.js
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── package.json
│   ├── .env
│   └── README.md
│
└── frontend/                         # Frontend
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── RestaurantCard.jsx
    │   │   ├── PharmacyCard.jsx
    │   │   └── ShopCard.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Restaurants.jsx
    │   │   ├── Pharmacies.jsx
    │   │   ├── Shops.jsx
    │   │   ├── AIAssistant.jsx
    │   │   ├── Profile.jsx
    │   │   └── Cart.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── store/
    │   │   ├── authStore.js
    │   │   └── cartStore.js
    │   ├── App.jsx
    │   ├── index.jsx
    │   └── index.css
    ├── public/
    │   └── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── .env
```

---

## 🚀 Deployment

### Deploy Backend to Heroku
```bash
heroku login
cd FINAL_BACKEND
heroku create your-app-name
git push heroku main
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set OPENAI_API_KEY=your_openai_key
```

### Deploy Frontend to Vercel
```bash
npm install -g vercel
cd frontend
vercel
```

---

## 🔐 Security Notes

1. **Never commit `.env` files** to git
2. **Change `JWT_SECRET`** in production
3. **Use strong passwords** for MongoDB
4. **Enable HTTPS** in production
5. **Validate all user inputs** on backend
6. **Store API keys securely**

---

## 📞 API Documentation

### Key Endpoints

**Auth:**
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

**Restaurants:**
- `GET /api/restaurants` - List all
- `GET /api/restaurants/:id` - Get by ID
- `GET /api/restaurants/:id/menu` - Get menu

**Pharmacies:**
- `GET /api/pharmacies` - List all
- `GET /api/pharmacies/:id` - Get by ID
- `GET /api/pharmacies/:id/medicines` - Get medicines

**Shops:**
- `GET /api/shops` - List all
- `GET /api/shops/:id` - Get by ID
- `GET /api/shops/:id/products` - Get products

**Orders:**
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order details

**AI:**
- `POST /api/ai/chat` - Chat with AI
- `POST /api/ai/analyze-symptoms` - Symptom analysis
- `POST /api/ai/dietary-recommendation` - Diet recommendations
- `POST /api/ai/recipe-suggestion` - Recipe generation

---

## 🎓 Next Steps

1. **Test core features** with provided interface
2. **Connect to real database** (MongoDB Atlas)
3. **Get OpenAI API key** for AI features
4. **Test all pages and interactions**
5. **Deploy** to production
6. **Add payment processing** (Stripe integration)
7. **Implement real-time tracking** (Socket.io)

---

## 📝 Important Notes

- All UI components are fully styled and interactive
- Cart persists in localStorage (refreshing keeps items)
- Authentication uses JWT tokens (stored in localStorage)
- Responsive design works on all screen sizes
- All buttons and links are fully functional
- Error handling and loading states included

---

## 💡 Tips

- Use Chrome DevTools to test responsive design
- Check network tab to verify API calls
- Check localStorage for token persistence
- Check console for any errors
- Test on different browsers for compatibility

---

## 📞 Support

For issues:
1. Check the terminal for error messages
2. Verify all environment variables are set
3. Ensure MongoDB is running
4. Ensure both servers are running
5. Clear browser cache and try again

---

**Happy Coding! 🎉**

You now have a complete, modern AI-powered delivery platform ready to use!
