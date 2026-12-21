import React from 'react';
import { Link } from 'react-router-dom';
import { business, whatsappLink } from '../config/business';
export default function Footer() {
  return <footer className="glass-footer"><div className="footgrid">
    <div><h2>{business.name}</h2><p>Handmade with love in Pakistan. Personalised gifts and artisan accessories.</p></div>
    <div><h4>Explore</h4><Link to="/shop">Shop All</Link><Link to="/custom">Custom Orders</Link><Link to="/contact">Contact Us</Link></div>
    <div><h4>Contact</h4><a href={`mailto:${business.email}`}>{business.email}</a><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp: {business.whatsappDisplay}</a><a href={business.facebook} target="_blank" rel="noopener noreferrer">Facebook Business Profile</a></div>
    <div><h4>Payment Options</h4><p>Cash on Delivery · Bank Transfer</p><p>JazzCash · Easypaisa (merchant activation required)</p></div>
  </div><div className="copyright">© {new Date().getFullYear()} {business.name}. Crafted with care.</div></footer>;
}
