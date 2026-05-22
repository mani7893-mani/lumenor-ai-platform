import React from 'react'
import { ShieldCheck, Star } from 'lucide-react';
import { testimonials } from '../data.js';

export default function Testimonials() {
  return (
    <section id="reviews" className="lum-section reviews-section">
      <p className="section-tag">Customer Proof</p>
      <h2>Trusted by the solar ecosystem.</h2>
      <p className="section-copy">
        Reviews are integrated as a natural trust layer below the original product story.
      </p>
      <div className="review-rail">
        {[...testimonials, ...testimonials].map((item, index) => (
          <article key={`${item.name}-${index}`} className="review-card">
            <div className="review-head">
              <img src={item.image} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>{item.role}</p>
              </div>
            </div>
            <div className="stars">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star key={starIndex} size={16} fill={starIndex < item.rating ? 'currentColor' : 'none'} />
              ))}
            </div>
            <p className="quote">"{item.quote}"</p>
            <span className="verified">
              <ShieldCheck size={14} />
              Verified Customer
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
