import React from 'react';
import { useParams, Link } from 'react-router-dom';
import books from '../data/books';
import BookCard from '../components/BookCard';
import { useCart } from '../context/CartContext';

function BookDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const book = books.find(b => b.id === parseInt(id));

  if (!book) {
    return (
      <div className="container page-container text-center">
        <h3>Book not found</h3>
        <Link to="/books" className="btn btn-outline-custom mt-3">Back to Books</Link>
      </div>
    );
  }

  const recommended = books
    .filter(b => b.category === book.category && b.id !== book.id)
    .slice(0, 4);

  return (
    <div className="container page-container">
      <Link to="/books" style={{ color: 'var(--color-soft-blue)', fontSize: '0.9rem' }}>← Back to Books</Link>
      <div className="row mt-4">
        <div className="col-md-5 mb-4">
          <img src={book.image} alt={book.title} className="book-detail-img" />
        </div>
        <div className="col-md-7">
          <span className="book-category" style={{ fontSize: '0.85rem' }}>{book.category}</span>
          <h2 style={{ fontWeight: 700, color: 'var(--color-text)', marginTop: '8px' }}>{book.title}</h2>
          <p className="book-price" style={{ fontSize: '1.4rem', margin: '15px 0' }}>${book.price.toFixed(2)}</p>
          <p style={{ color: 'var(--color-warm-gray)', lineHeight: 1.7 }}>{book.description}</p>
          <button className="btn btn-primary-custom btn-lg mt-2" onClick={() => addToCart(book)}>
            Add to Cart
          </button>
        </div>
      </div>

      {recommended.length > 0 && (
        <div className="mt-5">
          <h4 className="section-title">Recommended Books</h4>
          <div className="row">
            {recommended.map(b => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default BookDetails;
