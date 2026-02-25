import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ cartCount, cartItems, removeFromCart }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Link to="/" style={{textDecoration: 'none', color: 'white', fontWeight: 'bold',}}>EXCLUSIVE</Link>
          </div>
          
          <nav className="nav">
            <ul className="nav-list">
              <li className="nav-item">
                <Link to="/" className="nav-link">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/categories" className="nav-link">Categories</Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link">About</Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link">Contact</Link>
              </li>
            </ul>
          </nav>

          <div className="header-actions">
            <div className="cart-icon" onClick={openCart}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
          </div>
        </div>
      </header>

      {isCartOpen && (
        <>
          <div className="cart-overlay" onClick={closeCart}></div>
          <div className="cart-sidebar">
            <div className="cart-header">
              <h2>Your Cart ({cartCount})</h2>
              <button className="close-cart" onClick={closeCart}>×</button>
            </div>
            
            <div className="cart-items">
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <p>Your cart is empty</p>
                </div>
              ) : (
                cartItems.map((item, index) => (
                  <div key={index} className="cart-item">
                    <img src={item.thumbnail} alt={item.title} />
                    <div className="cart-item-details">
                      <h4>{item.title}</h4>
                      <p className="cart-item-price">${item.price}</p>
                    </div>
                    <button className="remove-item" onClick={() => removeFromCart(index)}>×</button>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total:</span>
                  <span className="total-price">${totalPrice.toFixed(2)}</span>
                </div>
                <button className="checkout-btn">Checkout</button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};

export default Header;
