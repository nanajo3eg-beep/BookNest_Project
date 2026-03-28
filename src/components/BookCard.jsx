import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function BookCard({ book }) {
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(book);
  };

  return (
    <div className="col-6 col-md-4 col-lg-3 mb-4">
      <Link to={`/books/${book.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="book-card">
          <img src={book.image} alt={book.title} />
          <div className="card-body">
            <p className="book-category">{book.category}</p>
            <h6 className="card-title">{book.title}</h6>
            <div className="d-flex justify-content-between align-items-center mt-2">
              <span className="book-price">${book.price.toFixed(2)}</span>
              <button className="btn-primary-custom btn btn-sm" onClick={handleAdd}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default BookCard;
