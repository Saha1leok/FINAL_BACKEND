import React, { useState, useEffect } from 'react';
import { shopAPI } from '../services/api';
import ShopCard from '../components/ShopCard';
import { FiSearch } from 'react-icons/fi';

const Shops = () => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filteredShops, setFilteredShops] = useState([]);

  const categories = ['groceries', 'electronics', 'clothing', 'home', 'beauty', 'general'];

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops = async () => {
    try {
      setLoading(true);
      const response = await shopAPI.getAll();
      setShops(response.data.shops || []);
      setFilteredShops(response.data.shops || []);
    } catch (error) {
      console.error('Error fetching shops:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    filterShops(query, selectedCategory);
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    filterShops(searchQuery, category);
  };

  const filterShops = (query, category) => {
    let filtered = shops;

    if (query) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (category) {
      filtered = filtered.filter(s => s.category === category);
    }

    setFilteredShops(filtered);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '30px 20px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '30px' }}>🛍️ Shops</h1>

        {/* Search & Filter */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Search Bar */}
          <div className="mb-8 relative">
            <FiSearch className="absolute left-4 top-3 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search shops..."
              className="w-full pl-12 pr-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <h3 className="text-lg font-bold mb-4">Filter by Category</h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleCategoryFilter('')}
                className={`px-4 py-2 rounded-full font-semibold transition ${
                  selectedCategory === ''
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => handleCategoryFilter(category)}
                  className={`px-4 py-2 rounded-full font-semibold transition capitalize ${
                    selectedCategory === category
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 hover:bg-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">Loading shops...</p>
            </div>
          ) : filteredShops.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No shops found</p>
            </div>
          ) : (
            <div>
              <p className="text-gray-600 mb-6">
                Found {filteredShops.length} shop{filteredShops.length !== 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredShops.map(shop => (
                  <div
                    key={shop._id}
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                    }}
                  >
                    <div style={{
                      background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
                      height: '150px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '60px'
                    }}>
                      🛍️
                    </div>
                    <div style={{ padding: '20px' }}>
                      <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                        {shop.name}
                      </h3>
                      <p style={{ color: '#6B7280', fontSize: '14px', marginBottom: '10px' }}>
                        {shop.category}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '14px' }}>
                        <span>⭐ {shop.rating}</span>
                        <span>⏱️ {shop.delivery}</span>
                        <span>💰 {shop.fee}</span>
                      </div>
                      <button
                        style={{
                          width: '100%',
                          padding: '10px',
                          background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          fontWeight: '600',
                          cursor: 'pointer'
                        }}
                      >
                        Shop Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shops;
