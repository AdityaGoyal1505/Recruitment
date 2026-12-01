// src/pages/ContactUs.js
import React, { useState } from 'react';
import Header from '../components/Header'; // Assuming you have a Header component
import Footer from '../components/Footer'; // Assuming you have a Footer component
import './ContactUs.css'; // New CSS file for this page

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState(''); // To display success or error messages

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...'); // Indicate submission is in progress

    try {
      // --- IMPORTANT: Replace with your actual backend API endpoint for contact form submission ---
      const response = await fetch('https://your-backend-api.com/contact', { // Replace with your actual endpoint
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', phone: '', message: '' }); // Clear form
      } else {
        const errorData = await response.json();
        setStatus(`Failed to send message: ${errorData.message || 'Server error'}`);
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setStatus('Failed to send message. Please try again later.');
    }
  };

  return (
    <>
      <Header />
      <div className="contact-us-page-wrapper">
        <div className="contact-us-container">
          <div className="contact-image-section">
            <img
              src={process.env.PUBLIC_URL + '/images/Contact.jpg'} // Make sure you place your image here
              alt="Customer support representative with headset"
              className="contact-main-image"
            />
          </div>
          <div className="contact-form-section">
            <h1 className="contact-title">Contact us</h1>
            <p className="contact-description">
              We're here to understand your needs and provide tailored solutions.
              Reach out to our team to explore how we can support your goals and address any questions you may have.
            </p>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name" className="sr-only">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="email" className="sr-only">Email address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone" className="sr-only">Phone no</label>
                  <input
                    type="tel" // Use type="tel" for phone numbers
                    id="phone"
                    name="phone"
                    placeholder="Phone no"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="sr-only">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6" // Adjust rows as needed
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-button">Submit</button>
            </form>

            {status && <p className={`form-status ${status.includes('successfully') ? 'success-message' : 'error-message'}`}>{status}</p>}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default ContactUs;