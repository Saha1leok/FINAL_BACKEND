# Frontend Installation & Setup Guide

## 📦 Project Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
# Create .env file
cat > .env << EOF
REACT_APP_API_URL=http://localhost:5000/api
EOF
```

4. **Start development server**
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html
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
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── .env
```

## 🎯 Pages Overview

### 1. **Home** (`/`)
- Landing page with featured items
- AI features showcase
- Call-to-action buttons

### 2. **Login** (`/login`)
- User authentication
- Email and password login
- Link to register page

### 3. **Register** (`/register`)
- User registration form
- Validation checks
- Password confirmation

### 4. **Restaurants** (`/restaurants`)
- Browse all restaurants
- Search by name
- Filter by cuisine type
- View restaurant details

### 5. **Pharmacies** (`/pharmacies`)
- Browse all pharmacies
- Search medicines
- 24/7 availability indicator
- Consultation info

### 6. **Shops** (`/shops`)
- Browse all shops
- Filter by category
- Search products
- View product details

### 7. **AI Assistant** (`/ai-assistant`) - Protected Route
- Symptom analysis
- Dietary recommendations
- Recipe generation
- Health information

### 8. **Profile** (`/profile`) - Protected Route
- View user information
- Edit profile
- View preferences
- View health info

### 9. **Cart** (`/cart`)
- View cart items
- Adjust quantities
- Order summary
- Checkout integration placeholder

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token stored in localStorage
3. Token sent with every API request via Authorization header
4. Protected routes redirect to login if not authenticated
5. Token persists across page refreshes

## 🎨 Styling

### Tailwind CSS
- All components use Tailwind CSS utility classes
- Responsive design with breakpoints (mobile, tablet, desktop)
- Custom color schemes per category

### Color Scheme
- **Blue**: Primary actions and navigation
- **Orange/Red**: Restaurants
- **Green**: Pharmacies
- **Amber/Orange**: Shops
- **Purple/Pink**: AI Assistant

## 📱 Features

### User Features
- Registration and login
- Profile management
- Preferences and health info
- Order history
- Favorites

### Shopping Features
- Browse multiple vendors
- Search and filter
- Add items to cart
- Persistent cart (localStorage)
- Order summary

### AI Features
- Symptom analysis
- Diet recommendations
- Recipe generation
- Health-focused suggestions

## 🔗 API Integration

All API calls are made through `src/services/api.js`:

```javascript
import { restaurantAPI, pharmacyAPI, orderAPI } from '../services/api';

// Example usage
const restaurants = await restaurantAPI.getAll();
```

### Available API Methods
- `authAPI` - Login, register, logout
- `userAPI` - Profile, preferences, health info
- `restaurantAPI` - Browse, search restaurants
- `pharmacyAPI` - Browse, search pharmacies
- `shopAPI` - Browse, search shops
- `orderAPI` - Create, view, manage orders
- `aiAPI` - Chat, symptom analysis, recommendations

## 🔄 State Management

### Zustand Stores

**authStore.js** - Authentication state
```javascript
import useAuthStore from '../store/authStore';
const { user, token, login, logout } = useAuthStore();
```

**cartStore.js** - Shopping cart state
```javascript
import useCartStore from '../store/cartStore';
const { items, addItem, removeItem, getTotalPrice } = useCartStore();
```

## 📦 Dependencies

- **react**: UI library
- **react-dom**: DOM rendering
- **react-router-dom**: Routing
- **axios**: HTTP client
- **zustand**: State management
- **react-icons**: Icon library
- **tailwindcss**: CSS framework

## 🚀 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📝 Environment Variables

```
REACT_APP_API_URL=http://localhost:5000/api
```

For production, change to your deployed backend URL.

## 🐛 Common Issues & Solutions

### CORS Errors
- Ensure backend CORS is configured correctly
- Check `REACT_APP_API_URL` matches backend URL
- Backend should allow frontend origin

### Token Not Persisting
- Check localStorage is enabled
- Verify token is being saved on login
- Check browser console for errors

### API Requests Failing
- Verify backend is running on port 5000
- Check MongoDB connection
- Ensure all environment variables are set

### Styles Not Loading
- Run `npm install` again
- Delete `node_modules` and reinstall
- Clear browser cache

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Zustand](https://zustand-demo.vercel.app)
- [Axios](https://axios-http.com)

## 🎓 Learning Paths

1. Start with Home page to understand routing
2. Explore Login/Register for auth flow
3. Check Restaurants page for data fetching
4. View AIAssistant for complex state management
5. Review Cart for advanced local state

## 📞 Support

For issues or questions, refer to backend documentation or create an issue in the project repository.
