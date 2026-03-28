import React from 'react';
import aboutImage from '../assets/about-bookstore.jpg';

function About() {
  return (
    <div className="container page-container">
      <div className="about-section">
        <h2 className="section-title">About BookNest</h2>
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <img
              src={aboutImage}
              alt="A cozy bookstore interior with shelves full of books"
              className="img-fluid rounded shadow-sm"
             style={{  width: '100%',  height: '400px',  objectFit: 'cover', objectPosition: 'center'   }}
            />
          </div>
          <div className="col-md-6">
            <p style={{ color: 'var(--color-warm-gray)', lineHeight: 1.8 }}>
              BookNest is your cozy online bookstore where you can discover books across a wide range of categories — from captivating novels and educational materials to psychology, self-development, and children's books.
            </p>
            <p style={{ color: 'var(--color-warm-gray)', lineHeight: 1.8 }}>
              Our mission is to make reading accessible and enjoyable for everyone. Whether you're a student looking for study materials, a parent searching for the perfect bedtime story, or someone who loves getting lost in a good novel, BookNest has something for you.
            </p>
            <p style={{ color: 'var(--color-warm-gray)', lineHeight: 1.8 }}>
              We believe that books have the power to change lives, and we're here to help you find your next great read. Happy reading!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
