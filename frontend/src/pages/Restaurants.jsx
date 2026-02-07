import React, { useState, useEffect } from 'react';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([
    { id: 1, name: 'Pizza Palace', cuisine: 'Italian', rating: 4.5, delivery: '30 mins', fee: '$2.00' },
    { id: 2, name: 'Burger Barn', cuisine: 'American', rating: 4.3, delivery: '25 mins', fee: '$2.50' },
    { id: 3, name: 'Sushi Master', cuisine: 'Japanese', rating: 4.8, delivery: '35 mins', fee: '$3.00' },
    { id: 4, name: 'Taco Fiesta', cuisine: 'Mexican', rating: 4.4, delivery: '20 mins', fee: '$1.50' },
  ]);
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState(restaurants);

  useEffect(() => {
    const result = restaurants.filter(r =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, restaurants]);

  const handleAddToCart = (restaurant) => {
    alert(`Added ${restaurant.name} to cart!`);
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '30px 20px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '30px' }}>🍽️ Restaurants</h1>

        {/* Search Bar */}
        <div style={{ marginBottom: '30px' }}>
          <input
            type="text"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '15px',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '16px',
              maxWidth: '500px'
            }}
          />
        </div>

        {/* Restaurant Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {filtered.map((restaurant) => (
            <div
              key={restaurant.id}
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
                background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)',
                height: '150px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '60px'
              }}>
                🍽️
              </div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
                  {restaurant.name}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '14px', marginBottom: '10px' }}>
                  {restaurant.cuisine}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '14px' }}>
                  <span>⭐ {restaurant.rating}</span>
                  <span>⏱️ {restaurant.delivery}</span>
                  <span>💰 {restaurant.fee}</span>
                </div>
                <button
                  onClick={() => handleAddToCart(restaurant)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    background: 'linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  View Menu
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ fontSize: '18px', color: '#6B7280' }}>No restaurants found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
