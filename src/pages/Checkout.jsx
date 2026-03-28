import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

function Checkout() {
  const { cart, getTotal, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container page-container text-center">
        <h3 style={{ color: 'var(--color-dark-blue)' }}>🎉 Order Placed Successfully!</h3>
        <p style={{ color: 'var(--color-warm-gray)', marginTop: 12 }}>Thank you for your purchase. Your books will be on their way soon!</p>
        <Link to="/" className="btn btn-primary-custom mt-3">Back to Home</Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container page-container text-center">
        <h4>Your cart is empty</h4>
        <Link to="/books" className="btn btn-outline-custom mt-3">Browse Books</Link>
      </div>
    );
  }

  return (
    <div className="container page-container">
      <h2 className="section-title">Checkout</h2>
      <div className="row">
        <div className="col-md-7">
          <form className="form-custom" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Delivery Address</label>
              <textarea className="form-control" name="address" rows="3" value={form.address} onChange={handleChange} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary-custom btn-lg w-100">Place Order — ${getTotal().toFixed(2)}</button>
          </form>
        </div>
        <div className="col-md-5">
          <div className="cart-summary mt-4 mt-md-0">
            <h6 style={{ fontWeight: 600 }}>Order Summary</h6>
            <hr />
            {cart.map(item => (
              <div key={item.id} className="d-flex justify-content-between mb-2" style={{ fontSize: '0.9rem' }}>
                <span>{item.title} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between" style={{ fontWeight: 700 }}>
              <span>Total</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
