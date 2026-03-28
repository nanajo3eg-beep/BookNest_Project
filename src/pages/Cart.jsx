import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container page-container">
        <div className="empty-cart">
          <h4>Your cart is empty</h4>
          <p>Browse our collection and add some books!</p>
          <Link to="/books" className="btn btn-primary-custom">Browse Books</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-container">
      <h2 className="section-title">Shopping Cart</h2>
      <div className="row">
        <div className="col-lg-8">
          {cart.map(item => (
            <div className="cart-item d-flex align-items-center gap-3" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="flex-grow-1">
                <h6 style={{ fontWeight: 600, marginBottom: 4 }}>{item.title}</h6>
                <p className="book-category mb-1">{item.category}</p>
                <span className="book-price">${item.price.toFixed(2)}</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span style={{ minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <div className="text-end" style={{ minWidth: 70 }}>
                <span className="book-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
              <button
                className="btn btn-sm"
                onClick={() => removeFromCart(item.id)}
                style={{ color: 'var(--color-text-light)', fontSize: '1.1rem' }}
                title="Remove"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className="col-lg-4">
          <div className="cart-summary">
            <h5 style={{ fontWeight: 600 }}>Order Summary</h5>
            <hr />
            <div className="d-flex justify-content-between mb-2">
              <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-3" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--color-dark-blue)' }}>${getTotal().toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary-custom w-100">Proceed to Checkout</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
