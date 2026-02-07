import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiShoppingCart, FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '24px' }}>🚀</span>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '20px' }}>DeliveryAI</span>
          </Link>

          {/* Desktop Menu */}
          <div style={{ display: 'none' }} className="desktop-menu" id="desktopMenu">
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
              <Link to="/restaurants" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>🍽️ Restaurants</Link>
              <Link to="/pharmacies" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>💊 Pharmacies</Link>
              <Link to="/shops" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>🛍️ Shops</Link>
              {token && <Link to="/ai-assistant" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>🤖 AI</Link>}
            </div>
          </div>

          {/* Right Section */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Cart Icon */}
            <Link to="/cart" style={{ color: 'white', fontSize: '24px', textDecoration: 'none' }}>
              <FiShoppingCart size={24} />
            </Link>

            {/* Auth Buttons */}
            {token ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ color: 'white', fontWeight: '500' }}>👤 {user.name || 'User'}</span>
                <button
                  onClick={handleLogout}
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <FiLogOut size={18} /> Logout
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link to="/login" style={{
                  color: 'white',
                  textDecoration: 'none',
                  padding: '8px 16px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '6px',
                  fontWeight: '500'
                }}>
                  Sign In
                </Link>
                <Link to="/register" style={{
                  color: '#3B82F6',
                  textDecoration: 'none',
                  padding: '8px 16px',
                  background: 'white',
                  borderRadius: '6px',
                  fontWeight: '500'
                }}>
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '24px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div style={{ paddingBottom: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.2)' }}>
            <Link to="/restaurants" style={{ display: 'block', color: 'white', textDecoration: 'none', padding: '12px 0', fontWeight: '500' }}>🍽️ Restaurants</Link>
            <Link to="/pharmacies" style={{ display: 'block', color: 'white', textDecoration: 'none', padding: '12px 0', fontWeight: '500' }}>💊 Pharmacies</Link>
            <Link to="/shops" style={{ display: 'block', color: 'white', textDecoration: 'none', padding: '12px 0', fontWeight: '500' }}>🛍️ Shops</Link>
            {token && <Link to="/ai-assistant" style={{ display: 'block', color: 'white', textDecoration: 'none', padding: '12px 0', fontWeight: '500' }}>🤖 AI Assistant</Link>}
            {token && <Link to="/profile" style={{ display: 'block', color: 'white', textDecoration: 'none', padding: '12px 0', fontWeight: '500' }}>👤 Profile</Link>}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
