import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiClock, FiDollarSign, FiPlus } from 'react-icons/fi';

const ShopCard = ({ shop }) => {
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  if (!shop) return null;

  const categoryEmojis = {
    groceries: '🛒',
    electronics: '📱',
    clothing: '👕',
    home: '🏠',
    beauty: '💄',
    general: '🏪'
  };

  const emoji = categoryEmojis[shop.category] || '🏪';

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 group">
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-amber-200 to-orange-200 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
        {emoji}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 flex-1 group-hover:text-orange-600 transition-colors duration-300">{shop.name}</h3>
          <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-semibold capitalize">{shop.category}</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3">
          {shop.description || '✨ Quality products at great prices'}
        </p>

        {/* Category & Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {shop.tags && shop.tags.slice(0, 2).map((tag, idx) => (
            <span key={idx} className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-2.5 py-1 rounded-full font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Info Row */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-5 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-1.5 bg-yellow-50 px-2.5 py-1 rounded-lg">
            <FiStar size={16} className="text-yellow-500" />
            <span className="font-bold text-gray-900">{shop.rating || 4.6}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiClock size={16} className="text-blue-500" />
            <span className="font-medium text-gray-900">{shop.deliveryTime || 40} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiDollarSign size={16} className="text-green-500" />
            <span className="font-medium text-gray-900">${shop.deliveryFee || 4}</span>
          </div>
        </div>

        {/* Buttons */}
        <Link
          to={`/shops/${shop._id}`}
          className="block w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-center py-3 rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
};

export default ShopCard;
