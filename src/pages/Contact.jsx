import React, { useState } from 'react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container page-container">
      <div className="contact-section">
        <h2 className="section-title">Contact Us</h2>
        {submitted ? (
          <div className="text-center" style={{ padding: '40px 0' }}>
            <h4 style={{ color: 'var(--color-dark-blue)' }}>Message Sent!</h4>
            <p style={{ color: 'var(--color-warm-gray)' }}>Thank you for reaching out. We'll get back to you soon.</p>
          </div>
        ) : (
          <form className="form-custom" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input type="text" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary-custom">Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Contact;
