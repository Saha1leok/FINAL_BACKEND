import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiClock, FiDollarSign, FiPlus, FiClock1 } from 'react-icons/fi';

const PharmacyCard = ({ pharmacy }) => {
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  if (!pharmacy) return null;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 group">
      {/* Image */}
      <div className="h-48 bg-gradient-to-br from-green-200 to-emerald-200 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300 relative overflow-hidden">
        💊
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 flex-1 group-hover:text-green-600 transition-colors duration-300">{pharmacy.name}</h3>
          <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">PHARMACY</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3">
          {pharmacy.description || '💊 Your trusted pharmacy'}
        </p>

        {/* Services */}
        <div className="flex flex-wrap gap-2 mb-4">
          {pharmacy.operatingHours?.is24Hours && (
            <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
              <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse-glow"></span> 24/7 Open
            </span>
          )}
          {pharmacy.consultations?.available && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-medium">
              👨‍⚕️ Consultation
            </span>
          )}
        </div>

        {/* Info Row */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-5 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-1.5 bg-yellow-50 px-2.5 py-1 rounded-lg">
            <FiStar size={16} className="text-yellow-500" />
            <span className="font-bold text-gray-900">{pharmacy.rating || 4.8}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiClock size={16} className="text-blue-500" />
            <span className="font-medium text-gray-900">{pharmacy.deliveryTime || 20} min</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiDollarSign size={16} className="text-green-500" />
            <span className="font-medium text-gray-900">${pharmacy.deliveryFee || 2}</span>
          </div>
        </div>

        {/* Buttons */}
        <Link
          to={`/pharmacies/${pharmacy._id}`}
          className="block w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white text-center py-3 rounded-lg font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
};

export default PharmacyCard;
