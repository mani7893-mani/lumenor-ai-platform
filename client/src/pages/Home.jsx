import React from 'react'
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Services from '../components/Services.jsx';
import Testimonials from '../components/Testimonials.jsx';
import RecommendationForm from '../components/RecommendationForm.jsx';
import Chatbot from '../components/Chatbot.jsx';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="lumenor-app">
      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      <RecommendationForm />
      <section id="about" className="lum-section about-section">
        <p className="section-tag">About Lumenor</p>
        <h2>
          We're building the
          <br />
          infrastructure for solar.
        </h2>
        <p>
          The solar revolution does not just need better hardware. It needs better software for the people doing the work: customers choosing solar, EPCs running projects, and installers delivering on site.
        </p>
      </section>
      <section id="early-access" className="early-access">
        <div>
          <p className="section-tag">Early Access</p>
          <h2>Get notified when your product launches.</h2>
          <p>
            We're building three products for three different people. Tell us who you are - and Lumenor AI will help route you to the right experience.
          </p>
        </div>
        <form>
          <input type="email" placeholder="you@company.com" aria-label="Email address" />
          <select aria-label="Role">
            <option>Solar Customer</option>
            <option>EPC Company</option>
            <option>Solar Installer</option>
          </select>
          <button className="btn-p">
            Join Waitlist
            <ArrowRight size={16} />
          </button>
        </form>
      </section>
      <footer className="lum-footer">
        <p>Copyright 2026 Lumenor Technologies. All rights reserved.</p>
        <p>The original Lumenor website upgraded with AI-powered enterprise features.</p>
      </footer>
      <Chatbot />
    </div>
  );
}
