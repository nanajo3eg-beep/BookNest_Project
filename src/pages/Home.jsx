import React from 'react';
import { Link } from 'react-router-dom';
import books from '../data/books';
import BookCard from '../components/BookCard';

function Home() {
  const featured = [
    books.find(b => b.category === 'Novels'),
    books.find(b => b.category === 'Educational'),
    books.find(b => b.category === 'Psychology'),
    books.find(b => b.category === 'Self Development'),
    books.find(b => b.category === 'Kids'),
    books[1],
    books[12],
    books[19],
  ];

  return (
    <div>
      <section className="hero-section">
        <div className="container">
          <h1>Welcome to BookNest</h1>
          <p>Discover your next favorite book from our curated collection of novels, educational materials, and more.</p>
          <Link to="/books" className="btn btn-primary-custom btn-lg">Browse Books</Link>
        </div>
      </section>

      <section className="container page-container">
        <h2 className="section-title text-center">Featured Books</h2>
        <div className="row">
          {featured.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
        <div className="text-center mt-3">
          <Link to="/books" className="btn btn-outline-custom">View All Books</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
