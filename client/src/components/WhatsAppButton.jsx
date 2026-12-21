import React from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data/contact';
export default function WhatsAppButton() {
  return <a className="whatsapp-float glass" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Z&F Crafts on WhatsApp" title="WhatsApp Z&F Crafts"><MessageCircle size={25}/><span>Chat with us</span></a>;
}
