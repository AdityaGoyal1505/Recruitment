import React from 'react';
import './Testimonial.css'; // Specific styles for this card
import { Fade } from 'react-awesome-reveal';

function Testimonial({ name, title, quote, image, stars }) {
  return (
    <Fade triggerOnce={true} direction="up" duration={900}>
      <div className="testimonial-card">
        {image && <img src={image} alt={name} className="testimonial-avatar" />}
        <div className="stars">
          {[...Array(stars)].map((_, i) => (
            <span key={i} className="star-icon">★</span>
          ))}
        </div>
        <p className="testimonial-quote">{quote}</p>
        <p className="testimonial-author">
          <strong>{name}</strong>
          <span className="author-title">{title}</span>
        </p>
      </div>
    </Fade>
  );
}

export default Testimonial;