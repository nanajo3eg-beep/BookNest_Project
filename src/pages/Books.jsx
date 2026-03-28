import React, { useState } from 'react';
import books from '../data/books';
import BookCard from '../components/BookCard';

const categories = ['All', 'Novels', 'Educational', 'Psychology', 'Self Development', 'Kids'];

function Books() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? books
    : books.filter(b => b.category === activeCategory);

  return (
    <div className="container page-container">
      <h2 className="section-title">All Books</h2>
      <div className="mb-4">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="row">
        {filtered.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-center" style={{ color: 'var(--color-text-light)' }}>No books found in this category.</p>
      )}
    </div>
  );
}

export default Books;
