import React from 'react'
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ['Ecosystem', '/#ecosystem'],
    ['SolarX', '/#solarx'],
    ['FlowX', '/#flowx'],
    ['FixX', '/#fixx'],
    ['AI', '/#ai-recommendation'],
    ['About', '/#about']
  ];

  return (
    <header className="lum-nav">
      <nav className="lum-nav-inner">
        <Link to="/" className="nav-logo" aria-label="Lumenor home">
          <img src="https://lumenor.in/assets/lumenor-logo-Cy06VNpv.svg" alt="" className="nav-logo-img" />
          <span className="logo-dot" />
        </Link>
        <button className="nav-toggle" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <NavLink to="/dashboard" onClick={() => setOpen(false)}>
            Dashboard
          </NavLink>
          <a href="/#early-access" className="nav-cta" onClick={() => setOpen(false)}>
            Get Early Access
          </a>
        </div>
      </nav>
    </header>
  );
}
