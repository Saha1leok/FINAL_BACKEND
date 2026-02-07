import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { restaurantAPI, pharmacyAPI, shopAPI } from '../services/api';
import RestaurantCard from '../components/RestaurantCard';
import PharmacyCard from '../components/PharmacyCard';
import ShopCard from '../components/ShopCard';
import { FiArrowRight, FiCheck, FiZap, FiTrendingUp } from 'react-icons/fi';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [pharmacies, setPharmacies] = useState([]);
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [restaurantsRes, pharmaciesRes, shopsRes] = await Promise.all([
        restaurantAPI.getAll(),
        pharmacyAPI.getAll(),
        shopAPI.getAll()
      ]);
      
      setRestaurants(restaurantsRes.data.restaurants?.slice(0, 3) || []);
      setPharmacies(pharmaciesRes.data.pharmacies?.slice(0, 3) || []);
      setShops(shopsRes.data.shops?.slice(0, 3) || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', background: 'linear-gradient(135deg, #f0f9ff 0%, #fef3c7 100%)' }}>
      {/* Hero Section */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px', textAlign: 'center' }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '20px'
        }}>
          Welcome to DeliveryAI
        </h1>
        <p style={{ fontSize: '20px', color: '#6B7280', marginBottom: '40px' }}>
          Your AI-powered delivery platform for restaurants, pharmacies, and shops
        </p>

        {/* Quick Links */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '40px' }}>
          {[
            { title: '🍽️ Restaurants', link: '/restaurants', color: '#FF6B35' },
            { title: '💊 Pharmacies', link: '/pharmacies', color: '#10B981' },
            { title: '🛍️ Shops', link: '/shops', color: '#F59E0B' },
            { title: '🤖 AI Assistant', link: '/ai-assistant', color: '#8B5CF6' }
          ].map((item) => (
            <Link
              key={item.title}
              to={item.link}
              style={{
                background: `linear-gradient(135deg, ${item.color}22 0%, ${item.color}44 100%)`,
                border: `2px solid ${item.color}`,
                padding: '30px 20px',
                borderRadius: '12px',
                textDecoration: 'none',
                fontSize: '24px',
                fontWeight: '600',
                color: item.color,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '150px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = `0 10px 25px ${item.color}33`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div style={{ background: 'white', padding: '60px 20px', marginTop: '60px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px' }}>
            Why Choose DeliveryAI?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            {[
              { icon: '⚡', title: 'Fast Delivery', desc: 'Quick and reliable delivery' },
              { icon: '🤖', title: 'AI Powered', desc: 'Smart recommendations' },
              { icon: '💳', title: 'Easy Payment', desc: 'Multiple payment options' },
              { icon: '🔒', title: 'Secure', desc: 'Your data is protected' }
            ].map((feature) => (
              <div
                key={feature.title}
                style={{
                  textAlign: 'center',
                  padding: '30px',
                  borderRadius: '12px',
                  background: '#f9fafb',
                  border: '1px solid #e5e7eb'
                }}
              >
                <div style={{ fontSize: '40px', marginBottom: '15px' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '10px' }}>{feature.title}</h3>
                <p style={{ color: '#6B7280' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)', padding: '60px 20px', marginTop: '60px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: 'white', marginBottom: '20px' }}>
          Get Started Today
        </h2>
        <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '30px' }}>
          Join thousands of users enjoying fast and reliable delivery
        </p>
        <Link
          to="/register"
          style={{
            display: 'inline-block',
            background: 'white',
            color: '#3B82F6',
            padding: '15px 40px',
            borderRadius: '8px',
            fontWeight: '600',
            fontSize: '16px',
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Sign Up Now
        </Link>
      </div>
    </div>
  );
};

export default Home;
