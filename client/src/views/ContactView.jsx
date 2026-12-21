import React from 'react';
import { business, whatsappLink } from '../config/business';
export default function ContactView() {
  return <main className="section page contact-page"><span className="eyebrow">WE'D LOVE TO HEAR FROM YOU</span><h1>Contact Z&F Crafts</h1><p>Have a question about an order or a custom creation? Reach us directly.</p>
    <div className="contact-grid"><a className="glass-contact" href={`mailto:${business.email}`}><h2>Email us</h2><p>{business.email}</p><span>Send an email →</span></a>
    <a className="glass-contact" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><h2>WhatsApp</h2><p>{business.whatsappDisplay}</p><span>Start a conversation →</span></a>
    <a className="glass-contact" href={business.facebook} target="_blank" rel="noopener noreferrer"><h2>Facebook</h2><p>Visit our business profile</p><span>Open Facebook →</span></a></div>
    <p>For custom gifts, you can also <a href="/custom">submit a custom design request</a>.</p>
  </main>;
}
