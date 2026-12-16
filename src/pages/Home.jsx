import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Truck, Headset, FlaskConical, Bird, Leaf, Stethoscope } from 'lucide-react'
import ProductCard from '../components/ProductCard'
const categories = [
  ['Veterinary Medicines','Medicines and veterinary pharmaceutical solutions','/products?category=Veterinary%20Medicines',Stethoscope],
  ['Poultry Healthcare','Healthcare solutions for poultry farms','/products?category=Poultry%20Healthcare',Bird],
  ['Livestock Healthcare','Supporting healthier and productive livestock','/products?category=Livestock%20Healthcare',ShieldCheck],
  ['Feed Supplements','Nutrition, premix and feed additive solutions','/products?category=Feed%20Supplements',Leaf],
]
export default function Home({ products, onAdd }) {
  return <>
    <section className="hero">
      <div className="hero-orb orb-one"></div><div className="hero-orb orb-two"></div>
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow"><span className="eyebrow-dot"></span> VETERINARY HEALTHCARE & ANIMAL NUTRITION IN BANGLADESH</span>
          <h1>Veterinary Products &<br/><em>Animal Nutrition</em> for Bangladesh.</h1>
          <p>Phoenix Agrovet is a veterinary healthcare and animal nutrition company in Bangladesh, focused on veterinary medicines, premixes, feed supplements and healthcare solutions for poultry and livestock.</p>
          <div className="hero-actions"><Link className="button" to="/products">Explore Products <ArrowRight size={17}/></Link><Link className="button button-outline" to="/about">Discover our company</Link></div>
          <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={19}/></div><span><b>Veterinary healthcare solutions</b><small>Supporting poultry and livestock nutrition</small></span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-main"><img src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1000&q=85" alt="Healthy poultry on a farm"/></div>
          <div className="hero-note"><div className="note-icon"><Leaf size={20}/></div><div><b>Better care, every day</b><small>Healthy Animal · Healthy Life</small></div></div>
          <div className="hero-stamp">PHOENIX<br/><span>AGROVET</span></div>
        </div>
      </div>
      <div className="hero-bottom-line"></div>
    </section>
    <section className="trust-strip"><div className="container trust-grid">
      <div><ShieldCheck/><span><b>Quality commitment</b><small>Reliable product standards</small></span></div>
      <div><FlaskConical/><span><b>Product expertise</b><small>Veterinary-focused solutions</small></span></div>
      <div><Truck/><span><b>Farm focused</b><small>For poultry & livestock</small></span></div>
      <div><Headset/><span><b>Customer support</b><small>Here to help your business</small></span></div>
    </div></section>
    <section className="section container">
      <div className="section-heading"><div><span className="eyebrow">WHAT WE OFFER</span><h2>Veterinary Healthcare & Nutrition for <em>Every Farm.</em></h2><p>Explore veterinary medicines, poultry healthcare, livestock healthcare, premixes and feed supplements from Phoenix Agrovet in Bangladesh.</p></div><Link to="/products" className="text-link">View all products <ArrowRight size={15}/></Link></div>
      <div className="category-grid">{categories.map(([name,desc,path,Icon],i)=><Link className="category-card" to={path} key={name}><div className="category-icon"><Icon size={24}/></div><span className="category-index">0{i+1}</span><h3>{name}</h3><p>{desc}</p><span className="category-arrow"><ArrowRight size={17}/></span></Link>)}</div>
    </section>
    <section className="featured-section"><div className="container">
      <div className="section-heading"><div><span className="eyebrow">PRODUCT RANGE</span><h2>Veterinary Products & <em>Feed Supplements.</em></h2><p>Explore our veterinary healthcare, animal nutrition and poultry and livestock products.</p></div><Link to="/products" className="text-link">Browse catalogue <ArrowRight size={15}/></Link></div>
      {products.length ? <div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p} onAdd={onAdd}/>)}</div> : <div className="empty-products"><div className="empty-symbol"><FlaskConical/></div><h3>Our product catalogue is being prepared</h3><p>Please contact our team for product information and availability.</p><Link className="button button-outline" to="/contact">Contact us</Link></div>}
    </div></section>
    <section className="section container">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PHOENIX AGROVET · BANGLADESH</span>
          <h2>Veterinary Premix & <em>Animal Healthcare</em> in Bangladesh</h2>
          <p>
            Phoenix Agrovet is a veterinary healthcare and animal nutrition
            company serving the poultry and livestock sectors in Bangladesh.
          </p>
        </div>
      </div>
      <div>
        <h3>Veterinary Products for Poultry & Livestock</h3>
        <p>
          We focus on veterinary medicines, veterinary premixes, feed supplements
          and animal healthcare solutions. Our goal is to support farmers and
          businesses with product information and solutions for animal health
          and nutrition.
        </p>
        <h3>Animal Nutrition & Veterinary Premix Solutions</h3>
        <p>
          Proper nutrition plays an important role in poultry and livestock
          management. Phoenix Agrovet focuses on animal nutrition products,
          premixes and feed additives for the veterinary and farming sector
          across Bangladesh.
        </p>
      </div>
    </section>
    <section className="mission-band"><div className="container mission-inner"><div><span className="eyebrow eyebrow-light">OUR PURPOSE</span><h2>Better care for animals.<br/><em>Better outcomes</em> for farms.</h2></div><p>We work to support sustainable livestock development through quality, safety and reliability in every product we manufacture and supply.</p><Link className="button button-white" to="/about">Know our story <ArrowRight size={16}/></Link></div></section>
    <section className="container cta-section"><div><span className="eyebrow">LET'S TALK</span><h2>Need help choosing the<br/>right product?</h2><p>Talk to the Phoenix Agrovet team about your farm's healthcare needs.</p></div><Link className="button" to="/contact">Talk to our team <ArrowRight size={17}/></Link></section>
  </>
}
