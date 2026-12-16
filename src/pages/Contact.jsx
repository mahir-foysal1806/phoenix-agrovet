import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import { whatsappLink } from '../components/WhatsAppButton'

export default function Contact() {
  return (
    <main className="page-shell container">
      <div className="page-hero">
        <span className="eyebrow">CONTACT PHOENIX AGROVET · BANGLADESH</span>
        <h1>
          Contact Our Team.
          <em> Let's Start a Conversation.</em>
        </h1>
        <p>
          Contact Phoenix Agrovet for veterinary medicines, veterinary
          premix, poultry and livestock healthcare, animal nutrition
          products, feed supplements, dealer enquiries and business support
          in Bangladesh.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-icon"><Phone /></div>
          <h3>Call Phoenix Agrovet</h3>
          <p>Speak with our team about veterinary products and business enquiries.</p>
          <a href="tel:+8801747132848">01747132848</a>
          <a href="tel:+8801738717828">01738717828</a>
        </div>

        <div className="contact-card">
          <div className="contact-icon"><Mail /></div>
          <h3>Email Us</h3>
          <p>Contact us for product information and business communication.</p>
          <a href="mailto:phoenixagrovet2848@gmail.com">
            phoenixagrovet2848@gmail.com
          </a>
        </div>

        <div className="contact-card">
          <div className="contact-icon"><MapPin /></div>
          <h3>Our Location</h3>
          <p>
            Phoenix Agrovet
            <br />
            Champaganj, Pirganj,
            <br />
            Rangpur, Bangladesh
          </p>
        </div>
      </div>

      <div className="contact-cta">
        <div>
          <h2>Need veterinary product or dealer information?</h2>
          <p>
            Message Phoenix Agrovet on WhatsApp for product enquiries,
            poultry and livestock healthcare information and business support.
          </p>
        </div>
        <a
          className="button button-whatsapp"
          href={whatsappLink('Hello Phoenix Agrovet, I would like to make a business enquiry.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle /> Chat on WhatsApp
        </a>
      </div>
    </main>
  )
}
