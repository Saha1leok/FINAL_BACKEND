import React, { useState, useEffect } from 'react';
import { pharmacyAPI } from '../services/api';
import { FiSearch } from 'react-icons/fi';

const Pharmacies = () => {
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPharmacies, setFilteredPharmacies] = useState([]);

  useEffect(() => {
    fetchPharmacies();
  }, []);

  const fetchPharmacies = async () => {
    try {
      setLoading(true);
      const response = await pharmacyAPI.getAll();
      setPharmacies(response.data.pharmacies || []);
      setFilteredPharmacies(response.data.pharmacies || []);
    } catch (error) {
      console.error('Error fetching pharmacies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    const filtered = pharmacies.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredPharmacies(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">💊 Find Pharmacies</h1>
          <p className="text-lg opacity-90">Browse medicines and health products from trusted pharmacies</p>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 relative">
          <FiSearch className="absolute left-4 top-3 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search pharmacies..."
            className="w-full pl-12 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">Loading pharmacies...</p>
          </div>
        ) : filteredPharmacies.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No pharmacies found</p>
          </div>
        ) : (
          <div>
            <p className="text-gray-600 mb-6">
              Found {filteredPharmacies.length} pharmacies
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPharmacies.map(pharmacy => (
                <div
                  key={pharmacy._id}
                  className="bg-white rounded-lg overflow-hidden shadow-md transition-transform transform hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="bg-gradient-to-r from-green-400 to-teal-400 h-32 flex items-center justify-center text-6xl">
                    💊
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2">
                      {pharmacy.name}
                    </h3>
                    <div className="mb-3">
                      {pharmacy.open && (
                        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded">
                          ✅ Open 24/7
                        </span>
                      )}
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 mb-4">
                      <span>⭐ {pharmacy.rating}</span>
                      <span>⏱️ {pharmacy.delivery}</span>
                      <span>💰 {pharmacy.fee}</span>
                    </div>
                    <button className="w-full bg-gradient-to-r from-green-400 to-teal-400 text-white font-semibold py-2 px-4 rounded-lg">
                      Browse Products
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Pharmacies;
