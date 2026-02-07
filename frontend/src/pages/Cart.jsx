import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [cartItems] = useState([
    { id: 1, name: 'Margherita Pizza', price: 12.99, quantity: 1 },
    { id: 2, name: 'Caesar Salad', price: 8.99, quantity: 1 },
  ]);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 3.00;
  const tax = subtotal * 0.1;
  const total = subtotal + deliveryFee + tax;

  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', padding: '30px 20px', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '30px' }}>🛒 Shopping Cart</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '20px' }}>
          {/* Cart Items */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}>
            {cartItems.length > 0 ? (
              <div>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: '15px',
                      borderBottom: '1px solid #e5e7eb',
                      marginBottom: '15px'
                    }}
                  >
                    <div>
                      <h3 style={{ fontWeight: '600' }}>{item.name}</h3>
                      <p style={{ color: '#6B7280', fontSize: '14px' }}>${item.price.toFixed(2)}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button style={{ padding: '5px 10px', background: '#f3f4f6', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>−</button>
                      <span>{item.quantity}</span>
                      <button style={{ padding: '5px 10px', background: '#f3f4f6', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>+</button>
                      <button style={{ padding: '5px 10px', background: '#FEE2E2', color: '#DC2626', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', color: '#6B7280', padding: '40px' }}>Your cart is empty</p>
            )}
          </div>

          {/* Order Summary */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            height: 'fit-content'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '20px' }}>Order Summary</h2>
            <div style={{ marginBottom: '15px', paddingBottom: '15px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '18px', marginBottom: '20px' }}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              style={{
                width: '100%',
                padding: '12px',
                background: 'linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)',
                color: 'white',
                fontWeight: '600',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Checkout
            </button>
          </div>
        </div>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <Link to="/restaurants" style={{ color: '#3B82F6', textDecoration: 'none', fontWeight: '600' }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
