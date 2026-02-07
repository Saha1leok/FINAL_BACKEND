import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiClock, FiDollarSign, FiPlus } from 'react-icons/fi';
import useCartStore from '../store/cartStore';

const RestaurantCard = ({ restaurant }) => {
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const { addItem } = useCartStore();

  if (!restaurant) return null;

  const handleQuickAdd = () => {
    if (restaurant.menu && restaurant.menu.length > 0) {
      const firstItem = restaurant.menu[0];
      addItem(
        {
          id: firstItem.itemId || restaurant._id + firstItem.name,
          name: firstItem.name,
          price: firstItem.price,
          quantity: 1
        },
        'restaurant',
        restaurant._id
      );
      setShowQuickAdd(true);
      setTimeout(() => setShowQuickAdd(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 group">
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-orange-200 to-red-200 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
        🍽️
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 flex-1 group-hover:text-orange-600 transition-colors duration-300">{restaurant.name}</h3>
          <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold">FOOD</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 h-10">
          {restaurant.description || '🍴 Delicious food awaits you'}
        </p>

        {/* Cuisines */}
        {restaurant.cuisineTypes && (
          <div className="flex flex-wrap gap-2 mb-4">
            {restaurant.cuisineTypes.slice(0, 2).map((cuisine, idx) => (
              <span key={idx} className="text-xs bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 px-2.5 py-1 rounded-full font-medium">
                {cuisine}
              </span>
            ))}
            {restaurant.cuisineTypes.length > 2 && (
              <span className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full font-medium">
                +{restaurant.cuisineTypes.length - 2} more
              </span>
            )}
          </div>
        )}

        {/* Info Row */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-5 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-1.5 bg-yellow-50 px-2.5 py-1 rounded-lg">
            <FiStar size={16} className="text-yellow-500" />
            <span className="font-bold text-gray-900">{restaurant.rating || 4.5}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiClock size={16} className="text-blue-500" />
            <span className="font-medium text-gray-900">{restaurant.deliveryTime || 30} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiDollarSign size={16} className="text-green-500" />
            <span className="font-medium text-gray-900">${restaurant.deliveryFee || 3}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <Link
            to={`/restaurants/${restaurant._id}`}
            className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-center py-3 rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            View Menu
          </Link>
          <button
            onClick={handleQuickAdd}
            className="px-4 py-3 bg-gray-100 hover:bg-orange-100 rounded-lg transition-colors duration-300 group/btn"
            title="Quick add first item"
          >
            <FiPlus size={20} className="group-hover/btn:text-orange-600 transition-colors" />
          </button>
        </div>

        {showQuickAdd && (
          <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium text-center animate-fade-in">
            ✓ Item added to cart
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantCard;
