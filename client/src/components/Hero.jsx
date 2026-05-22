import React from 'react'
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-tag">
        <span className="blink" />
        Launching Soon
      </div>
      <p className="hero-brand">Lumenor</p>
      <h1>
        One Platform.
        <br />
        Every Solar <span className="grad">Stakeholder.</span>
      </h1>
      <p className="hero-sub">
        Three connected products for customers, EPC companies, and field installers. Built to bring clarity to India's solar ecosystem.
      </p>
      <div className="hero-actions">
        <a href="#ecosystem" className="btn-p">
          Explore Products
          <ArrowRight size={16} />
        </a>
        <a href="#early-access" className="btn-s">
          Get Early Access
        </a>
      </div>
      <div className="hero-orbit" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}
