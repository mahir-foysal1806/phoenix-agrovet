import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import Logo from './Logo'
export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Logo light/><p className="footer-about">Veterinary pharmaceutical and animal healthcare solutions for healthier animals and stronger farms.</p></div>
      <div><h4>Explore</h4><Link to="/products">Products</Link><Link to="/about">About Phoenix Agrovet</Link><Link to="/contact">Contact</Link></div>
      <div><h4>Contact</h4><p><Phone size={15}/> 01747132848</p><p><Phone size={15}/> 01738717828</p><p><Mail size={15}/> phoenixagrovet2848@gmail.com</p><p><MapPin size={15}/> Champaganj, Pirganj, Rangpur, Bangladesh</p></div>
    </div>
    <div className="container copyright">© {new Date().getFullYear()} Phoenix Agrovet. All rights reserved.</div>
  </footer>
}
